import { Card, CardHeader, CardBody } from '../components/ui/Card'
import { StatCard } from '../components/ui/StatCard'

export default function Dashboard() {
  const stats = [
    { label: 'Total Portfolio Value', value: '$124,580.00', change: '+12.5%', positive: true },
    { label: 'Today\'s Change', value: '+$2,340.50', change: '+1.9%', positive: true },
    { label: 'Total Invested', value: '$98,200.00', change: '+26.9%', positive: true },
    { label: 'Dividend Yield', value: '2.4%', change: '+0.2%', positive: true },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <span className="flex items-center gap-1 text-green-600">
            <span className="w-2 h-2 rounded-full bg-green-600"></span>
            Market Open
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <h2 className="text-lg font-semibold text-gray-900">Portfolio Performance</h2>
            <p className="text-sm text-gray-500 mt-1">Last 30 days performance</p>
          </CardHeader>
          <CardBody>
            <div className="h-64 flex items-center justify-center text-gray-400">
              Chart placeholder - Portfolio performance chart
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <h2 className="text-lg font-semibold text-gray-900">Asset Allocation</h2>
            <p className="text-sm text-gray-500 mt-1">Distribution by asset class</p>
          </CardHeader>
          <CardBody>
            <div className="h-64 flex items-center justify-center text-gray-400">
              Chart placeholder - Asset allocation pie chart
            </div>
          </CardBody>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">Recent Transactions</h2>
            <a href="#" className="text-sm text-blue-600 hover:text-blue-700">View all</a>
          </div>
        </CardHeader>
        <CardBody>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-sm text-gray-500 border-b border-gray-100">
                  <th className="pb-3 font-medium">Date</th>
                  <th className="pb-3 font-medium">Asset</th>
                  <th className="pb-3 font-medium">Type</th>
                  <th className="pb-3 font-medium">Quantity</th>
                  <th className="pb-3 font-medium">Price</th>
                  <th className="pb-3 font-medium text-right">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                <tr className="hover:bg-gray-50">
                  <td className="py-3 text-sm text-gray-900">Dec 15, 2024</td>
                  <td className="py-3 text-sm text-gray-900">AAPL</td>
                  <td className="py-3"><span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">Buy</span></td>
                  <td className="py-3 text-sm text-gray-900">10</td>
                  <td className="py-3 text-sm text-gray-900">$185.50</td>
                  <td className="py-3 text-sm text-gray-900 text-right">-$1,855.00</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="py-3 text-sm text-gray-900">Dec 12, 2024</td>
                  <td className="py-3 text-sm text-gray-900">VTI</td>
                  <td className="py-3"><span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">Buy</span></td>
                  <td className="py-3 text-sm text-gray-900">25</td>
                  <td className="py-3 text-sm text-gray-900">$234.20</td>
                  <td className="py-3 text-sm text-gray-900 text-right">-$5,855.00</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="py-3 text-sm text-gray-900">Dec 10, 2024</td>
                  <td className="py-3 text-sm text-gray-900">AAPL</td>
                  <td className="py-3"><span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">Sell</span></td>
                  <td className="py-3 text-sm text-gray-900">5</td>
                  <td className="py-3 text-sm text-gray-900">$182.30</td>
                  <td className="py-3 text-sm text-green-600 text-right">+$911.50</td>
                </tr>
              </tbody>
            </table>
          </div>
        </CardBody>
      </Card>
    </div>
  )
}