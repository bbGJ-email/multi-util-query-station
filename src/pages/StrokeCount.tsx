import { useState } from "react";
import Layout from "@/components/Layout";
import { Search, PenTool, BookOpen, Info } from "lucide-react";
import { getStrokeCount, strokeData } from "@/data/strokeData";

export default function StrokeCount() {
  const [inputText, setInputText] = useState("");
  const [results, setResults] = useState<Array<{ char: string; count: number }>>([]);

  const handleSearch = () => {
    if (!inputText.trim()) return;
    const chars = inputText.split("").filter((c) => /[\u4e00-\u9fa5]/.test(c));
    const newResults = chars.map((char) => ({
      char,
      count: getStrokeCount(char),
    }));
    setResults(newResults);
  };

  const commonChars = [
    "一", "二", "三", "四", "五", "六", "七", "八", "九", "十",
    "人", "大", "小", "中", "国", "天", "地", "日", "月", "水",
  ];

  return (
    <Layout title="笔画查询">
      <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
        <div className="mb-4">
          <label className="block text-sm font-medium text-slate-700 mb-2">
            输入汉字
          </label>
          <div className="relative">
            <PenTool className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input
              type="text"
              placeholder="请输入汉字，支持多个"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              className="w-full pl-12 pr-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-yellow-500 focus:border-transparent outline-none transition-all text-xl"
              maxLength={20}
            />
          </div>
        </div>
        <button
          onClick={handleSearch}
          className="w-full bg-gradient-to-r from-yellow-500 to-amber-500 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all flex items-center justify-center"
        >
          <Search className="w-5 h-5 mr-2" />
          查询笔画
        </button>
      </div>

      {results.length > 0 && (
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <h3 className="text-lg font-bold text-slate-800 mb-4">查询结果</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-4">
            {results.map((item, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-yellow-50 to-amber-50 rounded-xl p-4 text-center"
              >
                <div className="text-5xl font-bold text-amber-600 mb-2">
                  {item.char}
                </div>
                <div className="text-sm text-slate-600">
                  {item.count > 0 ? `${item.count} 画` : "未收录"}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center">
          <BookOpen className="w-5 h-5 mr-2 text-yellow-500" />
          常用汉字示例
        </h3>
        <div className="grid grid-cols-5 sm:grid-cols-10 gap-3">
          {commonChars.map((char, index) => (
            <button
              key={index}
              onClick={() => {
                setInputText(char);
                setResults([{ char, count: getStrokeCount(char) }]);
              }}
              className="aspect-square bg-slate-50 hover:bg-yellow-50 rounded-xl flex items-center justify-center text-2xl font-bold text-slate-700 hover:text-yellow-600 transition-all"
            >
              {char}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-lg p-6 mt-6">
        <div className="flex items-start">
          <Info className="w-5 h-5 text-blue-500 mr-3 mt-0.5 flex-shrink-0" />
          <div>
            <h4 className="font-semibold text-slate-800 mb-2">说明</h4>
            <p className="text-sm text-slate-600">
              本功能提供常用汉字的笔画数查询。由于汉字笔画数据非常庞大，目前收录了部分常用汉字。
              如需更完整的笔画查询，建议使用专业的字典工具。
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}
