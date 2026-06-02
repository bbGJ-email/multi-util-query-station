import { Link } from "react-router-dom";
import { Phone, Truck, Calculator, Calendar, PenTool, ArrowRight } from "lucide-react";

interface FeatureCard {
  title: string;
  description: string;
  path: string;
  icon: React.ComponentType<any>;
  color: string;
}

const features: FeatureCard[] = [
  {
    title: "区号查询",
    description: "查询国内各城市的电话区号和邮政编码",
    path: "/area-code",
    icon: Phone,
    color: "from-blue-500 to-cyan-500",
  },
  {
    title: "快递查询",
    description: "查询快递物流信息，追踪包裹配送状态",
    path: "/express",
    icon: Truck,
    color: "from-purple-500 to-pink-500",
  },
  {
    title: "个税计算",
    description: "个人所得税计算器，快速计算应缴税额",
    path: "/tax",
    icon: Calculator,
    color: "from-green-500 to-teal-500",
  },
  {
    title: "日期换算",
    description: "阳历农历互转，计算日期差值和倒计时",
    path: "/date-converter",
    icon: Calendar,
    color: "from-orange-500 to-red-500",
  },
  {
    title: "笔画查询",
    description: "查询汉字笔画数，学习汉字书写",
    path: "/stroke-count",
    icon: PenTool,
    color: "from-yellow-500 to-amber-500",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent mb-4">
            实用查询站
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            一站式查询工具，包含区号查询、快递查询、个税计算、日期换算、汉字笔画查询等功能
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Link
              key={feature.path}
              to={feature.path}
              className="group"
            >
              <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden">
                <div className={`bg-gradient-to-br ${feature.color} p-6`}>
                  <feature.icon className="w-12 h-12 text-white" />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-slate-800 mb-2 group-hover:text-blue-600 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-slate-600 mb-4">
                    {feature.description}
                  </p>
                  <div className="flex items-center text-blue-600 font-medium group-hover:translate-x-1 transition-transform">
                    <span>立即使用</span>
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-16 text-center text-slate-500">
          <p>© 2024 实用查询站 - 让查询更简单</p>
        </div>
      </div>
    </div>
  );
}
