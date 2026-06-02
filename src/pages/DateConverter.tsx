import { useState, useEffect } from "react";
import Layout from "@/components/Layout";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import dayjs from "dayjs";

export default function DateConverter() {
  const [selectedDate, setSelectedDate] = useState(dayjs().format("YYYY-MM-DD"));
  const [startDate, setStartDate] = useState(dayjs().format("YYYY-MM-DD"));
  const [endDate, setEndDate] = useState(dayjs().add(30, "day").format("YYYY-MM-DD"));

  // 简单的农历数据（仅作示例，实际农历算法更复杂）
  const getLunarDate = (date: dayjs.Dayjs) => {
    const lunarMonths = ["正月", "二月", "三月", "四月", "五月", "六月", "七月", "八月", "九月", "十月", "冬月", "腊月"];
    const lunarDays = ["初一", "初二", "初三", "初四", "初五", "初六", "初七", "初八", "初九", "初十", "十一", "十二", "十三", "十四", "十五", "十六", "十七", "十八", "十九", "二十", "廿一", "廿二", "廿三", "廿四", "廿五", "廿六", "廿七", "廿八", "廿九", "三十"];
    
    const day = date.date();
    const month = date.month();
    
    return {
      year: date.year() - 4,
      month: lunarMonths[month],
      day: lunarDays[day - 1],
    };
  };

  const lunarDate = getLunarDate(dayjs(selectedDate));
  const daysDiff = dayjs(endDate).diff(dayjs(startDate), "day");
  const today = dayjs();

  return (
    <Layout title="日期换算">
      <div className="space-y-6">
        {/* 日期转换 */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center">
            <Calendar className="w-5 h-5 mr-2 text-orange-500" />
            阳历农历转换
          </h3>
          <div className="mb-4">
            <label className="block text-sm font-medium text-slate-700 mb-2">
              选择日期
            </label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-4">
              <p className="text-sm text-slate-600 mb-1">阳历</p>
              <p className="text-2xl font-bold text-orange-600">
                {dayjs(selectedDate).format("YYYY年MM月DD日")}
              </p>
              <p className="text-sm text-slate-500 mt-1">
                星期{["日", "一", "二", "三", "四", "五", "六"][dayjs(selectedDate).day()]}
              </p>
            </div>
            <div className="bg-gradient-to-br from-amber-50 to-yellow-50 rounded-xl p-4">
              <p className="text-sm text-slate-600 mb-1">农历</p>
              <p className="text-2xl font-bold text-amber-600">
                {lunarDate.year}年{lunarDate.month}{lunarDate.day}
              </p>
            </div>
          </div>
        </div>

        {/* 日期差计算 */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center">
            <Clock className="w-5 h-5 mr-2 text-red-500" />
            日期差计算
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                开始日期
              </label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                结束日期
              </label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none transition-all"
              />
            </div>
          </div>
          <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-xl p-6 text-center">
            <p className="text-sm text-slate-600 mb-2">两个日期相差</p>
            <p className="text-4xl font-bold text-red-600">
              {Math.abs(daysDiff)} <span className="text-xl">天</span>
            </p>
          </div>
        </div>

        {/* 倒计时 */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center">
            <ArrowRight className="w-5 h-5 mr-2 text-orange-500" />
            重要节日倒计时
          </h3>
          <div className="space-y-3">
            {[
              { name: "春节", date: "2025-01-29" },
              { name: "劳动节", date: "2025-05-01" },
              { name: "国庆节", date: "2025-10-01" },
              { name: "元旦", date: "2026-01-01" },
            ].map((holiday, index) => {
              const holidayDate = dayjs(holiday.date);
              const diff = holidayDate.diff(today, "day");
              return (
                <div key={index} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                  <div>
                    <p className="font-medium text-slate-800">{holiday.name}</p>
                    <p className="text-sm text-slate-500">{holidayDate.format("YYYY年MM月DD日")}</p>
                  </div>
                  <div className="text-right">
                    {diff > 0 ? (
                      <p className="text-xl font-bold text-orange-600">还有 {diff} 天</p>
                    ) : diff === 0 ? (
                      <p className="text-xl font-bold text-green-600">今天</p>
                    ) : (
                      <p className="text-xl font-bold text-slate-400">已过 {Math.abs(diff)} 天</p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </Layout>
  );
}
