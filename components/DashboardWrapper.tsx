'use client'

import { useEffect, useState } from 'react'
import { useMoneyPlanner } from '@/hooks/useMoneyPlanner'
import { Navigation } from '@/components/Navigation'
import { DashboardStats } from '@/components/DashboardStats'
import { GoalCard } from '@/components/GoalCard'
import { SavingsChart } from '@/components/SavingsChart'
import { AddSavingsModal } from '@/components/AddSavingsModal'
import { TransactionModal } from '@/components/TransactionModal'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Sparkles, ChevronRight, Plus } from 'lucide-react'
import Link from 'next/link'
import { getGoalIcon } from '@/lib/goalIcons'

export function DashboardWrapper() {
  const { goals, logs, stats, isLoaded, addLog, addTransaction, getProgressPercentage } = useMoneyPlanner()
  const [selectedGoalId, setSelectedGoalId] = useState<string | null>(null)
  const [isAddSavingsOpen, setIsAddSavingsOpen] = useState(false)
  const [isTransactionOpen, setIsTransactionOpen] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleAddSavings = (amount: number, notes?: string) => {
    if (selectedGoalId) {
      addLog(selectedGoalId, amount, notes)
      setSelectedGoalId(null)
    }
  }

  const handleAddTransaction = (transaction: { type: 'income' | 'expense'; amount: number; category: string; description: string; date: string; notes?: string }) => {
    addTransaction(transaction)
    setIsTransactionOpen(false)
  }

  const topGoals = goals.slice(0, 3)
  const totalProgress = goals.length > 0
    ? goals.reduce((sum, g) => sum + getProgressPercentage(g), 0) / goals.length
    : 0

  if (!mounted || !isLoaded) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin text-4xl mb-4">💰</div>
          <p className="text-muted-foreground">Loading your money planner...</p>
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
          <div className="mb-8 flex items-start justify-between">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-2">Dashboard</h1>
              <p className="text-muted-foreground">Welcome back! Keep up your savings momentum.</p>
            </div>
            <Button onClick={() => setIsTransactionOpen(true)} className="gap-2">
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">Record</span>
            </Button>
          </div>

          {/* Stats Overview */}
          <div className="mb-8">
            <DashboardStats stats={stats} />
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* Left Column - Progress & Savings Chart */}
            <div className="lg:col-span-2 space-y-6">
              {/* Overall Progress */}
              <Card className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h2 className="text-lg md:text-xl font-bold">Overall Progress</h2>
                    <p className="text-sm text-muted-foreground">You&apos;re doing great!</p>
                  </div>
                  <div className="text-3xl font-bold text-blue-500">{Math.round(totalProgress)}%</div>
                </div>
                <div className="bg-muted rounded-full h-3 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-500"
                    style={{ width: `${totalProgress}%` }}
                  />
                </div>
              </Card>

              {/* Savings Trend */}
              <SavingsChart logs={logs} goals={goals} chartType="line" title="7-Day Savings Trend" days={7} />
            </div>

            {/* Right Column - Quick Actions */}
            <div className="space-y-6">
              <Card className="p-6 bg-gradient-to-br from-purple-500/10 to-pink-500/10 border-purple-500/20">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <Sparkles className="w-5 h-5 text-purple-500 mb-2" />
                    <h3 className="font-semibold">Keep Going!</h3>
                    <p className="text-xs text-muted-foreground mt-1">
                      You&apos;re {stats.level} levels in. Keep saving!
                    </p>
                  </div>
                </div>
                <div className="mt-4 space-y-2">
                  <p className="text-xs font-mono text-muted-foreground">
                    Level {stats.level} • {stats.points.toLocaleString()} points
                  </p>
                  <div className="bg-muted/50 rounded-full h-2">
                    <div
                      className="h-full bg-purple-500 transition-all duration-500"
                      style={{ width: `${((stats.points % 5000) / 5000) * 100}%` }}
                    />
                  </div>
                </div>
              </Card>

              {/* Top Goals Preview */}
              <Card className="p-6">
                <h3 className="font-semibold mb-4">Top Goals</h3>
                <div className="space-y-3">
                  {topGoals.length > 0 ? (
                    topGoals.map(goal => {
                      const goalIcon = getGoalIcon(goal.icon)
                      return (
                        <div key={goal.id} className="text-sm">
                          <div className="flex items-center justify-between mb-1">
                            <div className="flex items-center gap-2">
                              <div style={{ color: goalIcon.color }}>{goalIcon.icon}</div>
                              <span className="text-xs text-muted-foreground truncate">{goal.name}</span>
                            </div>
                            <span className="text-xs font-semibold">{Math.round(getProgressPercentage(goal))}%</span>
                          </div>
                          <div className="bg-muted h-1.5 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-blue-500"
                              style={{ width: `${getProgressPercentage(goal)}%` }}
                            />
                          </div>
                        </div>
                      )
                    })
                  ) : (
                    <p className="text-xs text-muted-foreground">No goals yet. Create one to get started!</p>
                  )}
                </div>
                <Link href="/goals">
                  <Button variant="outline" className="w-full mt-4 gap-2" size="sm">
                    View All <ChevronRight className="w-4 h-4" />
                  </Button>
                </Link>
              </Card>
            </div>
          </div>

          {/* Recent Goals */}
          {goals.length > 0 && (
            <div>
              <div className="mb-4">
                <h2 className="text-xl md:text-2xl font-bold">Your Goals</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {topGoals.map(goal => (
                  <GoalCard
                    key={goal.id}
                    goal={goal}
                    progress={getProgressPercentage(goal)}
                    onAddSavings={(goalId) => {
                      setSelectedGoalId(goalId)
                      setIsAddSavingsOpen(true)
                    }}
                    showActions={true}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      <AddSavingsModal
        open={isAddSavingsOpen}
        onOpenChange={setIsAddSavingsOpen}
        goalName={goals.find(g => g.id === selectedGoalId)?.name || 'Goal'}
        onConfirm={handleAddSavings}
      />

      <TransactionModal
        open={isTransactionOpen}
        onOpenChange={setIsTransactionOpen}
        onConfirm={handleAddTransaction}
      />
    </div>
  )
}
