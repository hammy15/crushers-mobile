import React from "react";
import { View, Text, ScrollView, RefreshControl, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useDemo } from "../../src/providers/demo-context";
import { StatCard } from "../../src/components/ui/StatCard";
import { SectionHeader } from "../../src/components/ui/SectionHeader";
import { Colors } from "../../src/constants/colors";
import { getHandicapLabel } from "../../src/shared/lib/utils";

export default function DashboardScreen() {
  const { currentUser, userSessions, clubStats, strokesGained, peerMatches, plan } = useDemo();
  const router = useRouter();
  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  };

  const sgData = [
    { name: "Off Tee", value: strokesGained.offTheTee },
    { name: "Approach", value: strokesGained.approach },
    { name: "Short Game", value: strokesGained.aroundTheGreen },
    { name: "Putting", value: strokesGained.putting },
  ];

  return (
    <SafeAreaView className="flex-1 bg-background">
      <ScrollView
        className="flex-1"
        contentContainerClassName="px-5 pb-8"
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={Colors.accent} />}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View className="mt-4 mb-6">
          <Text className="text-3xl font-black text-foreground">Welcome back</Text>
          <Text className="text-muted mt-1">
            Handicap: <Text className="font-semibold text-foreground">{currentUser.handicap}</Text> · Target: <Text className="font-semibold text-accent">{currentUser.targetHandicap}</Text>
          </Text>
        </View>

        {/* Stat Cards - Horizontal Scroll */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-6 -mx-1">
          <View className="flex-row gap-3 px-1">
            <StatCard icon="golf-outline" iconColor={Colors.accent} value={currentUser.handicap.toString()} label="Handicap" sub={getHandicapLabel(currentUser.handicap)} />
            <StatCard icon="flash-outline" iconColor={Colors.accent} value={`${Math.round(userSessions[0]?.avgCarry || 0)}`} label="Avg Carry" sub="yards (last session)" />
            <StatCard icon="bar-chart-outline" iconColor="#3B82F6" value={userSessions.length.toString()} label="Sessions" sub="total tracked" />
            <StatCard icon="people-outline" iconColor="#8B5CF6" value={peerMatches.length.toString()} label="Peer Matches" sub="golfers like you" />
          </View>
        </ScrollView>

        {/* Club Distances */}
        <View className="bg-surface rounded-2xl border border-border p-5 mb-4">
          <SectionHeader title="Club Distances" subtitle="Average carry by club" />
          <View className="gap-2">
            {clubStats.slice(0, 8).map((club) => (
              <View key={club.club} className="flex-row items-center">
                <Text className="text-xs font-medium text-muted w-14">{club.club}</Text>
                <View className="flex-1 h-6 bg-slate-50 rounded-full overflow-hidden mx-2">
                  <View
                    className="h-full bg-accent rounded-full"
                    style={{ width: `${Math.min((club.avgCarry / 300) * 100, 100)}%` }}
                  />
                </View>
                <Text className="text-xs font-bold text-foreground w-12 text-right">{Math.round(club.avgCarry)}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Strokes Gained */}
        <View className="bg-surface rounded-2xl border border-border p-5 mb-4">
          <View className="flex-row items-center justify-between mb-4">
            <SectionHeader title="Strokes Gained" subtitle="vs. scratch golfer" />
            <View className="items-end">
              <Text className="text-xl font-black" style={{ color: strokesGained.total >= 0 ? Colors.success : Colors.danger }}>
                {strokesGained.total > 0 ? "+" : ""}{strokesGained.total}
              </Text>
              <Text className="text-[10px] text-muted">Total SG</Text>
            </View>
          </View>
          <View className="gap-3">
            {sgData.map((sg) => (
              <View key={sg.name} className="flex-row items-center">
                <Text className="text-xs font-medium w-20 text-muted">{sg.name}</Text>
                <View className="flex-1 h-7 bg-slate-50 rounded-lg overflow-hidden relative">
                  <View className="absolute inset-0 items-center justify-center">
                    <Text className="text-[10px] font-bold" style={{ color: sg.value >= 0 ? Colors.success : Colors.danger }}>
                      {sg.value > 0 ? "+" : ""}{sg.value}
                    </Text>
                  </View>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Quick Actions */}
        <View className="flex-row gap-3 mb-4">
          <TouchableOpacity
            className="flex-1 bg-surface rounded-2xl border border-border p-4"
            onPress={() => router.push("/(tabs)/matching")}
            activeOpacity={0.7}
          >
            <Ionicons name="people-outline" size={20} color={Colors.accent} />
            <Text className="text-sm font-bold text-foreground mt-2">Peer Matches</Text>
            <Text className="text-[10px] text-muted mt-0.5">{peerMatches.length} golfers like you</Text>
          </TouchableOpacity>
          <TouchableOpacity
            className="flex-1 bg-accent/5 rounded-2xl border border-accent/10 p-4"
            activeOpacity={0.7}
          >
            <Ionicons name="trending-up-outline" size={20} color={Colors.accent} />
            <Text className="text-sm font-bold text-foreground mt-2">{plan.title}</Text>
            <Text className="text-[10px] text-muted mt-0.5">Based on {plan.basedOnPeers} peers</Text>
          </TouchableOpacity>
        </View>

        {/* Recent Sessions */}
        <View className="bg-surface rounded-2xl border border-border overflow-hidden">
          <View className="p-5 border-b border-border">
            <SectionHeader title="Recent Sessions" actionLabel="View All" onAction={() => router.push("/(tabs)/sessions")} />
          </View>
          {userSessions.slice(0, 5).map((session, i) => (
            <View key={session.id} className={`px-5 py-3 flex-row items-center ${i < 4 ? "border-b border-border/50" : ""}`}>
              <View className="w-9 h-9 rounded-xl bg-accent/10 items-center justify-center mr-3">
                <Ionicons name="bar-chart-outline" size={16} color={Colors.accent} />
              </View>
              <View className="flex-1">
                <Text className="text-sm font-semibold text-foreground">
                  {new Date(session.date).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                </Text>
                <Text className="text-[10px] text-muted">{session.shotCount} shots · Bay {session.bayNumber}</Text>
              </View>
              <View className="items-end">
                <Text className="text-sm font-bold text-accent">{Math.round(session.bestDrive)} yds</Text>
                <Text className="text-[10px] text-muted">best drive</Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
