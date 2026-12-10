import {parse, walkSync} from 'ultrahtml';
import {decode} from 'entities';
import {researchUrl} from '../research-url.mjs';

export function selectOffers(catalogue, merchant) {
  const selected = new Map();
  for (const product of catalogue.products.filter(p => p.editorialStatus === 'approved')) {
    for (const offer of [product, ...(product.additionalRetailers ?? [])]) {
      if (!offer.affiliate || !offer.approvedForAffiliateUse || (merchant && offer.merchant !== merchant)) continue;
      const url = researchUrl(offer.destinationUrl);
      const entry = selected.get(url) ?? {url, merchant:offer.merchant, names:[], productIds:[], guides:[]};
      for (const [key, value] of [['names',product.name],['productIds',product.id],['guides',product.guidePath]]) if (!entry[key].includes(value)) entry[key].push(value);
      selected.set(url, entry);
    }
  }
  if (!selected.size) throw new Error('No approved offers selected');
  return [...selected.values()];
}

// No cookies, Referer, script execution, subresources or redirect following.
// Even a clean retailer URL may redirect to tracking: every redirect stops for review.
export async function fetchProduct(url, fetchImpl = fetch) {
  if (researchUrl(url) !== url) throw new Error('Only canonical clean product URLs may be requested');
  const response = await fetchImpl(url, {redirect:'manual', credentials:'omit',
    headers:{'User-Agent':'AHC-Availability-Monitor/1.0', 'Accept-Language':'en-AU,en;q=0.8', 'Cache-Control':'no-cache'},
    signal:AbortSignal.timeout(30000)});
  if (response.status >= 300 && response.status < 400) return {status:response.status, html:''};
  if (response.status !== 200) return {status:response.status, html:''};
  const reader = response.body.getReader(); let size=0; const chunks=[];
  try { for (;;) { const {done,value}=await reader.read(); if(done)break; size+=value.length;
    if(size>12_000_000)throw new Error('Response exceeds size limit'); chunks.push(value); }
  } finally { await reader.cancel().catch(()=>{}); }
  return {status:response.status, html:Buffer.concat(chunks).toString('utf8')};
}

