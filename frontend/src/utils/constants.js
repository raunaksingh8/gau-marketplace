export const BIHAR_DISTRICTS = [
  { name: 'Patna', lat: 25.5941, lng: 85.1376 },
  { name: 'Begusarai', lat: 25.4182, lng: 86.1272 },
  { name: 'Muzaffarpur', lat: 26.1197, lng: 85.3910 },
  { name: 'Samastipur', lat: 25.8629, lng: 85.7810 },
  { name: 'Darbhanga', lat: 26.1542, lng: 85.8918 },
  { name: 'Vaishali', lat: 25.6858, lng: 85.2089 },
  { name: 'Nalanda', lat: 25.1367, lng: 85.4439 },
  { name: 'Khagaria', lat: 25.5020, lng: 86.4730 },
  { name: 'Purnia', lat: 25.7771, lng: 87.4753 },
  { name: 'Gaya', lat: 24.7914, lng: 85.0002 },
];

export const PRODUCT_CATEGORIES = [
  { id: 'wheat-bhusa', name: 'Wheat Bhusa', hiName: 'गेहूँ का भूसा', type: 'fodder', description: 'Clean, golden-dried wheat straw rich in roughage for dairy cattle.' },
  { id: 'paddy-bhusa', name: 'Paddy Bhusa', hiName: 'धान का पुआल / भूसा', type: 'fodder', description: 'Nutritious rice straw and chaff ideal for daily cattle feeding.' },
  { id: 'gram-pulse-bhusa', name: 'Gram / Pulse Bhusa', hiName: 'चना / दलहन भूसा', type: 'fodder', description: 'Protein-rich leguminous crop residue for high milk yield.' },
  { id: 'hara-chara', name: 'Hara Chara', hiName: 'हरा चारा', type: 'fodder', description: 'Freshly harvested green berseem, napier, and jowar fodder.' },
  { id: 'maize-silage', name: 'Maize Silage', hiName: 'मक्का साइलेज', type: 'fodder', description: 'Fermented high-energy corn silage packed for year-round nutrition.' },
  { id: 'hydroponic-fodder', name: 'Hydroponic Green Fodder', hiName: 'हाइड्रोपोनिक हरा चारा', type: 'fodder', description: 'Soil-free, enzyme-rich sprouted maize and barley fodder.' },
  { id: 'other-feed', name: 'Other Animal Feed', hiName: 'अन्य पशु आहार', type: 'fodder', description: 'Mustard cake (khali), chuni, chokar, and balanced mineral feed.' },
  { id: 'livestock', name: 'Livestock', hiName: 'पशुधन', type: 'livestock', description: 'Verified indigenous and crossbred dairy cows, buffaloes, and goats.' },
];

export const UNITS = ['Quintal', 'Bundle', 'Trolley', 'Kg', 'Head'];

export const ORDER_STATUSES = [
  'Pending',
  'Confirmed',
  'Processing',
  'Ready for Pickup',
  'Out for Delivery',
  'Delivered',
  'Cancelled',
];

export const DISTANCE_OPTIONS = [
  { label: 'Within 10 km', value: 10 },
  { label: 'Within 20 km', value: 20 },
  { label: 'Within 50 km', value: 50 },
  { label: 'All Distances', value: 500 },
];

export const SELLER_TYPES = [
  'Dairy Farmer',
  'Fodder Aggregator',
  'FPO / Cooperative',
  'Agri Residue Supplier',
  'Livestock Breeder',
];

export const COMPLAINT_CATEGORIES = [
  'Quality Issue',
  'Weight / Quantity Discrepancy',
  'Delivery Delay',
  'Payment Dispute',
  'Seller Unresponsive',
  'Listing Misinformation',
];
