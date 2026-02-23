import React, { useState } from "react";
import { View, Text, ScrollView, TouchableOpacity, RefreshControl, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useDemo } from "../../src/providers/demo-context";
import { ChipFilter } from "../../src/components/ui/ChipFilter";
import { Badge } from "../../src/components/ui/Badge";
import { Colors } from "../../src/constants/colors";
import { getHandicapLabel } from "../../src/shared/lib/utils";

export default function MatchingScreen() {
  const { currentUser, peerMatches } = useDemo();
  const [sortBy, setSortBy] = useState("Best Match");
  const [expandedMatch, setExpandedMatch] = useState<string | null>(null);

  const sorted = [...peerMatches].sort((a, b) => {
    if (sortBy === "Handicap") return a.user.handicap - b.user.handicap;
    if (sortBy === "Swing Speed") return b.user.swingSpeed - a.user.swingSpeed;
    return b.matchScore - a.matchScore;
  });

  return (
    <SafeAreaView className="flex-1 bg-background">
      <ScrollView className="flex-1" contentContainerClassName="px-5 pb-8" showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="mt-4 mb-4">
          <Text className="text-3xl font-black text-foreground">Peer Matching</Text>
          <Text className="text-muted text-sm mt-0.5">Golfers matched to your profile</Text>
        </View>

        {/* Your Profile Summary */}
        <View className="bg-surface rounded-2xl border border-border p-4 mb-4">
          <Text className="text-[10px] font-bold text-accent uppercase tracking-wider mb-3">Your Profile</Text>
          <View className="flex-row flex-wrap gap-x-6 gap-y-2">
            <View>
              <Text className="text-[10px] text-muted">Handicap</Text>
              <Text className="text-sm font-bold">{currentUser.handicap}</Text>
            </View>
            <View>
              <Text className="text-[10px] text-muted">Swing Speed</Text>
              <Text className="text-sm font-bold">{currentUser.swingSpeed} mph</Text>
            </View>
            <View>
              <Text className="text-[10px] text-muted">Age</Text>
              <Text className="text-sm font-bold">{currentUser.age}</Text>
            </View>
            <View>
              <Text className="text-[10px] text-muted">Type</Text>
              <Text className="text-sm font-bold capitalize">{currentUser.playerType}</Text>
            </View>
          </View>
          <View className="flex-row flex-wrap gap-1.5 mt-3 pt-3 border-t border-border">
            {currentUser.weaknesses.map((w) => (
              <View key={w} className="bg-red-50 px-2.5 py-1 rounded-full">
                <Text className="text-[10px] font-medium text-red-700">{w}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Sort */}
        <ChipFilter options={["Best Match", "Handicap", "Swing Speed"]} selected={sortBy} onSelect={setSortBy} />

        {/* Match Cards */}
        <View className="gap-3">
          {sorted.map((match) => {
            const isExpanded = expandedMatch === match.user.id;
            const scoreColor = match.matchScore >= 80 ? Colors.success : match.matchScore >= 60 ? Colors.warning : Colors.muted;

            return (
              <TouchableOpacity
                key={match.user.id}
                className="bg-surface rounded-2xl border border-border overflow-hidden"
                onPress={() => setExpandedMatch(isExpanded ? null : match.user.id)}
                activeOpacity={0.8}
              >
                <View className="p-4 flex-row items-center">
                  {/* Avatar + Score */}
                  <View className="relative mr-3">
                    <Image source={{ uri: match.user.avatar }} className="w-12 h-12 rounded-xl bg-slate-100" />
                    <View className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full items-center justify-center" style={{ backgroundColor: scoreColor }}>
                      <Text className="text-[8px] font-bold text-white">{match.matchScore}</Text>
                    </View>
                  </View>

                  {/* Info */}
                  <View className="flex-1">
                    <View className="flex-row items-center gap-2">
                      <Text className="font-bold text-foreground">{match.user.name}</Text>
                      <Badge value={match.user.playerType} variant="accent" />
                    </View>
                    <View className="flex-row items-center gap-3 mt-0.5">
                      <Text className="text-[10px] text-muted">{match.user.handicap} hcp</Text>
                      <Text className="text-[10px] text-muted">{match.user.swingSpeed} mph</Text>
                      <Text className="text-[10px] text-muted">{match.user.age} yrs</Text>
                    </View>
                  </View>

                  <Ionicons name={isExpanded ? "chevron-up" : "chevron-forward"} size={16} color={Colors.muted} />
                </View>

                {/* Match Reasons */}
                <ScrollView horizontal showsHorizontalScrollIndicator={false} className="px-4 pb-3">
                  <View className="flex-row gap-1.5">
                    {match.matchReasons.slice(0, 3).map((reason) => (
                      <View key={reason} className="bg-emerald-50 px-2.5 py-1 rounded-full">
                        <Text className="text-[10px] text-emerald-700">{reason}</Text>
                      </View>
                    ))}
                  </View>
                </ScrollView>

                {/* Expanded Details */}
                {isExpanded && (
                  <View className="px-4 pb-4 border-t border-border pt-3">
                    {/* Shared Weaknesses */}
                    {match.sharedWeaknesses.length > 0 && (
                      <View className="mb-3">
                        <Text className="text-[10px] font-bold text-muted uppercase tracking-wider mb-2">Shared Weaknesses</Text>
                        <View className="flex-row flex-wrap gap-1.5">
                          {match.sharedWeaknesses.map((w) => (
                            <View key={w} className="bg-amber-50 px-2.5 py-1 rounded-full">
                              <Text className="text-[10px] text-amber-700">{w}</Text>
                            </View>
                          ))}
                        </View>
                      </View>
                    )}

                    {/* Journey */}
                    <View className="bg-accent/5 rounded-xl p-3 mb-3">
                      <Ionicons name="trending-up-outline" size={16} color={Colors.accent} />
                      <Text className="text-xs text-muted mt-1.5 leading-5">{match.theirJourney}</Text>
                    </View>

                    {/* Head to Head */}
                    <View className="flex-row gap-2">
                      {[
                        { label: "Handicap", you: currentUser.handicap, them: match.user.handicap },
                        { label: "Speed", you: currentUser.swingSpeed, them: match.user.swingSpeed },
                        { label: "Sessions", you: currentUser.totalSessions, them: match.user.totalSessions },
                      ].map((comp) => (
                        <View key={comp.label} className="flex-1 bg-slate-50 rounded-xl p-2.5 items-center">
                          <Text className="text-[9px] text-muted mb-1.5">{comp.label}</Text>
                          <View className="flex-row items-center gap-2">
                            <Text className="text-xs font-bold text-accent">{comp.you}</Text>
                            <Ionicons name="swap-horizontal" size={10} color={Colors.muted} />
                            <Text className="text-xs font-bold">{comp.them}</Text>
                          </View>
                        </View>
                      ))}
                    </View>
                  </View>
                )}
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
