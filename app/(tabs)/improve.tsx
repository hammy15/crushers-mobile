import React from "react";
import { View, Text, ScrollView, RefreshControl } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useDemo } from "../../src/providers/demo-context";
import { StatCard } from "../../src/components/ui/StatCard";
import { Colors } from "../../src/constants/colors";
import { Image } from "expo-image";

export default function ImproveScreen() {
  const { currentUser, plan, strokesGained, peerMatches } = useDemo();
  const [refreshing, setRefreshing] = React.useState(false);

  const improvementPeers = peerMatches.filter((m) => m.improvementDelta > 2).slice(0, 3);

  // Radar data for simple visual
  const radarItems = [
    { label: "Driving", score: Math.max(20, 80 + strokesGained.offTheTee * 20) },
    { label: "Approach", score: Math.max(20, 75 + strokesGained.approach * 15) },
    { label: "Short Game", score: Math.max(20, 70 + strokesGained.aroundTheGreen * 18) },
    { label: "Putting", score: Math.max(20, 78 + strokesGained.putting * 20) },
    { label: "Consistency", score: Math.max(20, 60 + (20 - currentUser.handicap) * 2) },
    { label: "Distance", score: Math.min(95, (currentUser.swingSpeed / 120) * 100) },
  ];

  return (
    <SafeAreaView className="flex-1 bg-background">
      <ScrollView
        className="flex-1"
        contentContainerClassName="px-5 pb-8"
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); setTimeout(() => setRefreshing(false), 1000); }} tintColor={Colors.accent} />}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View className="mt-4 mb-5">
          <Text className="text-2xl font-black text-accent">{plan.title}</Text>
          <Text className="text-muted text-sm mt-0.5">{plan.description}</Text>
        </View>

        {/* Overview Cards */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-5 -mx-1">
          <View className="flex-row gap-3 px-1">
            <StatCard icon="golf-outline" iconColor={Colors.accent} value={currentUser.targetHandicap.toString()} label="Target" sub={`from ${currentUser.handicap}`} />
            <StatCard icon="trending-up-outline" iconColor={Colors.success} value={`-${plan.estimatedImprovement}`} label="Est. Improvement" sub="strokes to gain" />
            <StatCard icon="time-outline" iconColor="#3B82F6" value={plan.timeframe} label="Timeframe" sub="based on peer data" />
            <StatCard icon="people-outline" iconColor="#8B5CF6" value={plan.basedOnPeers.toString()} label="Peer Sources" sub="golfers who did this" />
          </View>
        </ScrollView>

        {/* Game Profile (simple bar chart instead of radar) */}
        <View className="bg-surface rounded-2xl border border-border p-5 mb-4">
          <Text className="text-sm font-bold mb-1">Your Game Profile</Text>
          <Text className="text-[10px] text-muted mb-4">You vs. peer average</Text>
          <View className="gap-3">
            {radarItems.map((item) => (
              <View key={item.label} className="flex-row items-center">
                <Text className="text-xs font-medium text-muted w-20">{item.label}</Text>
                <View className="flex-1 h-5 bg-slate-50 rounded-full overflow-hidden relative">
                  {/* Peer average line */}
                  <View className="absolute h-full w-px bg-slate-300" style={{ left: "60%" }} />
                  {/* Your score */}
                  <View
                    className="h-full rounded-full"
                    style={{
                      width: `${Math.min(item.score, 100)}%`,
                      backgroundColor: item.score > 60 ? Colors.accent : Colors.warning,
                    }}
                  />
                </View>
                <Text className="text-[10px] font-bold w-8 text-right">{Math.round(item.score)}</Text>
              </View>
            ))}
          </View>
          <View className="flex-row items-center justify-center gap-4 mt-3">
            <View className="flex-row items-center gap-1.5">
              <View className="w-3 h-3 rounded-full bg-accent" />
              <Text className="text-[10px] text-muted">You</Text>
            </View>
            <View className="flex-row items-center gap-1.5">
              <View className="w-3 h-0.5 bg-slate-300" />
              <Text className="text-[10px] text-muted">Peer Avg</Text>
            </View>
          </View>
        </View>

        {/* Peer Success Stories */}
        {improvementPeers.length > 0 && (
          <View className="mb-4">
            <Text className="text-sm font-bold mb-3">Golfers Who Made This Jump</Text>
            <View className="gap-3">
              {improvementPeers.map((peer) => (
                <View key={peer.user.id} className="bg-emerald-50/50 rounded-2xl border border-emerald-100 p-4">
                  <View className="flex-row items-center gap-3 mb-2">
                    <Image source={{ uri: peer.user.avatar }} className="w-10 h-10 rounded-xl bg-slate-100" />
                    <View className="flex-1">
                      <Text className="text-sm font-semibold">{peer.user.name}</Text>
                      <Text className="text-[10px] text-muted">{peer.user.handicap} hcp · {peer.user.swingSpeed} mph</Text>
                    </View>
                    <View className="items-end">
                      <Text className="text-sm font-bold text-emerald-600">-{peer.improvementDelta}</Text>
                      <Text className="text-[9px] text-muted">strokes ahead</Text>
                    </View>
                  </View>
                  <Text className="text-xs text-muted leading-5">{peer.theirJourney}</Text>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* Focus Areas */}
        <View className="mb-4">
          <View className="flex-row items-center gap-2 mb-3">
            <Ionicons name="flame-outline" size={18} color={Colors.accent} />
            <Text className="text-sm font-bold">Focus Areas</Text>
          </View>

          <View className="gap-3">
            {plan.focusAreas.map((area) => {
              const progress = Math.round(((area.currentStat - 20) / (area.targetStat - 20)) * 100);
              return (
                <View key={area.name} className="bg-surface rounded-2xl border border-border p-4">
                  <View className="flex-row items-center justify-between mb-1">
                    <View className="flex-row items-center gap-2">
                      <Text className="text-sm font-bold">{area.name}</Text>
                      <View className={`px-2 py-0.5 rounded-full ${
                        area.priority === "high" ? "bg-red-50" : area.priority === "medium" ? "bg-amber-50" : "bg-blue-50"
                      }`}>
                        <Text className={`text-[9px] font-bold uppercase ${
                          area.priority === "high" ? "text-red-600" : area.priority === "medium" ? "text-amber-600" : "text-blue-600"
                        }`}>
                          {area.priority}
                        </Text>
                      </View>
                    </View>
                  </View>

                  <View className="flex-row items-center gap-1 mb-3">
                    <Text className="text-xs font-bold text-accent">{area.currentStat}{area.unit}</Text>
                    <Ionicons name="arrow-forward" size={10} color={Colors.muted} />
                    <Text className="text-xs font-bold text-success">{area.targetStat}{area.unit}</Text>
                    <Text className="text-[10px] text-muted ml-1">· Peer avg: {area.peerAverage}{area.unit}</Text>
                  </View>

                  {/* Progress bar */}
                  <View className="h-2 bg-slate-100 rounded-full overflow-hidden mb-4">
                    <View
                      className="h-full bg-accent rounded-full"
                      style={{ width: `${Math.min(progress, 100)}%` }}
                    />
                  </View>

                  {/* Drills */}
                  <View className="gap-2">
                    {area.drills.map((drill) => (
                      <View key={drill.name} className="bg-slate-50 rounded-xl p-3 flex-row gap-3">
                        <View className="w-5 h-5 rounded-full border border-slate-200 items-center justify-center mt-0.5">
                          <View className="w-2 h-2 rounded-full" />
                        </View>
                        <View className="flex-1">
                          <Text className="text-xs font-semibold">{drill.name}</Text>
                          <Text className="text-[10px] text-muted mt-0.5">{drill.description}</Text>
                          <View className="flex-row items-center gap-3 mt-1.5">
                            <View className="flex-row items-center gap-1">
                              <Ionicons name="time-outline" size={10} color={Colors.muted} />
                              <Text className="text-[9px] text-muted">{drill.duration}</Text>
                            </View>
                            <Text className="text-[9px] text-muted">{drill.frequency}</Text>
                          </View>
                        </View>
                      </View>
                    ))}
                  </View>
                </View>
              );
            })}
          </View>
        </View>

        {/* Key Insight */}
        <View className="bg-foreground rounded-2xl p-5">
          <View className="flex-row items-start gap-3">
            <View className="w-9 h-9 rounded-xl bg-accent/20 items-center justify-center">
              <Ionicons name="bulb-outline" size={18} color={Colors.accentLight} />
            </View>
            <View className="flex-1">
              <Text className="text-white font-bold mb-1">Key Insight</Text>
              <Text className="text-slate-300 text-xs leading-5">
                Based on {plan.basedOnPeers} golfers with similar profiles, the fastest path
                from a {currentUser.handicap} to a {currentUser.targetHandicap} handicap is to focus
                on {currentUser.weaknesses[0]?.toLowerCase()} first.
                {improvementPeers.length > 0
                  ? ` ${improvementPeers[0].user.name.split(" ")[0]} dropped ${improvementPeers[0].improvementDelta} strokes by tackling this exact weakness over ${plan.timeframe}.`
                  : " Golfers who fixed this first saw the fastest overall improvement."}
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
