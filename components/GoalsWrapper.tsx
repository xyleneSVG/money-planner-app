'use client'

import { useEffect, useState } from 'react'
import { useMoneyPlanner } from '@/hooks/useMoneyPlanner'
import { Navigation } from '@/components/Navigation'
import { GoalCard } from '@/components/GoalCard'
import { GoalModal } from '@/components/GoalModal'
import { AddSavingsModal } from '@/components/AddSavingsModal'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'

export function GoalsWrapper() {
  const { goals, addGoal, updateGoal, deleteGoal, addLog, getProgressPercentage, isLoaded } = useMoneyPlanner()
  const [isGoalModalOpen, setIsGoalModalOpen] = useState(false)
  const [isAddSavingsOpen, setIsAddSavingsOpen] = useState(false)
  const [selectedGoalId, setSelectedGoalId] = useState<string | null>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleAddSavings = (amount: number, notes?: string) => {
    if (selectedGoalId) {
      addLog(selectedGoalId, amount, notes)
      setSelectedGoalId(null)
      setIsAddSavingsOpen(false)
    }
  }

  const handleCreateGoal = (goalData: {
    name: string
    targetAmount: number
    targetDate: string
    priority: 'low' | 'medium' | 'high'
    icon: string
    notes?: string
  }) => {
    addGoal({
      name: goalData.name,
      targetAmount: goalData.targetAmount,
      targetDate: goalData.targetDate,
      priority: goalData.priority,
      icon: goalData.icon,
      currentAmount: 0,
    })
    setIsGoalModalOpen(false)
  }

  const activeGoals = goals.filter(g => g.currentAmount < g.targetAmount)
  const completedGoals = goals.filter(g => g.currentAmount >= g.targetAmount)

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
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-2">Savings Goals</h1>
              <p className="text-muted-foreground">Create and track your savings goals.</p>
            </div>
            <Button onClick={() => setIsGoalModalOpen(true)} className="gap-2">
              <Plus className="w-4 h-4" />
              New Goal
            </Button>
          </div>

          {/* Active Goals */}
          {activeGoals.length > 0 && (
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-4">Active Goals ({activeGoals.length})</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {activeGoals.map(goal => (
                  <GoalCard
                    key={goal.id}
                    goal={goal}
                    progress={getProgressPercentage(goal)}
                    onAddSavings={(goalId) => {
                      setSelectedGoalId(goalId)
                      setIsAddSavingsOpen(true)
                    }}
                    onEdit={(goal) => {
                      // Edit functionality can be added here
                    }}
                    onDelete={(goalId) => {
                      deleteGoal(goalId)
                    }}
                    showActions={true}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Completed Goals */}
          {completedGoals.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold mb-4">Completed Goals ({completedGoals.length})</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {completedGoals.map(goal => (
                  <GoalCard
                    key={goal.id}
                    goal={goal}
                    progress={100}
                    onAddSavings={() => {}}
                    onEdit={() => {}}
                    onDelete={(goalId) => {
                      deleteGoal(goalId)
                    }}
                    showActions={true}
                    isCompleted={true}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Empty State */}
          {goals.length === 0 && (
            <div className="text-center py-12">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-xl font-semibold mb-2">No goals yet</h3>
              <p className="text-muted-foreground mb-6">Create your first savings goal to get started!</p>
              <Button onClick={() => setIsGoalModalOpen(true)} className="gap-2">
                <Plus className="w-4 h-4" />
                Create Goal
              </Button>
            </div>
          )}
        </div>
      </main>

      <GoalModal
        open={isGoalModalOpen}
        onOpenChange={setIsGoalModalOpen}
        onConfirm={handleCreateGoal}
      />

      <AddSavingsModal
        open={isAddSavingsOpen}
        onOpenChange={setIsAddSavingsOpen}
        goalName={goals.find(g => g.id === selectedGoalId)?.name || 'Goal'}
        onConfirm={handleAddSavings}
      />
    </div>
  )
}
