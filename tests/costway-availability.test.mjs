import assert from 'node:assert/strict';
import test from 'node:test';
import {inspectProduct} from '../scripts/lib/offer-availability.mjs';
import {researchUrl} from '../scripts/research-url.mjs';
const url='https://au.costway.com/1-8-2-1-2-4-2-7m-artificial-pencil-christmas-tree-with-220-400-700-1200-1500-lush-branch-tips.html';
function page(oos=0,sku='CM20654') {const config={attributes:{166:{options:[{id:'1026',label:'1.8 M',sku,products:['274'],oos,limited_stock:0}]}},sku:{274:sku},optionPrices:{274:{finalPrice:{amount:35.95}}}};return {status:200,html:`<title>Pencil tree</title><h1>Pencil tree</h1><script type="application/ld+json">${JSON.stringify({'@type':'Product',sku:'CM20653CM20657',offers:{url,availability:'https://schema.org/InStock'}})}</script><script>var inert={"jsonConfig":${JSON.stringify(config)}};</script>`};}
test('Costway exact size can be orderable while different size is default',()=>assert.equal(inspectProduct(url,page()).status,'available'));
test('Costway parent InStock never overrides selected-size unavailability',()=>assert.equal(inspectProduct(url,page(1)).status,'unavailable'));
test('Costway missing stock and wrong variant fail closed',()=>{assert.equal(inspectProduct(url,page(null)).status,'unverified');assert.equal(inspectProduct(url,page(0,'OTHER')).status,'identity-mismatch');assert.equal(inspectProduct(url,{status:200,html:'<h1>tree</h1>'}).status,'identity-mismatch');});
test('Costway redirects and tracking query are not followed',()=>{assert.equal(inspectProduct(url,{status:302,html:''}).status,'unverified');assert.equal(researchUrl(url),url);assert.throws(()=>researchUrl(url+'?affiliate=other'));});
