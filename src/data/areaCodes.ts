export interface AreaCode {
  province: string;
  city: string;
  code: string;
  zipCode: string;
  pinyin: string;
}

export const areaCodes: AreaCode[] = [
  { province: "北京市", city: "北京", code: "010", zipCode: "100000", pinyin: "beijing" },
  { province: "上海市", city: "上海", code: "021", zipCode: "200000", pinyin: "shanghai" },
  { province: "天津市", city: "天津", code: "022", zipCode: "300000", pinyin: "tianjin" },
  { province: "重庆市", city: "重庆", code: "023", zipCode: "400000", pinyin: "chongqing" },
  { province: "河北省", city: "石家庄", code: "0311", zipCode: "050000", pinyin: "shijiazhuang" },
  { province: "河北省", city: "唐山", code: "0315", zipCode: "063000", pinyin: "tangshan" },
  { province: "河北省", city: "秦皇岛", code: "0335", zipCode: "066000", pinyin: "qinhuangdao" },
  { province: "山西省", city: "太原", code: "0351", zipCode: "030000", pinyin: "taiyuan" },
  { province: "内蒙古自治区", city: "呼和浩特", code: "0471", zipCode: "010000", pinyin: "huhehaote" },
  { province: "辽宁省", city: "沈阳", code: "024", zipCode: "110000", pinyin: "shenyang" },
  { province: "辽宁省", city: "大连", code: "0411", zipCode: "116000", pinyin: "dalian" },
  { province: "吉林省", city: "长春", code: "0431", zipCode: "130000", pinyin: "changchun" },
  { province: "黑龙江省", city: "哈尔滨", code: "0451", zipCode: "150000", pinyin: "haerbin" },
  { province: "江苏省", city: "南京", code: "025", zipCode: "210000", pinyin: "nanjing" },
  { province: "江苏省", city: "苏州", code: "0512", zipCode: "215000", pinyin: "suzhou" },
  { province: "浙江省", city: "杭州", code: "0571", zipCode: "310000", pinyin: "hangzhou" },
  { province: "浙江省", city: "宁波", code: "0574", zipCode: "315000", pinyin: "ningbo" },
  { province: "安徽省", city: "合肥", code: "0551", zipCode: "230000", pinyin: "hefei" },
  { province: "福建省", city: "福州", code: "0591", zipCode: "350000", pinyin: "fuzhou" },
  { province: "福建省", city: "厦门", code: "0592", zipCode: "361000", pinyin: "xiamen" },
  { province: "江西省", city: "南昌", code: "0791", zipCode: "330000", pinyin: "nanchang" },
  { province: "山东省", city: "济南", code: "0531", zipCode: "250000", pinyin: "jinan" },
  { province: "山东省", city: "青岛", code: "0532", zipCode: "266000", pinyin: "qingdao" },
  { province: "河南省", city: "郑州", code: "0371", zipCode: "450000", pinyin: "zhengzhou" },
  { province: "湖北省", city: "武汉", code: "027", zipCode: "430000", pinyin: "wuhan" },
  { province: "湖南省", city: "长沙", code: "0731", zipCode: "410000", pinyin: "changsha" },
  { province: "广东省", city: "广州", code: "020", zipCode: "510000", pinyin: "guangzhou" },
  { province: "广东省", city: "深圳", code: "0755", zipCode: "518000", pinyin: "shenzhen" },
  { province: "广西壮族自治区", city: "南宁", code: "0771", zipCode: "530000", pinyin: "nanning" },
  { province: "海南省", city: "海口", code: "0898", zipCode: "570000", pinyin: "haikou" },
  { province: "四川省", city: "成都", code: "028", zipCode: "610000", pinyin: "chengdu" },
  { province: "贵州省", city: "贵阳", code: "0851", zipCode: "550000", pinyin: "guiyang" },
  { province: "云南省", city: "昆明", code: "0871", zipCode: "650000", pinyin: "kunming" },
  { province: "西藏自治区", city: "拉萨", code: "0891", zipCode: "850000", pinyin: "lasa" },
  { province: "陕西省", city: "西安", code: "029", zipCode: "710000", pinyin: "xian" },
  { province: "甘肃省", city: "兰州", code: "0931", zipCode: "730000", pinyin: "lanzhou" },
  { province: "青海省", city: "西宁", code: "0971", zipCode: "810000", pinyin: "xining" },
  { province: "宁夏回族自治区", city: "银川", code: "0951", zipCode: "750000", pinyin: "yinchuan" },
  { province: "新疆维吾尔自治区", city: "乌鲁木齐", code: "0991", zipCode: "830000", pinyin: "wulumuqi" },
];
