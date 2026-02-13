export const PROVINCE_ADCODES: Record<string, number> = {
  "北京市": 110000,
  "天津市": 120000,
  "河北省": 130000,
  "山西省": 140000,
  "内蒙古自治区": 150000,
  "辽宁省": 210000,
  "吉林省": 220000,
  "黑龙江省": 230000,
  "上海市": 310000,
  "江苏省": 320000,
  "浙江省": 330000,
  "安徽省": 340000,
  "福建省": 350000,
  "江西省": 360000,
  "山东省": 370000,
  "河南省": 410000,
  "湖北省": 420000,
  "湖南省": 430000,
  "广东省": 440000,
  "广西壮族自治区": 450000,
  "海南省": 460000,
  "重庆市": 500000,
  "四川省": 510000,
  "贵州省": 520000,
  "云南省": 530000,
  "西藏自治区": 540000,
  "陕西省": 610000,
  "甘肃省": 620000,
  "青海省": 630000,
  "宁夏回族自治区": 640000,
  "新疆维吾尔自治区": 650000,
  "台湾省": 710000,
  "香港特别行政区": 810000,
  "澳门特别行政区": 820000
};

export const PROVINCIAL_CAPITALS: Record<number, { name: string; lat: number; lng: number }> = {
  110000: { name: "北京", lat: 39.9042, lng: 116.4074 },
  120000: { name: "天津", lat: 39.0842, lng: 117.2008 },
  130000: { name: "石家庄", lat: 38.0423, lng: 114.5149 },
  140000: { name: "太原", lat: 37.8706, lng: 112.5489 },
  150000: { name: "呼和浩特", lat: 40.8415, lng: 111.7492 },
  210000: { name: "沈阳", lat: 41.8057, lng: 123.4315 },
  220000: { name: "长春", lat: 43.8171, lng: 125.3235 },
  230000: { name: "哈尔滨", lat: 45.8038, lng: 126.5349 },
  310000: { name: "上海", lat: 31.2304, lng: 121.4737 },
  320000: { name: "南京", lat: 32.0603, lng: 118.7969 },
  330000: { name: "杭州", lat: 30.2741, lng: 120.1551 },
  340000: { name: "合肥", lat: 31.8206, lng: 117.2272 },
  350000: { name: "福州", lat: 26.0745, lng: 119.2965 },
  360000: { name: "南昌", lat: 28.6820, lng: 115.8579 },
  370000: { name: "济南", lat: 36.6512, lng: 117.1205 },
  410000: { name: "郑州", lat: 34.7466, lng: 113.6253 },
  420000: { name: "武汉", lat: 30.5928, lng: 114.3055 },
  430000: { name: "长沙", lat: 28.2282, lng: 112.9388 },
  440000: { name: "广州", lat: 23.1291, lng: 113.2644 },
  450000: { name: "南宁", lat: 22.8170, lng: 108.3665 },
  460000: { name: "海口", lat: 20.0174, lng: 110.3492 },
  500000: { name: "重庆", lat: 29.5630, lng: 106.5516 },
  510000: { name: "成都", lat: 30.5723, lng: 104.0665 },
  520000: { name: "贵阳", lat: 26.6470, lng: 106.6302 },
  530000: { name: "昆明", lat: 24.8801, lng: 102.8329 },
  540000: { name: "拉萨", lat: 29.6525, lng: 91.1721 },
  610000: { name: "西安", lat: 34.3416, lng: 108.9398 },
  620000: { name: "兰州", lat: 36.0611, lng: 103.8343 },
  630000: { name: "西宁", lat: 36.6171, lng: 101.7782 },
  640000: { name: "银川", lat: 38.4872, lng: 106.2309 },
  650000: { name: "乌鲁木齐", lat: 43.8256, lng: 87.6168 },
  710000: { name: "台北", lat: 25.0330, lng: 121.5654 },
  810000: { name: "香港", lat: 22.3193, lng: 114.1694 },
  820000: { name: "澳门", lat: 22.1987, lng: 113.5439 }
};

export const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
  const R = 6371; // Radius of the earth in km
  const dLat = deg2rad(lat2 - lat1);
  const dLon = deg2rad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const d = R * c; // Distance in km
  return Math.round(d);
};

function deg2rad(deg: number): number {
  return deg * (Math.PI / 180);
}