const clean = s => decode(s).replace(/\s+/g,' ').trim();
function text(node, scripts=false) {
  if (node.type===2) return node.value;
  if (!scripts && ['script','style','noscript'].includes(node.name)) return '';
  return (node.children??[]).map(n=>text(n,scripts)).join(' ');
}
export function inspectProduct(url, {status,html}) {
  const result = {status:'unverified', httpStatus:status, title:'', reason:'No clear exact-product availability evidence'};
  if (status===404 || status===410) return {...result,status:'unavailable',reason:'Product URL returns '+status};
  if (status>=300 && status<400) return {...result,reason:'Redirect requires review; not followed'};
  if (status!==200) return {...result,reason:'Retailer access failed: HTTP '+status};
  const tree=parse(html),nodes=[];walkSync(tree,n=>{if(n.type===1)nodes.push(n);});
  const byId = id => nodes.find(n=>n.attributes.id===id);
  const pageTitle=clean(text(nodes.find(n=>n.name==='title')??{}));
  if (/robot check|captcha|access denied|sorry.*went wrong/i.test(pageTitle) || nodes.some(n=>/validateCaptcha|captcha/i.test(n.attributes.action??''))) {
    return {...result,reason:'Retailer bot/access challenge; no bypass attempted'};
  }
  if (new URL(url).hostname==='www.amazon.com.au') {
    const expected=url.split('/').at(-1),asin=byId('ASIN')?.attributes.value;
    result.title=clean(text(byId('productTitle')??{}));
    if (!asin || !result.title) return {...result,reason:'Primary ASIN/title missing; availability unverified'};
    if (asin.toUpperCase()!==expected) return {...result,status:'identity-mismatch',reason:'Selected ASIN differs from the approved ASIN'};
    result.identity=asin.toUpperCase();
    // Never scan recommendations or generic hidden error templates for stock phrases.
    const availability=clean(text(byId('availability')??byId('outOfStock')??{}));
    result.availability=availability.slice(0,500);
    // The AU storefront can default anonymous requests to an overseas address.
    // Its purchase section then describes delivery eligibility there, not AU stock.
    const region=clean(text(byId('glow-ingress-line2')??{}));
    result.region=region;
    const australianRegion=/^Australia$/i.test(region) ||
      /^(?:[A-Za-z .'-]+\s+)?(?:NSW|VIC|QLD|SA|WA|TAS|NT|ACT)\s+\d{4}$/i.test(region) ||
      /^(?:Sydney|Melbourne|Brisbane|Adelaide|Perth|Hobart|Darwin|Canberra)\s+\d{4}$/i.test(region);
    if (!australianRegion) return {...result,reason:'Delivery context is missing or not a recognised Australian region; stock unverified'};
    const cart=byId('add-to-cart-button');
    const canOrder=cart && !('disabled' in cart.attributes) && cart.attributes['aria-disabled']!=='true';
    if (/currently unavailable|temporarily out of stock|out of stock|not available/i.test(availability)) {
      return {...result,status:'unavailable',reason:'Exact-ASIN availability states unavailable'};
    }
    if (canOrder && /only \d+ left|in stock|usually (?:dispatched|ships)|available to ship/i.test(availability)) {
      return {...result,status:/only \d+ left/i.test(availability)?'low-stock':/in stock/i.test(availability)?'available':'supplier-order',reason:'Exact ASIN with primary availability and order button'};
    }
    return result;
  }
  const ld=[];
  for (const n of nodes.filter(n=>n.name==='script'&&n.attributes.type==='application/ld+json')) {
    try {const v=JSON.parse(text(n,true));ld.push(...(Array.isArray(v)?v:v['@graph']??[v]));}catch{}
  }
  const p=ld.find(n=>n['@type']==='Product'),h1=nodes.find(n=>n.name==='h1');
  result.title=clean(text(h1??{}));
  if (new URL(url).hostname === 'au.costway.com') {
    // This allowlisted family has one approved size: 1.8 M / CM20654.
    // Read inert option JSON, never execute retailer scripts or use parent stock.
    if (p?.sku !== 'CM20653CM20657' || p?.offers?.url !== url || !h1) return {...result,status:'identity-mismatch',reason:'Reviewed Costway family identity missing or changed'};
    const marker = '"jsonConfig":';
    const offset = html.indexOf(marker);
    if (offset < 0) return {...result,reason:'Exact-size options missing; parent stock is insufficient'};
    const start = html.indexOf('{', offset + marker.length);
    let depth=0, quoted=false, escaped=false, end=-1;
    for(let i=start; i<html.length; i++) {
      const c=html[i];
      if(quoted) { if(escaped) escaped=false; else if(c==='\\') escaped=true; else if(c==='"') quoted=false; }
      else if(c==='"') quoted=true; else if(c==='{') depth++; else if(c==='}' && --depth===0) {end=i+1;break;}
    }
    let config;try { config=JSON.parse(html.slice(start,end)); }catch {return {...result,reason:'Exact-size options cannot be parsed'};}
    const option=config.attributes?.['166']?.options?.find(o=>o.id==='1026');
    if(option?.sku!=='CM20654'||option.label!=='1.8 M'||option.products?.[0]!=='274'||config.sku?.['274']!=='CM20654') return {...result,status:'identity-mismatch',reason:'Costway 1.8 M option no longer matches CM20654'};
    result.identity='CM20654';result.region='Australian storefront; postcode not checked';
    if(option.oos===1) return {...result,status:'unavailable',reason:'Reviewed 1.8 M option is flagged out of stock'};
    if(option.oos!==0 || !Number.isFinite(config.optionPrices?.['274']?.finalPrice?.amount)) return {...result,reason:'Exact-size availability or price missing'};
    return {...result,status:option.limited_stock?'low-stock':'available',availability:'1.8 M / CM20654 option orderable; select this size. Postcode delivery not verified.',reason:'Exact Australian product option and offer agree; no nationwide or Christmas delivery claim'};
  }
  if (new URL(url).hostname === 'www.bedsndreams.com.au') {
    const expected = new URL(url);
    if (!h1 || !p?.url || !p?.name) return {...result,reason:'Primary product identity missing'};
    try { if (new URL(p.url).origin + new URL(p.url).pathname !== expected.origin + expected.pathname) return {...result,status:'identity-mismatch',reason:'Product metadata points to another model'}; } catch { return result; }
    // Decode inert server data only; never execute retailer JavaScript or cart actions.
    const variants = [];
    for (const match of html.matchAll(/streamController\.enqueue\(("(?:\\.|[^"\\])*")\)/g)) {
      try {
        const values = JSON.parse(JSON.parse(match[1]));
        if (!Array.isArray(values)) continue;
        const key = '_' + values.indexOf('selectedVariant');
        for (const item of values) if (item && !Array.isArray(item) && typeof item === 'object' && key in item) {
          const id = values[item[key]];
          if (typeof id === 'string' && /^gid:\/\/shopify\/ProductVariant\/\d+$/.test(id)) variants.push(id.split('/').at(-1));
        }
      } catch { /* A non-JSON streamed fragment is not product evidence. */ }
    }
    const selected = variants[0];
    if (!selected || (expected.searchParams.has('variant') && selected !== expected.searchParams.get('variant'))) return {...result,status:'identity-mismatch',reason:'Selected product variant missing or differs from approved variant'};
    result.identity = `${expected.pathname.split('/').at(-1)}:${selected}`;
    const offers = Array.isArray(p.offers) ? p.offers : [p.offers];
    const offer = offers.find(o=>{try{return new URL(o.url).searchParams.get('variant')===selected;}catch{return false;}});
    const primary = clean(text(parse(html.slice(h1.loc[0].start)))).split('Try in store')[0];
    const delivery = primary.match(/Delivering from (.*?) Change Delivery (.*)$/i);
    if (!delivery || !offer) return {...result,reason:'Selected offer or regional delivery text missing'};
    result.region = delivery[1]; result.availability = delivery[2].trim();
    if (!/^(?:Queensland|New South Wales|Victoria|Tasmania|South Australia|Western Australia|Northern Territory|Australian Capital Territory|QLD|NSW|VIC|TAS|SA|WA|NT|ACT)$/i.test(result.region)) return {...result,reason:'Delivery context is not a recognised Australian region; local stock check required'};
    if (/out of stock|unavailable/i.test(result.availability)) return {...result,status:'unavailable',reason:'Selected product is unavailable in the displayed region; not a nationwide withdrawal'};
    if (/GET IT NOW/i.test(result.availability) && /\/InStock$/.test(offer.availability??'')) return {...result,status:'available',reason:'Selected variant, regional delivery text and offer agree; postcode not checked'};
    return {...result,reason:'Regional delivery estimate needs review; structured stock alone is insufficient'};
  }
  if (!p?.model || !h1) return {...result,reason:'Exact retailer product identity missing'};
  const offers=Array.isArray(p.offers)?p.offers:[p.offers];
  const declared=p.url??offers.find(o=>o?.url)?.url;
  try {if(!declared||researchUrl(declared)!==url)return {...result,status:'identity-mismatch',reason:'Product metadata points to a different destination'};}catch{return {...result,status:'identity-mismatch',reason:'Unrecognised product metadata destination'};}
  result.identity=String(p.model);
  const body=clean(text(parse(html.slice(h1.loc[0].start))));
  const primary=body.slice(0,12000).split(/You May Also Like|Recommended for you|Add to Compare|Zoom In/i)[0];
  result.availability=primary.match(/.{0,40}(?:available in-store only|IN-STORE ONLY|ordered from supplier on purchase|no longer available|NOT AVAILABLE|ADD TO CART).{0,100}/i)?.[0]??'';
  if (/available in-store only|available exclusively in stores|IN-STORE ONLY/i.test(primary)) return {...result,status:'online-unavailable',reason:'Exact product is in-store only; online ordering unavailable, individual store stock unverified'};
  if (/no longer available|NOT AVAILABLE|out of stock/i.test(primary)) return {...result,status:'unavailable',reason:'Exact product purchase section says unavailable'};
  if (/ordered from supplier on purchase/i.test(primary)&&/add to cart/i.test(primary)) return {...result,status:'supplier-order',reason:'Retailer accepts supplier orders; delivery estimate required'};
  if (/add to cart/i.test(primary)&&offers.some(o=>/\/InStock$/.test(o?.availability??''))) return {...result,status:'available',reason:'Exact product offers InStock with purchase control; postcode not checked'};
  return result;
}

export function reconcileFeed(feed, pages) {
  if (!feed || !Array.isArray(feed.faults) || !Number.isInteger(feed.selectedOffers)) return [{status:'monitor-error',reason:'Feed report missing or invalid'}];
  const outstanding=[];
  for (const fault of feed.faults) {
    const page=pages.find(p=>p.url===fault.url);
    // A fresh, exact-product supplier-order observation may explain Stock=No.
    // Missing feed rows and identity/campaign faults can NEVER be waived by a live page.
    if (fault.reason==='Feed flags out of stock' && page?.status==='supplier-order' && page.identity===fault.sku) continue;
    outstanding.push({...fault,status:'feed-review'});
  }
  return outstanding;
}
