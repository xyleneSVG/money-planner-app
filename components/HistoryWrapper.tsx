'use client'

import { useEffect, useState } from 'react'
import { useMoneyPlanner } from '@/hooks/useMoneyPlanner'
import { Navigation } from '@/components/Navigation'
import { SavingsChart } from '@/components/SavingsChart'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

export function HistoryWrapper() {
  const { goals, logs, isLoaded, getStatsByPeriod } = useMoneyPlanner()
  const [period, setPeriod] = useState<7 | 30 | 90>(7)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const periodLogs = getStatsByPeriod(period)
  const totalSaved = periodLogs.reduce((sum, log) => sum + log.amount, 0)
  const avgPerDay = periodLogs.length > 0 ? totalSaved / period : 0
  const transactions = periodLogs.length

  if (!mounted || !isLoaded) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin text-4xl mb-4">💰</div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="md:pl-64 pb-24 md:pb-8">
        <div className="container max-w-7xl mx-auto p-4 md:p-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">History & Analytics</h1>
            <p className="text-muted-foreground">View your savings trends and transaction history.</p>
          </div>

          {/* Period Filter */}
          <div className="mb-8 flex gap-2">
            {[7, 30, 90].map((p) => (
              <Button
                key={p}
                variant={period === p ? 'default' : 'outline'}
                onClick={() => setPeriod(p as 7 | 30 | 90)}
              >
                Last {p} days
              </Button>
            ))}
          </div>

          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <Card className="p-6">
              <p className="text-sm text-muted-foreground mb-2">Total Saved</p>
              <p className="text-3xl font-bold">${totalSaved.toFixed(2)}</p>
            </Card>
            <Card className="p-6">
              <p className="text-sm text-muted-foreground mb-2">Avg Per Day</p>
              <p className="text-3xl font-bold">${avgPerDay.toFixed(2)}</p>
            </Card>
            <Card className="p-6">
              <p className="text-sm text-muted-foreground mb-2">Transactions</p>
              <p className="text-3xl font-bold">{transactions}</p>
            </Card>
          </div>

          {/* Charts */}
          <div className="space-y-8 mb-8">
            <SavingsChart logs={periodLogs} goals={goals} chartType="line" title="Savings Trend" days={period} />
            <SavingsChart logs={periodLogs} goals={goals} chartType="bar" title="Daily Savings Distribution" days={period} />
            <SavingsChart logs={periodLogs} goals={goals} chartType="pie" title="Savings by Goal" days={period} />
          </div>

          {/* Transaction History */}
          <Card className="p-6">
            <h3 className="text-lg font-bold mb-4">Transaction History</h3>
            {periodLogs.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-4 font-semibold">Date</th>
                      <th className="text-left py-3 px-4 font-semibold">Goal</th>
                      <th className="text-left py-3 px-4 font-semibold">Amount</th>
                      <th className="text-left py-3 px-4 font-semibold">Notes</th>
                    </tr>
                  </thead>
                  <tbody>
                    {periodLogs.map(log => {
                      const goal = goals.find(g => g.id === log.goalId)
                      return (
                        <tr key={log.id} className="border-b border-border last:border-b-0">
                          <td className="py-3 px-4">{new Date(log.date).toLocaleDateString()}</td>
                          <td className="py-3 px-4">{goal?.icon} {goal?.name || 'Unknown'}</td>
                          <td className="py-3 px-4 font-semibold">${log.amount.toFixed(2)}</td>
                          <td className="py-3 px-4 text-muted-foreground">{log.notes || '-'}</td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-muted-foreground text-center py-8">No transactions in this period</p>
            )}
          </Card>
        </div>
      </main>
    </div>
  )
}
