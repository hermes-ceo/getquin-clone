import { Card, CardHeader, CardBody } from '../components/ui/Card'
import { Button } from '../components/ui/Button'

export default function Assets() {
  const assets = [
    { symbol: 'AAPL', name: 'Apple Inc.', type: 'Stock', exchange: 'NASDAQ', currency: 'USD', price: 185.50, change: 2.34, changePercent: 1.28, marketCap: '2.89T' },
    { symbol: 'VTI', name: 'Vanguard Total Stock Market ETF', type: 'ETF', exchange: 'NYSEARCA', currency: 'USD', price: 234.20, change: -1.12, changePercent: -0.48, marketCap: '1.32T' },
    { symbol: 'MSFT', name: 'Microsoft Corporation', type: 'Stock', exchange: 'NASDAQ', currency: 'USD', price: 378.90, change: 4.56, changePercent: 1.22, marketCap: '2.81T' },
    { symbol: 'GOOGL', name: 'Alphabet Inc.', type: 'Stock', exchange: 'NASDAQ', currency: 'USD', price: 142.80, change: -0.85, changePercent: -0.59, marketCap: '1.78T' },
    { symbol: 'NVDA', name: 'NVIDIA Corporation', type: 'Stock', exchange: 'NASDAQ', currency: 'USD', price: 485.20, change: 12.45, changePercent: 2.63, marketCap: '1.20T' },
    { symbol: 'BND', name: 'Vanguard Total Bond Market ETF', type: 'ETF', exchange: 'NASDAQ', currency: 'USD', price: 72.40, change: 0.12, changePercent: 0.17, marketCap: '305B' },
    { symbol: 'TSLA', name: 'Tesla Inc.', type: 'Stock', exchange: 'NASDAQ', currency: 'USD', price: 248.50, change: -5.23, changePercent: -2.06, marketCap: '790B' },
    { symbol: 'JPM', name: 'JPMorgan Chase & Co.', type: 'Stock', exchange: 'NYSE', currency: 'USD', price: 168.90, change: 1.45, changePercent: 0.87, marketCap: '487B' },
  ]

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="text-2xl font-bold text-gray-900">Assets</h1>
        <div className="flex items-center gap-2">
          <input
            type="text"
            placeholder="Search assets..."
            className="input w-64"
          />
          <select className="input w-40">
            <option>All Types</option>
            <option>Stocks</option>
            <option>ETFs</option>
            <option>Bonds</option>
            <option>Crypto</option>
          </select>
        </div>
      </div>

      <Card>
        <CardBody>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-sm text-gray-500 border-b border-gray-100">
                  <th className="pb-3 font-medium">Asset</th>
                  <th className="pb-3 font-medium">Type</th>
                  <th className="pb-3 font-medium">Exchange</th>
                  <th className="pb-3 font-medium text-right">Price</th>
                  <th className="pb-3 font-medium text-right">Change</th>
                  <th className="pb-3 font-medium text-right">Market Cap</th>
                  <th className="pb-3 font-medium text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {assets.map((asset, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 text-sm font-medium">
                          {asset.symbol.slice(0, 2)}
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{asset.symbol}</p>
                          <p className="text-xs text-gray-500">{asset.name}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 text-sm text-gray-900">
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        {asset.type}
                      </span>
                    </td>
                    <td className="py-4 text-sm text-gray-500">{asset.exchange}</td>
                    <td className="py-4 text-sm font-medium text-gray-900 text-right">${asset.price.toFixed(2)}</td>
                    <td className="py-4 text-sm text-right">
                      <span className={asset.change >= 0 ? 'text-green-600' : 'text-red-600'}>
                        {asset.change >= 0 ? '+' : ''}${asset.change.toFixed(2)} ({asset.changePercent >= 0 ? '+' : ''}{asset.changePercent.toFixed(2)}%)
                      </span>
                    </td>
                    <td className="py-4 text-sm text-gray-500 text-right">{asset.marketCap}</td>
                    <td className="py-4 text-right">
                      <Button variant="ghost" size="sm">Track</Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardBody>
      </Card>
    </div>
  )
}