'use client'

import { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { SavingsGoal } from '@/hooks/useMoneyPlanner'
import { GOAL_ICONS } from '@/lib/goalIcons'

interface GoalModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onConfirm: (goalData: Omit<SavingsGoal, 'id' | 'createdAt'>) => void
  initialGoal?: SavingsGoal
}

export function GoalModal({
  open,
  onOpenChange,
  onConfirm,
  initialGoal,
}: GoalModalProps) {
  const [name, setName] = useState(initialGoal?.name || '')
  const [targetAmount, setTargetAmount] = useState(initialGoal?.targetAmount.toString() || '')
  const [targetDate, setTargetDate] = useState(initialGoal?.targetDate || '')
  const [priority, setPriority] = useState<'low' | 'medium' | 'high'>(initialGoal?.priority || 'medium')
  const [icon, setIcon] = useState(initialGoal?.icon || GOAL_ICONS[0].id)
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name || !targetAmount || !targetDate) return

    setIsLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 300))
      onConfirm({
        name,
        targetAmount: parseFloat(targetAmount),
        currentAmount: initialGoal?.currentAmount || 0,
        targetDate,
        priority,
        icon,
      })
      setName('')
      setTargetAmount('')
      setTargetDate('')
      setPriority('medium')
      setIcon(GOAL_ICONS[0].id)
      onOpenChange(false)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{initialGoal ? 'Edit Goal' : 'Create New Goal'}</DialogTitle>
          <DialogDescription>
            {initialGoal ? 'Update your savings goal' : 'Set a new savings goal to get started'}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="icon">Select Icon</Label>
            <div className="grid grid-cols-4 gap-2 max-h-40 overflow-y-auto">
              {GOAL_ICONS.map(goalIcon => (
                <button
                  key={goalIcon.id}
                  type="button"
                  onClick={() => setIcon(goalIcon.id)}
                  className={`p-3 rounded-lg border-2 transition-all flex flex-col items-center gap-1 ${
                    icon === goalIcon.id
                      ? `border-blue-500 ${goalIcon.bgColor}`
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  <div style={{ color: goalIcon.color }}>
                    {goalIcon.icon}
                  </div>
                  <span className="text-xs text-muted-foreground">{goalIcon.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="name">Goal Name</Label>
            <Input
              id="name"
              placeholder="e.g., New Laptop"
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={isLoading}
              autoFocus
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="target">Target Amount (Rp)</Label>
            <Input
              id="target"
              type="number"
              step="1000"
              min="0"
              placeholder="Enter target amount"
              value={targetAmount}
              onChange={(e) => setTargetAmount(e.target.value)}
              disabled={isLoading}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="date">Target Date</Label>
            <Input
              id="date"
              type="date"
              value={targetDate}
              onChange={(e) => setTargetDate(e.target.value)}
              disabled={isLoading}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="priority">Priority</Label>
            <Select value={priority} onValueChange={(v) => setPriority(v as any)}>
              <SelectTrigger id="priority" disabled={isLoading}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">Low</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="high">High</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex gap-2 justify-end pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={isLoading}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={!name || !targetAmount || !targetDate || isLoading}
            >
              {isLoading ? 'Saving...' : initialGoal ? 'Update Goal' : 'Create Goal'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
