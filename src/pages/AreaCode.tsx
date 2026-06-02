import { useState } from "react";
import Layout from "@/components/Layout";
import { areaCodes, type AreaCode as AreaCodeType } from "@/data/areaCodes";
import { Search, MapPin, Phone, Mail } from "lucide-react";

export default function AreaCode() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredAreaCodes = areaCodes.filter((item) =>
    item.city.includes(searchTerm) ||
    item.province.includes(searchTerm) ||
    item.code.includes(searchTerm) ||
    item.pinyin.includes(searchTerm.toLowerCase())
  );

  return (
    <Layout title="区号查询">
      <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
          <input
            type="text"
            placeholder="搜索城市名、省份、区号或拼音..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
          />
        </div>
      </div>

      <div className="space-y-4">
        {filteredAreaCodes.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
            <MapPin className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <p className="text-slate-500 text-lg">未找到匹配的城市</p>
          </div>
        ) : (
          filteredAreaCodes.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-slate-800 mb-1">
                    {item.city}
                  </h3>
                  <p className="text-slate-500">{item.province}</p>
                </div>
                <div className="text-right space-y-2">
                  <div className="flex items-center text-blue-600">
                    <Phone className="w-4 h-4 mr-2" />
                    <span className="font-mono text-xl font-bold">{item.code}</span>
                  </div>
                  <div className="flex items-center text-slate-500">
                    <Mail className="w-4 h-4 mr-2" />
                    <span className="font-mono">{item.zipCode}</span>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </Layout>
  );
}
