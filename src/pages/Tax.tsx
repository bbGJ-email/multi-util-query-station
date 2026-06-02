import { useState } from "react";
import Layout from "@/components/Layout";
import { Calculator, DollarSign, TrendingDown, TrendingUp } from "lucide-react";

interface TaxBracket {
  threshold: number;
  rate: number;
  quickDeduction: number;
}

const taxBrackets: TaxBracket[] = [
  { threshold: 0, rate: 0.03, quickDeduction: 0 },
  { threshold: 3000, rate: 0.1, quickDeduction: 210 },
  { threshold: 12000, rate: 0.2, quickDeduction: 1410 },
  { threshold: 25000, rate: 0.25, quickDeduction: 2660 },
  { threshold: 35000, rate: 0.3, quickDeduction: 4410 },
  { threshold: 55000, rate: 0.35, quickDeduction: 7160 },
  { threshold: 80000, rate: 0.45, quickDeduction: 15160 },
];

export default function Tax() {
  const [monthlySalary, setMonthlySalary] = useState("");
  const [socialSecurity, setSocialSecurity] = useState("");
  const [specialDeduction, setSpecialDeduction] = useState("");
  const [otherDeduction, setOtherDeduction] = useState("");
  const [result, setResult] = useState<{
    taxableIncome: number;
    taxRate: number;
    quickDeduction: number;
    monthlyTax: number;
    annualTax: number;
    afterTaxIncome: number;
  } | null>(null);

  const calculateTax = () => {
    const salary = parseFloat(monthlySalary) || 0;
    const ss = parseFloat(socialSecurity) || 0;
    const sd = parseFloat(specialDeduction) || 0;
    const od = parseFloat(otherDeduction) || 0;

    const threshold = 5000;
    const taxableIncome = Math.max(0, salary - ss - sd - od - threshold);

    let taxRate = 0;
    let quickDeduction = 0;
    for (let i = taxBrackets.length - 1; i >= 0; i--) {
      if (taxableIncome > taxBrackets[i].threshold) {
        taxRate = taxBrackets[i].rate;
        quickDeduction = taxBrackets[i].quickDeduction;
        break;
      }
    }

    const monthlyTax = Math.max(0, taxableIncome * taxRate - quickDeduction);
    const annualTax = monthlyTax * 12;
    const afterTaxIncome = salary - ss - monthlyTax;

    setResult({
      taxableIncome,
      taxRate,
      quickDeduction,
      monthlyTax,
      annualTax,
      afterTaxIncome,
    });
  };

  return (
    <Layout title="个税计算">
      <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              月收入（元）
            </label>
            <div className="relative">
              <DollarSign className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input
                type="number"
                placeholder="请输入月收入"
                value={monthlySalary}
                onChange={(e) => setMonthlySalary(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              五险一金（元）
            </label>
            <input
              type="number"
              placeholder="请输入五险一金金额"
              value={socialSecurity}
              onChange={(e) => setSocialSecurity(e.target.value)}
              className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              专项附加扣除（元）
            </label>
            <input
              type="number"
              placeholder="子女教育、继续教育等"
              value={specialDeduction}
              onChange={(e) => setSpecialDeduction(e.target.value)}
              className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              其他扣除（元）
            </label>
            <input
              type="number"
              placeholder="商业保险等"
              value={otherDeduction}
              onChange={(e) => setOtherDeduction(e.target.value)}
              className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
            />
          </div>

          <button
            onClick={calculateTax}
            className="w-full bg-gradient-to-r from-green-500 to-teal-500 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all flex items-center justify-center"
          >
            <Calculator className="w-5 h-5 mr-2" />
            计算个税
          </button>
        </div>
      </div>

      {result && (
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-slate-800 mb-6">计算结果</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="bg-gradient-to-br from-green-50 to-teal-50 rounded-xl p-4">
              <p className="text-sm text-slate-600 mb-1">税后收入</p>
              <p className="text-3xl font-bold text-green-600">
                ¥{result.afterTaxIncome.toFixed(2)}
              </p>
            </div>
            <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-xl p-4">
              <p className="text-sm text-slate-600 mb-1">本月个税</p>
              <p className="text-3xl font-bold text-red-600">
                ¥{result.monthlyTax.toFixed(2)}
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center py-3 border-b border-slate-100">
              <span className="text-slate-600">应纳税所得额</span>
              <span className="font-semibold text-slate-800">¥{result.taxableIncome.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center py-3 border-b border-slate-100">
              <span className="text-slate-600">适用税率</span>
              <span className="font-semibold text-slate-800">{(result.taxRate * 100).toFixed(0)}%</span>
            </div>
            <div className="flex justify-between items-center py-3 border-b border-slate-100">
              <span className="text-slate-600">速算扣除数</span>
              <span className="font-semibold text-slate-800">¥{result.quickDeduction.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center py-3">
              <span className="text-slate-600">年度个税</span>
              <span className="font-semibold text-slate-800">¥{result.annualTax.toFixed(2)}</span>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
}
