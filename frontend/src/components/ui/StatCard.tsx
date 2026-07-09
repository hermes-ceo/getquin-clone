import { cn } from '../../utils/cn'

export function StatCard({ label, value, change, positive = true }: { 
  label: string
  value: string
  change: string
  positive?: boolean
}) {
  return (
    <div className={cn('card p-6')}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500">{label}</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
        </div>
        <div className="p-2 bg-gray-100 rounded-lg">
          <span className="text-2xl">📈</span>
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between">
        <span className={cn('text-sm font-medium', positive ? 'text-green-600' : 'text-red-600')}>
          {change}
        </span>
        <span className="text-xs text-gray-400">vs last month</span>
      </div>
    </div>
  )
}