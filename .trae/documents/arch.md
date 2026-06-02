## 1. Architecture Design
```mermaid
graph TB
    A[用户浏览器] --> B[React 前端应用]
    B --> C[路由管理]
    C --> D[首页组件]
    C --> E[区号查询组件]
    C --> F[快递查询组件]
    C --> G[个税计算组件]
    C --> H[日期换算组件]
    C --> I[汉字笔画查询组件]
    E --> J[本地数据]
    G --> K[计算逻辑]
    H --> L[日期处理库]
    I --> M[笔画数据]
```

## 2. Technology Description
- Frontend: React@18 + TypeScript + tailwindcss@3 + vite
- Initialization Tool: vite-init
- Backend: None (纯前端应用)
- Database: 本地 JSON 数据
- 图标库: lucide-react
- 日期处理: dayjs

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| / | 首页，功能导航 |
| /area-code | 区号查询页面 |
| /express | 快递查询页面 |
| /tax | 个税计算页面 |
| /date-converter | 日期换算页面 |
| /stroke-count | 汉字笔画查询页面 |

## 4. Data Structure
### 4.1 区号数据
```typescript
interface AreaCode {
  province: string;
  city: string;
  code: string;
  zipCode: string;
}
```

### 4.2 个税计算参数
```typescript
interface TaxParams {
  monthlySalary: number;
  socialSecurity: number;
  specialDeduction: number;
  otherDeduction: number;
}

interface TaxResult {
  taxableIncome: number;
  taxRate: number;
  quickDeduction: number;
  monthlyTax: number;
  annualTax: number;
}
```

### 4.3 汉字笔画数据
```typescript
interface StrokeData {
  character: string;
  count: number;
  strokes: string[];
}
```
