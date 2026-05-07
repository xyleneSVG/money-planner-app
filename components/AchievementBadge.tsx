"use client";

import { Card } from "@/components/ui/card";
import { ACHIEVEMENTS } from "@/lib/achievements";
import {
  Star,
  Zap,
  Flame,
  Crown,
  Award,
  Target,
  Wallet,
  TrendingUp,
  Rocket,
  Heart,
  Gift,
  Trophy,
  Medal,
  DollarSign,
  PiggyBank,
  Landmark,
  Sparkles,
  Shield,
  Brain,
  Lightbulb,
  Wind,
  Eye,
  Feather,
} from "lucide-react";

const ICON_MAP: Record<string, React.ReactNode> = {
  Star: <Star className="w-6 h-6" />,
  Zap: <Zap className="w-6 h-6" />,
  Flame: <Flame className="w-6 h-6" />,
  Crown: <Crown className="w-6 h-6" />,
  Award: <Award className="w-6 h-6" />,
  Target: <Target className="w-6 h-6" />,
  Wallet: <Wallet className="w-6 h-6" />,
  TrendingUp: <TrendingUp className="w-6 h-6" />,
  Rocket: <Rocket className="w-6 h-6" />,
  Heart: <Heart className="w-6 h-6" />,
  Gift: <Gift className="w-6 h-6" />,
  Trophy: <Trophy className="w-6 h-6" />,
  Medal: <Medal className="w-6 h-6" />,
  DollarSign: <DollarSign className="w-6 h-6" />,
  PiggyBank: <PiggyBank className="w-6 h-6" />,
  Landmark: <Landmark className="w-6 h-6" />,
  Sparkles: <Sparkles className="w-6 h-6" />,
  Shield: <Shield className="w-6 h-6" />,
  Brain: <Brain className="w-6 h-6" />,
  Lightbulb: <Lightbulb className="w-6 h-6" />,
  Wind: <Wind className="w-6 h-6" />,
  Eye: <Eye className="w-6 h-6" />,
  Feather: <Feather className="w-6 h-6" />,
};

interface AchievementBadgeProps {
  badgeId: string;
  unlocked?: boolean;
}

export function AchievementBadge({
  badgeId,
  unlocked = false,
}: AchievementBadgeProps) {
  const badge = ACHIEVEMENTS[badgeId];

  if (!badge) return null;

  const icon = ICON_MAP[badge.iconName] || ICON_MAP.Star;

  return (
    <Card
      className={`p-4 flex flex-col items-center justify-center text-center transition-all ${unlocked ? "bg-gradient-to-br from-primary/20 to-primary/5 border-primary/50" : "bg-muted/30 border-muted/30 opacity-50"}`}
    >
      <div
        className={`mb-2 ${unlocked ? badge.color : "text-muted-foreground"}`}
      >
        {icon}
      </div>
      <h3 className="font-semibold text-xs md:text-sm">{badge.name}</h3>
      <p className="text-xs text-muted-foreground mt-1">{badge.description}</p>
      {!unlocked && (
        <p className="text-xs text-muted-foreground mt-2">Locked</p>
      )}
    </Card>
  );
}

export function AchievementBadgeGrid({
  unlockedBadges,
}: {
  unlockedBadges: string[];
}) {
  const allBadgeIds = Object.keys(ACHIEVEMENTS);

  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
      {allBadgeIds.map((badgeId) => (
        <AchievementBadge
          key={badgeId}
          badgeId={badgeId}
          unlocked={unlockedBadges.includes(badgeId)}
        />
      ))}
    </div>
  );
}
