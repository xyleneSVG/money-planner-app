export interface AchievementDef {
  id: string
  name: string
  description: string
  iconName: string
  color: string
  category: 'savings' | 'streak' | 'level' | 'goals' | 'income' | 'expense' | 'points'
}

export const ACHIEVEMENTS: Record<string, AchievementDef> = {
  // Savings Achievements
  first_save: {
    id: 'first_save',
    name: 'First Step',
    description: 'Start your first savings',
    iconName: 'Rocket',
    color: 'text-blue-500',
    category: 'savings',
  },
  hundred: {
    id: 'hundred',
    name: 'One Hundred Thousand',
    description: 'Save Rp 100,000+',
    iconName: 'DollarSign',
    color: 'text-green-500',
    category: 'savings',
  },
  million: {
    id: 'million',
    name: 'One Million Rupiah',
    description: 'Save Rp 1,000,000+',
    iconName: 'Wallet',
    color: 'text-emerald-500',
    category: 'savings',
  },
  five_million: {
    id: 'five_million',
    name: 'Five Million',
    description: 'Save Rp 5,000,000+',
    iconName: 'PiggyBank',
    color: 'text-cyan-500',
    category: 'savings',
  },
  ten_million: {
    id: 'ten_million',
    name: 'Ten Million',
    description: 'Save Rp 10,000,000+',
    iconName: 'Landmark',
    color: 'text-blue-600',
    category: 'savings',
  },
  fifty_million: {
    id: 'fifty_million',
    name: 'Wealthy',
    description: 'Save Rp 50,000,000+',
    iconName: 'Crown',
    color: 'text-amber-500',
    category: 'savings',
  },
  hundred_million: {
    id: 'hundred_million',
    name: 'Money King',
    description: 'Save Rp 100,000,000+',
    iconName: 'Trophy',
    color: 'text-yellow-500',
    category: 'savings',
  },

  // Streak Achievements
  three_day_streak: {
    id: 'three_day_streak',
    name: 'Getting Consistent',
    description: 'Save for 3 consecutive days',
    iconName: 'Flame',
    color: 'text-orange-500',
    category: 'streak',
  },
  seven_day_streak: {
    id: 'seven_day_streak',
    name: 'Full Week',
    description: 'Save for 7 consecutive days',
    iconName: 'Zap',
    color: 'text-yellow-500',
    category: 'streak',
  },
  fourteen_day_streak: {
    id: 'fourteen_day_streak',
    name: 'Two Weeks Nonstop',
    description: 'Save for 14 consecutive days',
    iconName: 'Shield',
    color: 'text-purple-500',
    category: 'streak',
  },
  thirty_day_streak: {
    id: 'thirty_day_streak',
    name: 'One Month Champion',
    description: 'Save for 30 consecutive days',
    iconName: 'Medal',
    color: 'text-red-500',
    category: 'streak',
  },
  hundred_day_streak: {
    id: 'hundred_day_streak',
    name: 'Steel Discipline',
    description: 'Save for 100 consecutive days',
    iconName: 'Award',
    color: 'text-pink-500',
    category: 'streak',
  },

  // Level Achievements
  level_2: {
    id: 'level_2',
    name: 'Level Two',
    description: 'Reach level 2',
    iconName: 'Star',
    color: 'text-cyan-500',
    category: 'level',
  },
  level_5: {
    id: 'level_5',
    name: 'True Beginner',
    description: 'Reach level 5',
    iconName: 'Sparkles',
    color: 'text-indigo-500',
    category: 'level',
  },
  level_10: {
    id: 'level_10',
    name: 'Master Level',
    description: 'Reach level 10',
    iconName: 'Trophy',
    color: 'text-amber-500',
    category: 'level',
  },
  level_20: {
    id: 'level_20',
    name: 'Savings God',
    description: 'Reach level 20',
    iconName: 'Sparkles',
    color: 'text-purple-500',
    category: 'level',
  },
  level_50: {
    id: 'level_50',
    name: 'Legend',
    description: 'Reach level 50',
    iconName: 'Crown',
    color: 'text-yellow-500',
    category: 'level',
  },

  // Goals Achievements
  goal_created: {
    id: 'goal_created',
    name: 'Dreamer',
    description: 'Create your first goal',
    iconName: 'Target',
    color: 'text-blue-500',
    category: 'goals',
  },
  three_goals: {
    id: 'three_goals',
    name: 'Three Dreams',
    description: 'Create 3 goals',
    iconName: 'Heart',
    color: 'text-red-500',
    category: 'goals',
  },
  five_goals: {
    id: 'five_goals',
    name: 'Dream Planner',
    description: 'Create 5 goals',
    iconName: 'Lightbulb',
    color: 'text-yellow-500',
    category: 'goals',
  },
  ten_goals: {
    id: 'ten_goals',
    name: 'Mature Planning',
    description: 'Create 10 goals',
    iconName: 'Brain',
    color: 'text-pink-500',
    category: 'goals',
  },
  twenty_goals: {
    id: 'twenty_goals',
    name: 'Future Builder',
    description: 'Create 20 goals',
    iconName: 'Rocket',
    color: 'text-green-500',
    category: 'goals',
  },

  // Goals Completion Achievements
  goal_completed: {
    id: 'goal_completed',
    name: 'Dream Achieved',
    description: 'Complete 1 goal',
    iconName: 'Gift',
    color: 'text-green-500',
    category: 'goals',
  },
  three_goals_completed: {
    id: 'three_goals_completed',
    name: 'Triple Winner',
    description: 'Complete 3 goals',
    iconName: 'Medal',
    color: 'text-blue-500',
    category: 'goals',
  },
  five_goals_completed: {
    id: 'five_goals_completed',
    name: 'True Winner',
    description: 'Complete 5 goals',
    iconName: 'Trophy',
    color: 'text-yellow-500',
    category: 'goals',
  },
  ten_goals_completed: {
    id: 'ten_goals_completed',
    name: 'Legendary Winner',
    description: 'Complete 10 goals',
    iconName: 'Crown',
    color: 'text-purple-500',
    category: 'goals',
  },

  // Income Achievements
  first_income: {
    id: 'first_income',
    name: 'First Income',
    description: 'Record your first income',
    iconName: 'TrendingUp',
    color: 'text-green-500',
    category: 'income',
  },
  hundred_thousand_income: {
    id: 'hundred_thousand_income',
    name: 'Stable Earner',
    description: 'Record Rp 100,000+ income',
    iconName: 'Wallet',
    color: 'text-emerald-500',
    category: 'income',
  },
  million_income: {
    id: 'million_income',
    name: 'Financial Success',
    description: 'Record Rp 1,000,000+ income',
    iconName: 'Landmark',
    color: 'text-cyan-500',
    category: 'income',
  },

  // Expense Achievements
  first_expense: {
    id: 'first_expense',
    name: 'Expense Tracker',
    description: 'Record your first expense',
    iconName: 'Wind',
    color: 'text-orange-500',
    category: 'expense',
  },
  hundred_thousand_expense: {
    id: 'hundred_thousand_expense',
    name: 'Expense Controller',
    description: 'Record Rp 100,000+ expenses',
    iconName: 'Eye',
    color: 'text-red-500',
    category: 'expense',
  },

  // Points Achievements
  five_points: {
    id: 'five_points',
    name: 'Starter Points',
    description: 'Collect 5 points',
    iconName: 'Star',
    color: 'text-yellow-500',
    category: 'points',
  },
  fifty_points: {
    id: 'fifty_points',
    name: 'Points Collector',
    description: 'Collect 50 points',
    iconName: 'Feather',
    color: 'text-blue-500',
    category: 'points',
  },
  hundred_points: {
    id: 'hundred_points',
    name: 'Hundred Points',
    description: 'Collect 100 points',
    iconName: 'Sparkles',
    color: 'text-purple-500',
    category: 'points',
  },
  thousand_points: {
    id: 'thousand_points',
    name: 'Point Master',
    description: 'Collect 1000 points',
    iconName: 'Zap',
    color: 'text-green-500',
    category: 'points',
  },
}

export function getAchievementsByCategory(category: AchievementDef['category']) {
  return Object.values(ACHIEVEMENTS).filter(a => a.category === category)
}

export function getAllAchievements() {
  return Object.values(ACHIEVEMENTS)
}