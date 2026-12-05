export const commissionFactoryPublisher = '94708';

// Account-issued routes only. URL validation does not grant editorial approval.
// Placement approval is enforced separately by the commercial registry and audit.
const placements = new Map([
  ['84326', { merchant: 'Costway Australia', destinations: ["https://au.costway.com/1-8-2-1-2-4-2-7m-artificial-pencil-christmas-tree-with-220-400-700-1200-1500-lush-branch-tips.html"] }],
  ['92275', {
    merchant: 'Kurgo',
    destinations: ['https://kurgo.com.au/products/wander-bench-seat-cover-black'],
  }],
  ['92274', {
    merchant: 'PetSafe',
    destinations: ['https://www.petsafe.com/au/p/5-meal-pet-feeder/PFD11-13707/'],
  }],
  ['87838', {
    merchant: 'Advwin',
    destinations: ['https://www.advwin.com.au/products/advwin-4l-pet-fountain-4-set-filter-replacement-620300400-620300900'],
  }],
  ['92170', {
    merchant: 'Good Buyz',
    destinations: ['https://goodbuyz.com.au/products/locknlock-rice-case-w-cup-12l'],
  }],
  ['90706', {
    merchant: 'Braun Household',
    destinations: ['https://www.braunhousehold.com/en-au/p/multiquick-3-multiquick-3-hand-blender-mq-30202m-black/MQ30202MBK.html?pid=0X22111593'],
  }],
  ['78836', {
    merchant: 'ECOVACS',
    destinations: ['https://www.ecovacs.com/au/shop/goat-robotic-lawn-mower/goat-o600-rtk'],
  }],
  ['92873', {
    merchant: 'Lorraine Lea',
    destinations: ['https://lorrainelea.com.au/products/cooper-bath-towel-rust'],
  }],
  ['93696', {
    merchant: 'Pergolux AU',
    // Prepared research links remain paused until the full product review passes.
    destinations: [
      'https://pergolux.au/products/pergola',
      'https://pergolux.au/products/pergola-pro',
      'https://pergolux.au/products/pergola-pro-max',
    ],
  }],
  ['77799', {
    merchant: 'UpDown Desk',
    destinations: ['https://updowndesk.com.au/products/pro-plus-series-melamine-standing-desks?variant=46231092822185'],
  }],
  ['31577', {
    merchant: 'Cookware Brands',
    destinations: ['https://www.cookwarebrands.com.au/products/raco-eversteel-stainless-steel-induction-frypan-28cm'],
  }],
  ['92323', {
    merchant: 'MyHomeware',
    destinations: [
      'https://www.myhomeware.com.au/products/bathroom-shower-shelf-satin-stainless-steel',
      'https://www.myhomeware.com.au/products/single-robe-hook-stainless-steel-various-colour?variant=44701610148012',
    ],
  }],
  ['72641', {
    merchant: 'OneBed Mattress',
    destinations: ['https://onebed.com.au/products/onebed-essential-10?variant=43278119207021'],
  }],
]);

// The AU product feed supplies opaque product IDs and their exact original URLs.
const feedProducts = new Map([
  ['259239380', {merchant: 'LivingStyles', destination: 'https://www.livingstyles.com.au/bambury-microplush-bath-mat-50x80cm-navy/'}],
  ['280219337', {merchant: 'Eiderdown Australia', destination: 'https://www.eiderdown.com.au/products/wool-150gsm-summer-weight-quilt?variant=43318107570426'}],
  ['261410236', {merchant: "De'Longhi", destination: 'https://www.delonghi.com/en-au/p/portable-air-conditioners-pinguino-portable-air-conditioner-pacem82k/PACEM82K.html?pid=0151457015'}],
  ['263889999', {merchant: 'Kenwood', destination: 'https://www.kenwoodworld.com/en-au/p/titanium-chef-baker-titanium-chef-baker-xl-black-kvl85.004bk/KVL85.004BK.html?pid=0W20011468'}],
]);

export function commissionFactoryDestination(value, merchant) {
  const url = new URL(value);
  const path = url.pathname.split('/');
  if (url.origin !== 'https://t.cfjump.com' || url.username || url.password || url.hash
    || path.length !== 4 || path[1] !== commissionFactoryPublisher) {
    throw new Error('Expected an approved Commission Factory publisher and advertiser path.');
  }
  if (path[2] === 'p') {
    const product = feedProducts.get(path[3]);
    if (!product || url.search || (merchant !== undefined && merchant !== product.merchant)) {
      throw new Error('Unrecognised product feed link or retailer.');
    }
    return product.destination;
  }
  const placement = placements.get(path[3]);
  if (path[2] !== 't' || !placement) {
    throw new Error('Expected an approved Commission Factory publisher and advertiser path.');
  }
  if (merchant !== undefined && merchant !== placement.merchant) {
    throw new Error('Advertiser does not match the selected retailer.');
  }
  const destination = url.searchParams.get('Url');
  if (url.searchParams.size !== 1 || !placement.destinations.includes(destination)) {
    throw new Error('Destination does not match the reviewed product and variant.');
  }
  return destination;
}

export function commissionFactoryLinkError(value, merchant) {
  try {
    commissionFactoryDestination(value, merchant);
    return null;
  } catch (error) {
    return error.message;
  }
}
