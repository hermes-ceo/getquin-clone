import { Card, CardHeader, CardBody } from '../components/ui/Card'
import { StatCard } from '../components/ui/StatCard'

export default function Portfolio() {
  const holdings = [
    { symbol: 'AAPL', name: 'Apple Inc.', shares: 45, price: 185.50, value: 8347.50, change: 2.34, changePercent: 1.28, allocation: 6.7 },
    { symbol: 'VTI', name: 'Vanguard Total Stock Market ETF', shares: 120, price: 234.20, value: 28104.00, change: -1.12, changePercent: -0.48, allocation: 22.5 },
    { symbol: 'MSFT', name: 'Microsoft Corporation', shares: 30, price: 378.90, value: 11367.00, change: 4.56, changePercent: 1.22, allocation: 9.1 },
    { symbol: 'GOOGL', name: 'Alphabet Inc.', shares: 25, price: 142.80, value: 3570.00, change: -0.85, changePercent: -0.59, allocation: 2.9 },
    { symbol: 'NVDA', name: 'NVIDIA Corporation', shares: 15, price: 485.20, value: 7278.00, change: 12.45, changePercent: 2.63, allocation: 5.8 },
    { symbol: 'BND', name: 'Vanguard Total Bond Market ETF', shares: 200, price: 72.40, value: 14480.00, change: 0.12, changePercent: 0.17, allocation: 11.6 },
  ]

  const totalValue = holdings.reduce((sum, h) => sum + h.value, 0)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Portfolio</h1>
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-500">Total Value: </span>
          <span className="text-lg font-bold text-gray-900">${totalValue.toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
        </div>
      </div>

      <Card>
        <CardHeader>
          <h2 className="text-lg font-semibold text-gray-900">Holdings</h2>
        </CardHeader>
        <CardBody>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-sm text-gray-500 border-b border-gray-100">
                  <th className="pb-3 font-medium">Asset</th>
                  <th className="pb-3 font-medium text-right">Shares</th>
                  <th className="pb-3 font-medium text-right">Price</th>
                  <th className="pb-3 font-medium text-right">Value</th>
                  <th className="pb-3 font-medium text-right">Day Change</th>
                  <th className="pb-3 font-medium text-right">Allocation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {holdings.map((holding) => (
                  <tr key={holding.symbol} className="hover:bg-gray-50">
                    <td className="py-4">
                      <div className="font-medium text-gray-900">{holding.symbol}</div>
                      <div className="text-sm text-gray-500">{holding.name}</div>
                    </td>
                    <td className="py-4 text-right text-sm text-gray-900">{holding.shares.toLocaleString()}</td>
                    <td className="py-4 text-right text-sm text-gray-900">${holding.price.toFixed(2)}</td>
                    <td className="py-4 text-right font-medium text-gray-900">${holding.value.toLocaleString(undefined, {minimumFractionDigits: 2})}</td>
                    <td className="py-4 text-right">
                      <span className={holding.change >= 0 ? 'text-green-600' : 'text-red-600'} text-sm font-medium>
                        {holding.change >= 0 ? '+' : ''}${holding.change.toFixed(2)} ({holding.changePercent >= 0 ? '+' : ''}{holding.changePercent.toFixed(2)}%)
                      </span>
                    </td>
                    <td className="py-4 text-right text-sm text-gray-900">{holding.allocation}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardBody>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <h2 className="text-lg font-semibold text-gray-900">Asset Allocation</h2>
          </CardHeader>
          <CardBody>
            <div className="h-64 flex items-center justify-center text-gray-400">
              Chart placeholder - Asset allocation pie chart
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <h2 className="text-lg font-semibold text-gray-900">Performance History</h2>
          </CardHeader>
          <CardBody>
            <div className="h-64 flex items-center justify-center text-gray-400">
              Chart placeholder - Portfolio performance line chart
            </div>
          </CardBody>
        </Card>
      </div>
    </div>
  )
}