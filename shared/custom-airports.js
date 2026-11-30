export const PINNED_AIRPORTS = [
  {
    id: '/jichang/onelight',
    slug: 'onelight',
    path: '/jichang/onelight',
    name: 'OneLight',
    icon: '',
    traffic: '',
    trafficGb: null,
    speed: '',
    devices: '',
    currency: '¥',
    priceAmount: 25,
    priceText: '¥25',
    period: '月付',
    tags: [],
    purchaseUrl: 'https://c.onelight.cc/',
  },
];

export const CUSTOM_AIRPORT_DETAILS = {
  '/jichang/onelight': {
    kind: 'airport',
    path: '/jichang/onelight',
    sourceUrl: 'https://c.onelight.cc/',
    sourceLabel: '前往官网 (c.onelight.cc)',
    name: 'OneLight',
    icon: '',
    summary: 'OneLight 机场，参考月付 ¥25 起，完整套餐与节点信息请前往官网查看。',
    contacts: [],
    purchaseUrl: 'https://c.onelight.cc/',
    plans: [
      {
        name: '月付套餐',
        quota: '',
        specs: [],
        price: '¥25',
        period: '月付',
      },
    ],
  },
};

export function getCustomAirportDetail(path) {
  return CUSTOM_AIRPORT_DETAILS[path] || null;
}
