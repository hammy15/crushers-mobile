import React, { useState } from "react";
import { View, Text, ScrollView, TouchableOpacity, RefreshControl } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useDemo } from "../../src/providers/demo-context";
import { ChipFilter } from "../../src/components/ui/ChipFilter";
import { SectionHeader } from "../../src/components/ui/SectionHeader";
import { Colors } from "../../src/constants/colors";

export default function SessionsScreen() {
  const { userSessions, userShots, clubStats } = useDemo();
  const [selectedClub, setSelectedClub] = useState("All");
  const [expandedSession, setExpandedSession] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const clubs = ["All", ...clubStats.map((c) => c.club)];
  const filteredStats = selectedClub === "All" ? clubStats : clubStats.filter((c) => c.club === selectedClub);

  return (
    <SafeAreaView className="flex-1 bg-background">
      <ScrollView
        className="flex-1"
        contentContainerClassName="px-5 pb-8"
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); setTimeout(() => setRefreshing(false), 1000); }} tintColor={Colors.accent} />}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View className="flex-row items-center justify-between mt-4 mb-4">
          <View>
            <Text className="text-3xl font-black text-foreground">Sessions</Text>
            <Text className="text-muted text-sm mt-0.5">{userSessions.length} sessions · {userShots.length.toLocaleString()} shots</Text>
          </View>
          <TouchableOpacity className="bg-accent rounded-full px-4 py-2 flex-row items-center gap-1.5">
            <Ionicons name="cloud-upload-outline" size={16} color="white" />
            <Text className="text-white text-sm font-semibold">Upload</Text>
          </TouchableOpacity>
        </View>

        {/* Club Filter */}
        <ChipFilter options={clubs} selected={selectedClub} onSelect={setSelectedClub} />

        {/* Club Stats Grid */}
        <View className="flex-row flex-wrap gap-3 mb-6">
          {filteredStats.slice(0, 6).map((stat) => (
            <View key={stat.club} className="bg-surface rounded-2xl border border-border p-4" style={{ width: "47%" }}>
              <Text className="text-xs font-semibold text-muted mb-1">{stat.club}</Text>
              <Text className="text-2xl font-black text-foreground">{Math.round(stat.avgCarry)}</Text>
              <Text className="text-[10px] text-muted">avg carry (yds)</Text>
              <View className="flex-row mt-2 pt-2 border-t border-border">
                <View className="flex-1">
                  <Text className="text-[10px] text-muted">Ball Spd</Text>
                  <Text className="text-xs font-bold">{stat.avgBallSpeed}</Text>
                </View>
                <View className="flex-1">
                  <Text className="text-[10px] text-muted">Spin</Text>
                  <Text className="text-xs font-bold">{stat.avgSpinRate}</Text>
                </View>
              </View>
              <Text className="text-[10px] text-muted mt-1">{stat.shotCount} shots</Text>
            </View>
          ))}
        </View>

        {/* Club Distance Bars */}
        <View className="bg-surface rounded-2xl border border-border p-5 mb-4">
          <SectionHeader title="Club Distances" subtitle="Average carry by club" />
          <View className="gap-2">
            {clubStats.slice(0, 10).reverse().map((club) => (
              <View key={club.club} className="flex-row items-center">
                <Text className="text-[10px] font-medium text-muted w-12">{club.club}</Text>
                <View className="flex-1 h-5 bg-slate-50 rounded-full overflow-hidden mx-2">
                  <View className="h-full bg-accent rounded-full" style={{ width: `${Math.min((club.avgCarry / 300) * 100, 100)}%` }} />
                </View>
                <Text className="text-[10px] font-bold w-10 text-right">{Math.round(club.avgCarry)}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Session History */}
        <View className="bg-surface rounded-2xl border border-border overflow-hidden">
          <View className="p-5 border-b border-border">
            <SectionHeader title="Session History" subtitle="Tap to expand" />
          </View>
          {userSessions.map((session, i) => {
            const isExpanded = expandedSession === session.id;
            const sessionShots = userShots.filter((s) => s.sessionId === session.id);

            return (
              <View key={session.id}>
                <TouchableOpacity
                  className={`px-5 py-4 flex-row items-center ${i < userSessions.length - 1 ? "border-b border-border/50" : ""}`}
                  onPress={() => setExpandedSession(isExpanded ? null : session.id)}
                  activeOpacity={0.7}
                >
                  <View className="w-10 h-10 rounded-xl bg-accent/10 items-center justify-center mr-3">
                    <Ionicons name="bar-chart-outline" size={18} color={Colors.accent} />
                  </View>
                  <View className="flex-1">
                    <View className="flex-row items-center gap-2">
                      <Text className="text-sm font-semibold">
                        {new Date(session.date).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}
                      </Text>
                      <View className="bg-accent/10 px-2 py-0.5 rounded-md">
                        <Text className="text-[10px] font-semibold text-accent">Bay {session.bayNumber}</Text>
                      </View>
                    </View>
                    <Text className="text-[10px] text-muted mt-0.5">{session.shotCount} shots · {session.duration} min</Text>
                  </View>
                  <View className="items-end mr-2">
                    <Text className="text-sm font-bold text-accent">{Math.round(session.bestDrive)}</Text>
                    <Text className="text-[10px] text-muted">best drive</Text>
                  </View>
                  <Ionicons name={isExpanded ? "chevron-up" : "chevron-down"} size={16} color={Colors.muted} />
                </TouchableOpacity>

                {isExpanded && (
                  <ScrollView horizontal showsHorizontalScrollIndicator className="px-5 pb-4">
                    <View className="bg-slate-50 rounded-xl p-3">
                      {/* Header row */}
                      <View className="flex-row border-b border-border pb-2 mb-1">
                        <Text className="text-[9px] font-semibold text-muted w-6">#</Text>
                        <Text className="text-[9px] font-semibold text-muted w-16">Club</Text>
                        <Text className="text-[9px] font-semibold text-muted w-12 text-right">Carry</Text>
                        <Text className="text-[9px] font-semibold text-muted w-12 text-right">Total</Text>
                        <Text className="text-[9px] font-semibold text-muted w-14 text-right">Ball Spd</Text>
                        <Text className="text-[9px] font-semibold text-muted w-12 text-right">Spin</Text>
                        <Text className="text-[9px] font-semibold text-muted w-12 text-right">Path</Text>
                      </View>
                      {sessionShots.slice(0, 12).map((shot) => (
                        <View key={shot.id} className="flex-row py-1.5 border-b border-border/30">
                          <Text className="text-[9px] text-muted w-6">{shot.shotNumber}</Text>
                          <Text className="text-[9px] font-medium w-16">{shot.club}</Text>
                          <Text className="text-[9px] font-bold w-12 text-right">{Math.round(shot.carry)}</Text>
                          <Text className="text-[9px] w-12 text-right">{Math.round(shot.totalDistance)}</Text>
                          <Text className="text-[9px] w-14 text-right">{shot.ballSpeed}</Text>
                          <Text className="text-[9px] w-12 text-right">{shot.spinRate}</Text>
                          <Text className="text-[9px] w-12 text-right">{shot.clubPath > 0 ? "+" : ""}{shot.clubPath}°</Text>
                        </View>
                      ))}
                      {sessionShots.length > 12 && (
                        <Text className="text-[9px] text-muted text-center mt-2">+{sessionShots.length - 12} more</Text>
                      )}
                    </View>
                  </ScrollView>
                )}
              </View>
            );
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
