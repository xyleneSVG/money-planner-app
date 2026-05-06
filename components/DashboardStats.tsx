'use client'

import { Card } from '@/components/ui/card'
import { UserStats } from '@/hooks/useMoneyPlanner'
import { DollarSign, Zap, Trophy, Flame, TrendingUp, ArrowUp, ArrowDown } from 'lucide-react'
import { formatCurrency } from '@/lib/currency'

interface DashboardStatsProps {
  stats: UserStats
}

export function DashboardStats({ stats }: DashboardStatsProps) {
  const balance = stats.totalIncome - stats.totalExpense + stats.totalSaved
  
  const statItems = [
    {
      icon: DollarSign,
      label: 'Balance',
      value: formatCurrency(balance),
      color: 'text-green-500',
      bgColor: 'bg-green-500/10',
    },
    {
      icon: ArrowUp,
      label: 'Income',
      value: formatCurrency(stats.totalIncome),
      color: 'text-blue-500',
      bgColor: 'bg-blue-500/10',
    },
    {
      icon: ArrowDown,
      label: 'Expense',
      value: formatCurrency(stats.totalExpense),
      color: 'text-red-500',
      bgColor: 'bg-red-500/10',
    },
    {
      icon: TrendingUp,
      label: 'Total Saved',
      value: formatCurrency(stats.totalSaved),
      color: 'text-blue-600',
      bgColor: 'bg-blue-600/10',
    },
    {
      icon: Trophy,
      label: 'Level',
      value: stats.level.toString(),
      color: 'text-amber-500',
      bgColor: 'bg-amber-500/10',
    },
    {
      icon: Zap,
      label: 'Points',
      value: stats.points.toLocaleString(),
      color: 'text-purple-500',
      bgColor: 'bg-purple-500/10',
    },
    {
      icon: Flame,
      label: 'Streak',
      value: `${stats.streakDays} days`,
      color: 'text-red-500',
      bgColor: 'bg-red-500/10',
    },
  ]

  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4 lg:grid-cols-7 md:gap-4">
      {statItems.map((item, idx) => {
        const Icon = item.icon
        return (
          <Card key={idx} className="p-4 border-border/50">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs text-muted-foreground md:text-sm">{item.label}</p>
                <p className="mt-2 text-sm font-bold md:text-lg truncate">{item.value}</p>
              </div>
              <div className={`${item.bgColor} p-2 rounded-lg`}>
                <Icon className={`w-4 h-4 md:w-5 md:h-5 ${item.color}`} />
              </div>
            </div>
          </Card>
        )
      })}
    </div>
  )
}
