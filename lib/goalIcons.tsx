import {
  Home, Car, Plane, BookOpen, Laptop, Watch, ShoppingBag, Gamepad2,
  Music, Smartphone, GraduationCap, Camera, Monitor, Headphones,
  Sofa, Bike, Briefcase, Zap, Coffee, Heart, Dumbbell, Globe, Gift,
  Lightbulb, Palette, PenTool, Flower, Mountain, Waves, Cloud, Sun,
  Moon, Star, Sparkles, Trophy, Medal, Crown, Key, Lock,
  TrendingUp, BarChart3, PieChart, Eye, Utensils, Wine, Trees,
  Sunset, Sunrise, Wind, Droplet, Leaf, Landmark,
} from 'lucide-react'

export interface GoalIcon {
  id: string
  name: string
  icon: React.ReactNode
  color: string
  bgColor: string
}

export const GOAL_ICONS: GoalIcon[] = [
  // Housing & Living
  { id: 'home', name: 'Rumah', icon: <Home className="w-5 h-5" />, color: '#ef4444', bgColor: 'bg-red-50 dark:bg-red-950' },
  { id: 'sofa', name: 'Furnitur', icon: <Sofa className="w-5 h-5" />, color: '#f97316', bgColor: 'bg-orange-50 dark:bg-orange-950' },
  { id: 'zap', name: 'Elektronik', icon: <Zap className="w-5 h-5" />, color: '#eab308', bgColor: 'bg-yellow-50 dark:bg-yellow-950' },
  { id: 'lightbulb', name: 'Pencahayaan', icon: <Lightbulb className="w-5 h-5" />, color: '#facc15', bgColor: 'bg-yellow-100 dark:bg-yellow-900' },

  // Transportation
  { id: 'car', name: 'Mobil', icon: <Car className="w-5 h-5" />, color: '#ef4444', bgColor: 'bg-red-50 dark:bg-red-950' },
  { id: 'plane', name: 'Pesawat', icon: <Plane className="w-5 h-5" />, color: '#3b82f6', bgColor: 'bg-blue-50 dark:bg-blue-950' },
  { id: 'bike', name: 'Motor', icon: <Bike className="w-5 h-5" />, color: '#8b5cf6', bgColor: 'bg-purple-50 dark:bg-purple-950' },

  // Education & Learning
  { id: 'book', name: 'Buku', icon: <BookOpen className="w-5 h-5" />, color: '#10b981', bgColor: 'bg-green-50 dark:bg-green-950' },
  { id: 'education', name: 'Pendidikan', icon: <GraduationCap className="w-5 h-5" />, color: '#3b82f6', bgColor: 'bg-blue-50 dark:bg-blue-950' },
  { id: 'palette', name: 'Seni', icon: <Palette className="w-5 h-5" />, color: '#ec4899', bgColor: 'bg-pink-50 dark:bg-pink-950' },

  // Technology
  { id: 'laptop', name: 'Laptop', icon: <Laptop className="w-5 h-5" />, color: '#6366f1', bgColor: 'bg-indigo-50 dark:bg-indigo-950' },
  { id: 'smartphone', name: 'Telepon', icon: <Smartphone className="w-5 h-5" />, color: '#06b6d4', bgColor: 'bg-cyan-50 dark:bg-cyan-950' },
  { id: 'monitor', name: 'Monitor', icon: <Monitor className="w-5 h-5" />, color: '#14b8a6', bgColor: 'bg-teal-50 dark:bg-teal-950' },
  { id: 'headphones', name: 'Headphone', icon: <Headphones className="w-5 h-5" />, color: '#8b5cf6', bgColor: 'bg-purple-50 dark:bg-purple-950' },

  // Fashion & Accessories
  { id: 'watch', name: 'Jam Tangan', icon: <Watch className="w-5 h-5" />, color: '#f59e0b', bgColor: 'bg-amber-50 dark:bg-amber-950' },
  { id: 'shopping', name: 'Belanja', icon: <ShoppingBag className="w-5 h-5" />, color: '#ec4899', bgColor: 'bg-pink-50 dark:bg-pink-950' },

  // Entertainment & Hobbies
  { id: 'game', name: 'Game', icon: <Gamepad2 className="w-5 h-5" />, color: '#8b5cf6', bgColor: 'bg-purple-50 dark:bg-purple-950' },
  { id: 'music', name: 'Musik', icon: <Music className="w-5 h-5" />, color: '#ec4899', bgColor: 'bg-pink-50 dark:bg-pink-950' },
  { id: 'camera', name: 'Fotografi', icon: <Camera className="w-5 h-5" />, color: '#f97316', bgColor: 'bg-orange-50 dark:bg-orange-950' },
  { id: 'pentool', name: 'Hobi Kreatif', icon: <PenTool className="w-5 h-5" />, color: '#06b6d4', bgColor: 'bg-cyan-50 dark:bg-cyan-950' },

  // Food & Lifestyle
  { id: 'coffee', name: 'Kopi', icon: <Coffee className="w-5 h-5" />, color: '#92400e', bgColor: 'bg-amber-950 dark:bg-amber-900' },
  { id: 'utensils', name: 'Makan', icon: <Utensils className="w-5 h-5" />, color: '#ea580c', bgColor: 'bg-orange-50 dark:bg-orange-950' },
  { id: 'wine', name: 'Minuman', icon: <Wine className="w-5 h-5" />, color: '#7c2d12', bgColor: 'bg-red-950 dark:bg-red-900' },

  // Health & Fitness
  { id: 'heart', name: 'Kesehatan', icon: <Heart className="w-5 h-5" />, color: '#ef4444', bgColor: 'bg-red-50 dark:bg-red-950' },
  { id: 'dumbbell', name: 'Gym', icon: <Dumbbell className="w-5 h-5" />, color: '#ef4444', bgColor: 'bg-red-50 dark:bg-red-950' },

  // Travel & Adventure
  { id: 'globe', name: 'Dunia', icon: <Globe className="w-5 h-5" />, color: '#3b82f6', bgColor: 'bg-blue-50 dark:bg-blue-950' },
  { id: 'palmtree', name: 'Liburan', icon: <Trees className="w-5 h-5" />, color: '#10b981', bgColor: 'bg-green-50 dark:bg-green-950' },
  { id: 'mountain', name: 'Petualangan', icon: <Mountain className="w-5 h-5" />, color: '#a16207', bgColor: 'bg-amber-50 dark:bg-amber-950' },
  { id: 'sunset', name: 'Perjalanan', icon: <Sunset className="w-5 h-5" />, color: '#f59e0b', bgColor: 'bg-amber-50 dark:bg-amber-950' },

  // Nature & Environment
  { id: 'flower', name: 'Bunga', icon: <Flower className="w-5 h-5" />, color: '#ec4899', bgColor: 'bg-pink-50 dark:bg-pink-950' },
  { id: 'leaf', name: 'Tanaman', icon: <Leaf className="w-5 h-5" />, color: '#10b981', bgColor: 'bg-green-50 dark:bg-green-950' },
  { id: 'water', name: 'Air', icon: <Droplet className="w-5 h-5" />, color: '#0ea5e9', bgColor: 'bg-sky-50 dark:bg-sky-950' },
  { id: 'wave', name: 'Pantai', icon: <Waves className="w-5 h-5" />, color: '#06b6d4', bgColor: 'bg-cyan-50 dark:bg-cyan-950' },

  // Achievement & Goals
  { id: 'trophy', name: 'Trofi', icon: <Trophy className="w-5 h-5" />, color: '#f59e0b', bgColor: 'bg-amber-50 dark:bg-amber-950' },
  { id: 'medal', name: 'Medali', icon: <Medal className="w-5 h-5" />, color: '#fbbf24', bgColor: 'bg-amber-100 dark:bg-amber-900' },
  { id: 'crown', name: 'Mahkota', icon: <Crown className="w-5 h-5" />, color: '#fcd34d', bgColor: 'bg-yellow-100 dark:bg-yellow-900' },
  { id: 'star', name: 'Bintang', icon: <Star className="w-5 h-5" />, color: '#fbbf24', bgColor: 'bg-amber-100 dark:bg-amber-900' },
  { id: 'sparkles', name: 'Kemenangan', icon: <Sparkles className="w-5 h-5" />, color: '#a78bfa', bgColor: 'bg-purple-100 dark:bg-purple-900' },

  // Finance & Growth
  { id: 'trending', name: 'Pertumbuhan', icon: <TrendingUp className="w-5 h-5" />, color: '#10b981', bgColor: 'bg-green-50 dark:bg-green-950' },
  { id: 'chart', name: 'Investasi', icon: <BarChart3 className="w-5 h-5" />, color: '#3b82f6', bgColor: 'bg-blue-50 dark:bg-blue-950' },
  { id: 'pie', name: 'Keuangan', icon: <PieChart className="w-5 h-5" />, color: '#8b5cf6', bgColor: 'bg-purple-50 dark:bg-purple-950' },
  { id: 'landmark', name: 'Bank', icon: <Landmark className="w-5 h-5" />, color: '#6366f1', bgColor: 'bg-indigo-50 dark:bg-indigo-950' },
  { id: 'key', name: 'Kunci Kesuksesan', icon: <Key className="w-5 h-5" />, color: '#f59e0b', bgColor: 'bg-amber-50 dark:bg-amber-950' },

  // Miscellaneous
  { id: 'gift', name: 'Hadiah', icon: <Gift className="w-5 h-5" />, color: '#ec4899', bgColor: 'bg-pink-50 dark:bg-pink-950' },
  { id: 'sunrise', name: 'Pagi', icon: <Sunrise className="w-5 h-5" />, color: '#f59e0b', bgColor: 'bg-amber-50 dark:bg-amber-950' },
  { id: 'moon', name: 'Malam', icon: <Moon className="w-5 h-5" />, color: '#3b82f6', bgColor: 'bg-blue-50 dark:bg-blue-950' },
  { id: 'wind', name: 'Angin', icon: <Wind className="w-5 h-5" />, color: '#0ea5e9', bgColor: 'bg-sky-50 dark:bg-sky-950' },
]

export function getGoalIcon(iconId: string): GoalIcon {
  return GOAL_ICONS.find(i => i.id === iconId) || GOAL_ICONS[0]
}
