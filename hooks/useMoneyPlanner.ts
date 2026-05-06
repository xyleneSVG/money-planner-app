'use client'

import { useState, useEffect } from 'react'

export interface SavingsGoal {
  id: string
  name: string
  targetAmount: number
  currentAmount: number
  targetDate: string
  priority: 'low' | 'medium' | 'high'
  icon: string
  createdAt: string
}

export interface SavingsLog {
  id: string
  goalId: string
  amount: number
  date: string
  notes?: string
  type: 'savings'
}

export interface Transaction {
  id: string
  type: 'income' | 'expense'
  amount: number
  category: string
  description: string
  date: string
  notes?: string
}

export interface UserStats {
  totalSaved: number
  totalIncome: number
  totalExpense: number
  totalGoals: number
  completedGoals: number
  level: number
  points: number
  streakDays: number
  lastActivityDate: string
  badges: string[]
}

const STORAGE_KEYS = {
  GOALS: 'money_planner_goals',
  LOGS: 'money_planner_logs',
  TRANSACTIONS: 'money_planner_transactions',
  STATS: 'money_planner_stats',
}

const DEFAULT_STATS: UserStats = {
  totalSaved: 0,
  totalIncome: 0,
  totalExpense: 0,
  totalGoals: 0,
  completedGoals: 0,
  level: 1,
  points: 0,
  streakDays: 0,
  lastActivityDate: new Date().toISOString().split('T')[0],
  badges: [],
}

