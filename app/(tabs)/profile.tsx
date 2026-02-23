import React from "react";
import { View, Text, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { Image } from "expo-image";
import { useDemo } from "../../src/providers/demo-context";
import { StatCard } from "../../src/components/ui/StatCard";
import { Colors } from "../../src/constants/colors";
import { getHandicapLabel } from "../../src/shared/lib/utils";

export default function ProfileScreen() {
  const { currentUser, userSessions, userShots, clubStats, strokesGained } = useDemo();

  const driverShots = userShots.filter((s) => s.club === "Driver");
  const avgDriveCarry = driverShots.length
    ? Math.round(driverShots.reduce((a, s) => a + s.carry, 0) / driverShots.length)
    : 0;
  const bestDrive = driverShots.length
    ? Math.round(Math.max(...driverShots.map((s) => s.totalDistance)))
    : 0;
  const avgSmash = driverShots.length
    ? (driverShots.reduce((a, s) => a + s.smashFactor, 0) / driverShots.length).toFixed(2)
    : "0";

  return (
    <SafeAreaView className="flex-1 bg-background" edges={["left", "right"]}>
      <ScrollView className="flex-1" contentContainerClassName="pb-8" showsVerticalScrollIndicator={false}>
        {/* Banner + Avatar */}
        <LinearGradient colors={[Colors.accent, Colors.orange]} className="h-32" />
        <View className="px-5 -mt-10">
          <View className="flex-row items-end gap-4">
            <View className="relative">
              <Image
                source={{ uri: currentUser.avatar }}
                className="w-20 h-20 rounded-2xl bg-white border-4 border-white"
                style={{ shadowColor: "#000", shadowOpacity: 0.1, shadowRadius: 8 } as any}
              />
              <View className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-accent items-center justify-center">
                <Text className="text-[10px] font-bold text-white">{Math.round(currentUser.handicap)}</Text>
              </View>
            </View>
            <View className="pb-1">
              <Text className="text-xl font-black text-foreground">{currentUser.name}</Text>
              <View className="flex-row items-center gap-1 mt-0.5">
                <Ionicons name="location-outline" size={12} color={Colors.muted} />
                <Text className="text-xs text-muted">{currentUser.homeFacility}</Text>
              </View>
            </View>
          </View>
        </View>

        <View className="px-5 mt-5">
          {/* Stats Row */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-5 -mx-1">
            <View className="flex-row gap-3 px-1">
              <StatCard icon="golf-outline" iconColor={Colors.accent} value={currentUser.handicap.toString()} label="Handicap" sub={getHandicapLabel(currentUser.handicap)} />
              <StatCard icon="flash-outline" iconColor="#3B82F6" value={`${currentUser.swingSpeed}`} label="Driver Speed" sub="mph average" />
              <StatCard icon="bar-chart-outline" iconColor={Colors.success} value={userSessions.length.toString()} label="Sessions" sub={`${userShots.length.toLocaleString()} shots`} />
              <StatCard icon="trending-up-outline" iconColor="#8B5CF6" value={currentUser.targetHandicap.toString()} label="Target" sub={currentUser.primaryGoal} />
            </View>
          </ScrollView>

          {/* Physical + Driver */}
          <View className="flex-row gap-3 mb-4">
            <View className="flex-1 bg-surface rounded-2xl border border-border p-4">
              <Text className="text-xs font-bold text-foreground mb-3">Physical</Text>
              <View className="gap-2">
                {[
                  { l: "Age", v: `${currentUser.age} yrs` },
                  { l: "Height", v: `${Math.floor(currentUser.height / 12)}'${currentUser.height % 12}"` },
                  { l: "Weight", v: `${currentUser.weight} lbs` },
                ].map((r) => (
                  <View key={r.l} className="flex-row justify-between">
                    <Text className="text-[10px] text-muted">{r.l}</Text>
                    <Text className="text-xs font-bold">{r.v}</Text>
                  </View>
                ))}
              </View>
            </View>
            <View className="flex-1 bg-surface rounded-2xl border border-border p-4">
              <Text className="text-xs font-bold text-foreground mb-3">Driver</Text>
              <View className="gap-2">
                {[
                  { l: "Avg Carry", v: `${avgDriveCarry} yds` },
                  { l: "Best", v: `${bestDrive} yds` },
                  { l: "Smash", v: avgSmash },
                ].map((r) => (
                  <View key={r.l} className="flex-row justify-between">
                    <Text className="text-[10px] text-muted">{r.l}</Text>
                    <Text className="text-xs font-bold">{r.v}</Text>
                  </View>
                ))}
              </View>
            </View>
          </View>

          {/* Strengths & Weaknesses */}
          <View className="flex-row gap-3 mb-4">
            <View className="flex-1 bg-surface rounded-2xl border border-border p-4">
              <Text className="text-xs font-bold mb-3">Strengths</Text>
              <View className="gap-1.5">
                {currentUser.strengths.map((s) => (
                  <View key={s} className="bg-emerald-50 rounded-lg px-3 py-2 flex-row items-center gap-2">
                    <View className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    <Text className="text-[10px] font-medium text-emerald-700">{s}</Text>
                  </View>
                ))}
              </View>
            </View>
            <View className="flex-1 bg-surface rounded-2xl border border-border p-4">
              <Text className="text-xs font-bold mb-3">Weaknesses</Text>
              <View className="gap-1.5">
                {currentUser.weaknesses.map((w) => (
                  <View key={w} className="bg-red-50 rounded-lg px-3 py-2 flex-row items-center gap-2">
                    <View className="w-1.5 h-1.5 rounded-full bg-red-400" />
                    <Text className="text-[10px] font-medium text-red-700">{w}</Text>
                  </View>
                ))}
              </View>
            </View>
          </View>

          {/* Strokes Gained */}
          <View className="bg-surface rounded-2xl border border-border p-4 mb-4">
            <Text className="text-xs font-bold mb-3">Strokes Gained</Text>
            <View className="flex-row flex-wrap gap-2">
              {[
                { l: "Off Tee", v: strokesGained.offTheTee },
                { l: "Approach", v: strokesGained.approach },
                { l: "Short Game", v: strokesGained.aroundTheGreen },
                { l: "Putting", v: strokesGained.putting },
                { l: "Total", v: strokesGained.total },
              ].map((sg) => (
                <View key={sg.l} className={`rounded-xl p-3 items-center ${sg.l === "Total" ? "bg-accent/10 border border-accent/10" : "bg-slate-50"}`} style={{ width: "30%" }}>
                  <Text className="text-[9px] text-muted">{sg.l}</Text>
                  <Text className="text-lg font-black mt-0.5" style={{ color: sg.v >= 0 ? Colors.success : Colors.danger }}>
                    {sg.v > 0 ? "+" : ""}{sg.v}
                  </Text>
                </View>
              ))}
            </View>
          </View>

          {/* Club Stats */}
          <View className="bg-surface rounded-2xl border border-border overflow-hidden">
            <View className="p-4 border-b border-border">
              <Text className="text-xs font-bold">All Club Stats</Text>
            </View>
            {clubStats.map((stat, i) => (
              <View key={stat.club} className={`px-4 py-3 flex-row items-center ${i < clubStats.length - 1 ? "border-b border-border/30" : ""}`}>
                <Text className="text-xs font-semibold w-14">{stat.club}</Text>
                <View className="flex-1 flex-row">
                  <View className="flex-1 items-center">
                    <Text className="text-[9px] text-muted">Carry</Text>
                    <Text className="text-xs font-bold text-accent">{Math.round(stat.avgCarry)}</Text>
                  </View>
                  <View className="flex-1 items-center">
                    <Text className="text-[9px] text-muted">Ball Spd</Text>
                    <Text className="text-xs font-bold">{stat.avgBallSpeed}</Text>
                  </View>
                  <View className="flex-1 items-center">
                    <Text className="text-[9px] text-muted">Spin</Text>
                    <Text className="text-xs font-bold">{stat.avgSpinRate}</Text>
                  </View>
                  <View className="flex-1 items-center">
                    <Text className="text-[9px] text-muted">Shots</Text>
                    <Text className="text-xs font-bold text-muted">{stat.shotCount}</Text>
                  </View>
                </View>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
