'use client'

import { useEffect, useState } from 'react'
import { useMoneyPlanner } from '@/hooks/useMoneyPlanner'
import { Navigation } from '@/components/Navigation'
import { AchievementBadge, AchievementBadgeGrid } from '@/components/AchievementBadge'
import { Card } from '@/components/ui/card'
import { ACHIEVEMENTS } from '@/lib/achievements'
import { Progress } from '@/components/ui/progress'
import { Trophy, Zap, Crown } from 'lucide-react'

export function AchievementsWrapper() {
  const { stats, isLoaded } = useMoneyPlanner()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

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

  const nextLevelPoints = (stats.level * 5000)
  const currentLevelProgress = ((stats.points % 5000) / 5000) * 100

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="md:pl-64 pb-24 md:pb-8">
        <div className="container max-w-7xl mx-auto p-4 md:p-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">Achievements</h1>
            <p className="text-muted-foreground">Unlock badges and reach new milestones on your savings journey.</p>
          </div>

          {/* Level Section */}
          <Card className="p-8 mb-8 bg-gradient-to-br from-blue-500/10 to-purple-500/10 border-purple-500/20">
            <div className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Current Level</p>
                  <p className="text-5xl font-bold">{stats.level}</p>
                </div>
                <div className="text-6xl">⭐</div>
              </div>
              <p className="text-muted-foreground text-sm">
                {stats.points.toLocaleString()} / {nextLevelPoints.toLocaleString()} points
              </p>
            </div>
            <div className="bg-muted rounded-full h-4 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-500"
                style={{ width: `${currentLevelProgress}%` }}
              />
            </div>
          </Card>

          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <Card className="p-6">
              <div className="flex items-start gap-3">
                <Trophy className="w-5 h-5 text-amber-500 mt-1" />
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Points</p>
                  <p className="text-2xl font-bold">{stats.points.toLocaleString()}</p>
                </div>
              </div>
            </Card>
            <Card className="p-6">
              <div className="flex items-start gap-3">
                <Zap className="w-5 h-5 text-yellow-500 mt-1" />
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Streak</p>
                  <p className="text-2xl font-bold">{stats.streakDays} days</p>
                </div>
              </div>
            </Card>
            <Card className="p-6">
              <div className="flex items-start gap-3">
                <Crown className="w-5 h-5 text-purple-500 mt-1" />
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Level</p>
                  <p className="text-2xl font-bold">{stats.level}</p>
                </div>
              </div>
            </Card>
            <Card className="p-6">
              <p className="text-xs text-muted-foreground mb-1">Badges Earned</p>
              <p className="text-2xl font-bold">{stats.badges.length}</p>
              <p className="text-xs text-muted-foreground mt-1">of {Object.keys(ACHIEVEMENTS).length}</p>
            </Card>
          </div>

          {/* Achievements Grid */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-6">All Achievements</h2>
            <AchievementBadgeGrid unlockedBadges={stats.badges} />
          </div>
        </div>
      </main>
    </div>
  )
}