export function useMoneyPlanner() {
  const [goals, setGoals] = useState<SavingsGoal[]>([])
  const [logs, setLogs] = useState<SavingsLog[]>([])
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [stats, setStats] = useState<UserStats>(DEFAULT_STATS)
  const [isLoaded, setIsLoaded] = useState(false)

  // Load from localStorage
  useEffect(() => {
    const storedGoals = localStorage.getItem(STORAGE_KEYS.GOALS)
    const storedLogs = localStorage.getItem(STORAGE_KEYS.LOGS)
    const storedTransactions = localStorage.getItem(STORAGE_KEYS.TRANSACTIONS)
    const storedStats = localStorage.getItem(STORAGE_KEYS.STATS)

    if (storedGoals) {
      setGoals(JSON.parse(storedGoals))
    }
    if (storedLogs) {
      setLogs(JSON.parse(storedLogs))
    }
    if (storedTransactions) {
      setTransactions(JSON.parse(storedTransactions))
    }
    if (storedStats) {
      setStats(JSON.parse(storedStats))
    }

    setIsLoaded(true)
  }, [])

  // Save goals to localStorage
  const saveGoals = (newGoals: SavingsGoal[]) => {
    setGoals(newGoals)
    localStorage.setItem(STORAGE_KEYS.GOALS, JSON.stringify(newGoals))
  }

  // Save logs to localStorage
  const saveLogs = (newLogs: SavingsLog[]) => {
    setLogs(newLogs)
    localStorage.setItem(STORAGE_KEYS.LOGS, JSON.stringify(newLogs))
  }

  // Save transactions to localStorage
  const saveTransactions = (newTransactions: Transaction[]) => {
    setTransactions(newTransactions)
    localStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(newTransactions))
  }

  // Save stats to localStorage
  const saveStats = (newStats: UserStats) => {
    setStats(newStats)
    localStorage.setItem(STORAGE_KEYS.STATS, JSON.stringify(newStats))
  }

  // Add new goal
  const addGoal = (goal: Omit<SavingsGoal, 'id' | 'createdAt'>) => {
    const newGoal: SavingsGoal = {
      ...goal,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    }
    const updatedGoals = [...goals, newGoal]
    saveGoals(updatedGoals)

    const updatedStats = { ...stats, totalGoals: stats.totalGoals + 1 }
    checkAndAwardBadges(updatedStats, updatedGoals)
  }

  // Update goal
  const updateGoal = (goalId: string, updates: Partial<SavingsGoal>) => {
    const updatedGoals = goals.map(g => (g.id === goalId ? { ...g, ...updates } : g))
    saveGoals(updatedGoals)
  }

  // Delete goal
  const deleteGoal = (goalId: string) => {
    const updatedGoals = goals.filter(g => g.id !== goalId)
    const updatedLogs = logs.filter(l => l.goalId !== goalId)
    saveGoals(updatedGoals)
    saveLogs(updatedLogs)
  }

  // Add savings log
  const addLog = (goalId: string, amount: number, notes?: string) => {
    const newLog: SavingsLog = {
      id: Date.now().toString(),
      goalId,
      amount,
      date: new Date().toISOString().split('T')[0],
      notes,
      type: 'savings',
    }

    const updatedLogs = [...logs, newLog]
    saveLogs(updatedLogs)

    // Update goal
    const goal = goals.find(g => g.id === goalId)
    if (goal) {
      const newAmount = Math.min(goal.currentAmount + amount, goal.targetAmount)
      updateGoal(goalId, { currentAmount: newAmount })
    }

    // Update stats
    const currentDate = new Date().toISOString().split('T')[0]
    const lastDate = stats.lastActivityDate
    const isSameDay = currentDate === lastDate
    const streak = isSameDay ? stats.streakDays : stats.streakDays + 1

    const totalSaved = stats.totalSaved + amount
    const points = stats.points + Math.floor(amount / 50000) * 10 // 10 points per 50k
    const level = Math.floor(points / 5000) + 1

    const updatedStats = {
      ...stats,
      totalSaved,
      points,
      level,
      streakDays: streak,
      lastActivityDate: currentDate,
    }

    checkAndAwardBadges(updatedStats, goals)
  }

  // Add transaction (income or expense)
  const addTransaction = (transaction: Omit<Transaction, 'id'>) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: Date.now().toString(),
    }

    const updatedTransactions = [...transactions, newTransaction]
    saveTransactions(updatedTransactions)

    // Update stats
    const updatedStats = { ...stats }
    if (transaction.type === 'income') {
      updatedStats.totalIncome += transaction.amount
    } else {
      updatedStats.totalExpense += transaction.amount
    }

    checkAndAwardBadges(updatedStats, goals)
  }

  // Delete transaction
  const deleteTransaction = (transactionId: string) => {
    const updatedTransactions = transactions.filter(t => t.id !== transactionId)
    saveTransactions(updatedTransactions)
  }

  // Check and award badges
  const checkAndAwardBadges = (currentStats: UserStats, currentGoals: SavingsGoal[]) => {
    const newBadges = [...currentStats.badges]
    const completedGoalsCount = currentGoals.filter(g => g.currentAmount >= g.targetAmount).length

    // Achievement definitions
    const achievements = {
      first_save: currentStats.totalSaved >= 1,
      hundred: currentStats.totalSaved >= 100000,
      million: currentStats.totalSaved >= 1000000,
      five_million: currentStats.totalSaved >= 5000000,
      ten_million: currentStats.totalSaved >= 10000000,
      fifty_million: currentStats.totalSaved >= 50000000,
      hundred_million: currentStats.totalSaved >= 100000000,
      
      three_day_streak: currentStats.streakDays >= 3,
      seven_day_streak: currentStats.streakDays >= 7,
      fourteen_day_streak: currentStats.streakDays >= 14,
      thirty_day_streak: currentStats.streakDays >= 30,
      hundred_day_streak: currentStats.streakDays >= 100,
      
      level_2: currentStats.level >= 2,
      level_5: currentStats.level >= 5,
      level_10: currentStats.level >= 10,
      level_20: currentStats.level >= 20,
      level_50: currentStats.level >= 50,
      
      goal_created: currentStats.totalGoals >= 1,
      three_goals: currentStats.totalGoals >= 3,
      five_goals: currentStats.totalGoals >= 5,
      ten_goals: currentStats.totalGoals >= 10,
      twenty_goals: currentStats.totalGoals >= 20,
      
      goal_completed: completedGoalsCount >= 1,
      three_goals_completed: completedGoalsCount >= 3,
      five_goals_completed: completedGoalsCount >= 5,
      ten_goals_completed: completedGoalsCount >= 10,
      
      first_income: currentStats.totalIncome >= 1,
      hundred_thousand_income: currentStats.totalIncome >= 100000,
      million_income: currentStats.totalIncome >= 1000000,
      
      first_expense: currentStats.totalExpense >= 1,
      hundred_thousand_expense: currentStats.totalExpense >= 100000,
      
      five_points: currentStats.points >= 5,
      fifty_points: currentStats.points >= 50,
      hundred_points: currentStats.points >= 100,
      thousand_points: currentStats.points >= 1000,
    }

    // Award badges
    Object.entries(achievements).forEach(([badgeId, earned]) => {
      if (earned && !newBadges.includes(badgeId)) {
        newBadges.push(badgeId)
      }
    })

    const updatedStats = { ...currentStats, badges: newBadges }
    saveStats(updatedStats)
  }

  // Get progress percentage for a goal
  const getProgressPercentage = (goal: SavingsGoal): number => {
    return (goal.currentAmount / goal.targetAmount) * 100
  }

  // Get statistics for a period
  const getStatsByPeriod = (days: number) => {
    const startDate = new Date()
    startDate.setDate(startDate.getDate() - days)
    const startDateStr = startDate.toISOString().split('T')[0]

    return logs.filter(log => log.date >= startDateStr)
  }

  // Get goal logs
  const getGoalLogs = (goalId: string) => {
    return logs.filter(log => log.goalId === goalId)
  }

  // Get transactions by type
  const getTransactionsByType = (type: 'income' | 'expense') => {
    return transactions.filter(t => t.type === type)
  }

  return {
    goals,
    logs,
    transactions,
    stats,
    isLoaded,
    addGoal,
    updateGoal,
    deleteGoal,
    addLog,
    addTransaction,
    deleteTransaction,
    getProgressPercentage,
    getStatsByPeriod,
    getGoalLogs,
    getTransactionsByType,
  }
}
