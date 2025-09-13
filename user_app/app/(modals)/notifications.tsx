import React from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { ArrowLeft } from "lucide-react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { notificationsStyles } from "../../styles/pages/notifications";
import { BRAND_COLORS } from "@/styles/colors";

export default function Notifications() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const notifications = [
    { id: 1, type: "reroute", message: "Heavy traffic on MG Road.", time: "5m ago" },
    { id: 2, type: "closure", message: "Brigade Road closed due to construction.", time: "15m ago" },
  ];

  return (
    <View style={notificationsStyles.container}>
      {/* Header */}
      <View style={[notificationsStyles.header, { paddingTop: insets.top + 10 }]}>
        <TouchableOpacity onPress={() => router.back()} style={notificationsStyles.backButton}>
          <ArrowLeft size={22} color={notificationsStyles.headerText.color} />
        </TouchableOpacity>
        <Text style={notificationsStyles.headerText}>Notifications</Text>
      </View>

      {/* Notifications List */}
      <ScrollView style={notificationsStyles.list} contentContainerStyle={{ paddingBottom: insets.bottom + 20 }}>
        {notifications.map((n) => (
          <View
            key={n.id}
            style={notificationsStyles.notificationCard(n.type === "reroute" ? BRAND_COLORS.heatMedium : BRAND_COLORS.heatHigh)}
          >
            <Text style={notificationsStyles.notificationText}>{n.message}</Text>
            <Text style={notificationsStyles.notificationTime}>{n.time}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}
