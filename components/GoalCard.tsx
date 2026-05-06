'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { SavingsGoal } from '@/hooks/useMoneyPlanner'
import { Trash2, Edit2, Plus } from 'lucide-react'
import { Progress } from '@/components/ui/progress'
import { getGoalIcon } from '@/lib/goalIcons'
import { formatCurrency } from '@/lib/currency'

interface GoalCardProps {
  goal: SavingsGoal
  progress: number
  onAddSavings: (goalId: string) => void
  onEdit?: (goal: SavingsGoal) => void
  onDelete?: (goalId: string) => void
  showActions?: boolean
}

export function GoalCard({
  goal,
  progress,
  onAddSavings,
  onEdit,
  onDelete,
  showActions = true,
}: GoalCardProps) {
  const isCompleted = progress >= 100
  const remaining = Math.max(0, goal.targetAmount - goal.currentAmount)

  return (
    <Card className={`p-4 border-border/50 transition-all ${isCompleted ? 'border-green-500/50 bg-green-500/5' : ''}`}>
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3 flex-1">
            <div className={`p-3 rounded-lg ${getGoalIcon(goal.icon).bgColor}`}>
              <div style={{ color: getGoalIcon(goal.icon).color }}>
                {getGoalIcon(goal.icon).icon}
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-sm md:text-base truncate">{goal.name}</h3>
              <p className="text-xs text-muted-foreground">Target: {formatCurrency(goal.targetAmount)}</p>
            </div>
          </div>
          {isCompleted && <span className="text-xs font-semibold text-green-500 bg-green-500/10 px-2 py-1 rounded">Completed</span>}
        </div>

        {/* Progress */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs md:text-sm">
            <span className="text-muted-foreground">{formatCurrency(goal.currentAmount)} saved</span>
            <span className="font-semibold">{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} className="h-2" />
          {!isCompleted && <p className="text-xs text-muted-foreground">{formatCurrency(remaining)} to go</p>}
        </div>

        {/* Actions */}
        {showActions && (
          <div className="flex gap-2 pt-2">
            <Button
              size="sm"
              className="flex-1 h-8 text-xs"
              onClick={() => onAddSavings(goal.id)}
            >
              <Plus className="w-3 h-3 mr-1" />
              Add Savings
            </Button>
            {onEdit && (
              <Button
                size="sm"
                variant="outline"
                className="h-8 px-2"
                onClick={() => onEdit(goal)}
              >
                <Edit2 className="w-3 h-3" />
              </Button>
            )}
            {onDelete && (
              <Button
                size="sm"
                variant="outline"
                className="h-8 px-2 text-destructive"
                onClick={() => onDelete(goal.id)}
              >
                <Trash2 className="w-3 h-3" />
              </Button>
            )}
          </div>
        )}
      </div>
    </Card>
  )
}
