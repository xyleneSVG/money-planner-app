'use client'

import { Card } from '@/components/ui/card'
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts'
import { SavingsLog, SavingsGoal } from '@/hooks/useMoneyPlanner'

interface SavingsChartProps {
  logs: SavingsLog[]
  goals: SavingsGoal[]
  chartType?: 'line' | 'bar' | 'pie'
  title?: string
  days?: number
}

export function SavingsChart({ logs, goals, chartType = 'line', title = 'Savings Trend', days = 30 }: SavingsChartProps) {
  // Prepare data for line/bar chart
  const prepareTimeSeriesData = () => {
    const dataMap: Record<string, { date: string; amount: number }> = {}

    logs.forEach(log => {
      if (!dataMap[log.date]) {
        dataMap[log.date] = { date: log.date, amount: 0 }
      }
      dataMap[log.date].amount += log.amount
    })

    const now = new Date()
    const startDate = new Date(now.getTime() - days * 24 * 60 * 60 * 1000)

    const allDates = []
    let current = new Date(startDate)
    while (current <= now) {
      const dateStr = current.toISOString().split('T')[0]
      allDates.push(dateStr)
      current.setDate(current.getDate() + 1)
    }

    return allDates.map(date => ({
      date: date.substring(5), // MM-DD format
      amount: dataMap[date]?.amount || 0,
    }))
  }

  // Prepare data for pie chart
  const preparePieData = () => {
    return goals
      .filter(g => g.currentAmount > 0)
      .map(g => ({
        name: g.name,
        value: g.currentAmount,
      }))
  }

  const COLORS = [
    '#3b82f6', // blue
    '#8b5cf6', // purple
    '#ec4899', // pink
    '#f59e0b', // amber
    '#10b981', // emerald
    '#06b6d4', // cyan
    '#6366f1', // indigo
    '#f97316', // orange
  ]

  if (chartType === 'pie') {
    const pieData = preparePieData()
    if (pieData.length === 0) {
      return (
        <Card className="p-4">
          <h3 className="font-semibold mb-4">{title}</h3>
          <div className="h-64 flex items-center justify-center text-muted-foreground">
            No data to display
          </div>
        </Card>
      )
    }

    return (
      <Card className="p-4">
        <h3 className="font-semibold mb-4">{title}</h3>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              outerRadius={100}
              fill="#8884d8"
              dataKey="value"
            >
              {pieData.map((_, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(value) => `$${value}`} />
          </PieChart>
        </ResponsiveContainer>
      </Card>
    )
  }

  const timeSeriesData = prepareTimeSeriesData()

  return (
    <Card className="p-4">
      <h3 className="font-semibold mb-4">{title}</h3>
      <ResponsiveContainer width="100%" height={300}>
        {chartType === 'bar' ? (
          <BarChart data={timeSeriesData} margin={{ top: 20, right: 30, left: 0, bottom: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis dataKey="date" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip formatter={(value) => `$${value}`} />
            <Bar dataKey="amount" fill="#3b82f6" />
          </BarChart>
        ) : (
          <LineChart data={timeSeriesData} margin={{ top: 20, right: 30, left: 0, bottom: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis dataKey="date" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip formatter={(value) => `$${value}`} />
            <Line
              type="monotone"
              dataKey="amount"
              stroke="#3b82f6"
              strokeWidth={2}
              dot={{ fill: '#3b82f6', r: 4 }}
              connectNulls={true}
            />
          </LineChart>
        )}
      </ResponsiveContainer>
    </Card>
  )
}
