import { useState } from "react";
import Layout from "@/components/Layout";
import { Search, Truck, CheckCircle, Clock, MapPin, Package } from "lucide-react";

interface LogItem {
  time: string;
  status: string;
  location: string;
}

const mockExpressData: LogItem[] = [
  {
    time: "2024-01-15 14:30:00",
    status: "快件已签收，签收人：本人",
    location: "北京市朝阳区",
  },
  {
    time: "2024-01-15 09:00:00",
    status: "快递员正在派送中",
    location: "北京市朝阳区营业点",
  },
  {
    time: "2024-01-15 06:00:00",
    status: "快件已到达北京分拨中心",
    location: "北京市",
  },
  {
    time: "2024-01-14 18:00:00",
    status: "快件已从上海发出",
    location: "上海市",
  },
  {
    time: "2024-01-14 12:00:00",
    status: "商家已发货",
    location: "上海市浦东新区",
  },
];

export default function Express() {
  const [trackingNumber, setTrackingNumber] = useState("");
  const [expressCompany, setExpressCompany] = useState("sf");
  const [showResult, setShowResult] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackingNumber.trim()) return;
    setLoading(true);
    setTimeout(() => {
      setShowResult(true);
      setLoading(false);
    }, 1000);
  };

  return (
    <Layout title="快递查询">
      <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
        <form onSubmit={handleSearch}>
          <div className="mb-4">
            <label className="block text-sm font-medium text-slate-700 mb-2">
              快递公司
            </label>
            <select
              value={expressCompany}
              onChange={(e) => setExpressCompany(e.target.value)}
              className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all"
            >
              <option value="sf">顺丰速运</option>
              <option value="yt">圆通速递</option>
              <option value="zt">中通快递</option>
              <option value="st">申通快递</option>
              <option value="yd">韵达快递</option>
              <option value="jd">京东物流</option>
              <option value="ems">EMS</option>
            </select>
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-slate-700 mb-2">
              快递单号
            </label>
            <div className="relative">
              <Package className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input
                type="text"
                placeholder="请输入快递单号"
                value={trackingNumber}
                onChange={(e) => setTrackingNumber(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all"
              />
            </div>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
          >
            {loading ? (
              <span className="flex items-center">
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                查询中...
              </span>
            ) : (
              <span className="flex items-center">
                <Search className="w-5 h-5 mr-2" />
                查询物流
              </span>
            )}
          </button>
        </form>
      </div>

      {showResult && (
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="mb-6 pb-6 border-b border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center mr-4">
                  <Truck className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-800">顺丰速运</h3>
                  <p className="text-slate-500 text-sm font-mono">{trackingNumber || "SF1234567890"}</p>
                </div>
              </div>
              <div className="text-right">
                <div className="flex items-center text-green-600 font-semibold">
                  <CheckCircle className="w-5 h-5 mr-1" />
                  <span>已签收</span>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            {mockExpressData.map((item, index) => (
              <div key={index} className="relative pl-8">
                {index < mockExpressData.length - 1 && (
                  <div className="absolute left-3 top-6 bottom-0 w-0.5 bg-slate-200" />
                )}
                <div className={`absolute left-0 top-1 w-6 h-6 rounded-full flex items-center justify-center ${index === 0 ? "bg-green-500" : "bg-slate-300"}`}>
                  {index === 0 ? (
                    <CheckCircle className="w-4 h-4 text-white" />
                  ) : (
                    <Clock className="w-4 h-4 text-white" />
                  )}
                </div>
                <div className="bg-slate-50 rounded-xl p-4">
                  <p className="font-medium text-slate-800 mb-1">{item.status}</p>
                  <div className="flex items-center text-sm text-slate-500">
                    <MapPin className="w-4 h-4 mr-1" />
                    <span>{item.location}</span>
                  </div>
                  <p className="text-sm text-slate-400 mt-1">{item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </Layout>
  );
}
