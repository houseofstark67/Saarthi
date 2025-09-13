import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Clock,
  AlertTriangle,
  Settings,
  LogOut,
  ChevronRight,
  Shield,
  HelpCircle,
  Star,
} from "lucide-react-native";
import { citizenProfileStyles as s } from "@/styles/pages/profile";
import { BRAND_COLORS } from "@/styles/colors";

export default function CitizenProfile() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  // Mock user data
  const [userData] = useState({
    name: "Rajesh Kumar",
    email: "rajesh.kumar@email.com",
    phone: "+91 98765 43210",
    joinDate: "March 2024",
    reportsSubmitted: 12,
    sosUsed: 2,
  });

  // Mock incident history
  const [incidentHistory] = useState([
    {
      id: 1,
      type: "accident",
      title: "Vehicle Accident",
      location: "MG Road, Bangalore",
      date: "2024-09-05",
      status: "resolved",
      statusColor: BRAND_COLORS.heatLow,
    },
    {
      id: 2,
      type: "roadblock",
      title: "Road Blockage",
      location: "Brigade Road, Bangalore",
      date: "2024-09-03",
      status: "in-progress",
      statusColor: BRAND_COLORS.heatMedium,
    },
    {
      id: 3,
      type: "construction",
      title: "Construction Work",
      location: "Commercial Street",
      date: "2024-09-01",
      status: "resolved",
      statusColor: BRAND_COLORS.heatLow,
    },
  ]);

  const profileStats = [
    {
      label: "Reports Submitted",
      value: userData.reportsSubmitted,
      icon: AlertTriangle,
      color: BRAND_COLORS.feature3,
    },
    {
      label: "SOS Used",
      value: userData.sosUsed,
      icon: Shield,
      color: BRAND_COLORS.heatHigh,
    },
    {
      label: "Member Since",
      value: userData.joinDate,
      icon: Clock,
      color: BRAND_COLORS.heatLow,
    },
  ];

  const menuItems = [
    {
      id: "settings",
      title: "Settings",
      subtitle: "App preferences and privacy",
      icon: Settings,
      onPress: () => router.push("/(citizen)/profile/settings"),
    },
    {
      id: "help",
      title: "Help & Support",
      subtitle: "Get help and contact support",
      icon: HelpCircle,
      onPress: () => router.push("/(citizen)/profile/help-support"),
    },
    {
      id: "feedback",
      title: "Feedback",
      subtitle: "Rate and review the app",
      icon: Star,
      onPress: () => router.push("/(citizen)/profile/feedback"),
    },
  ];

  const handleLogout = () => {
    router.replace("/");
  };

  const getIncidentIcon = (type: string) => {
    switch (type) {
      case "accident":
        return AlertTriangle;
      case "roadblock":
        return MapPin;
      case "construction":
        return Settings;
      default:
        return AlertTriangle;
    }
  };

  return (
    <View style={s.container}>
      <StatusBar style="dark" />
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: insets.bottom + 20 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={[s.header, { paddingTop: insets.top + 20 }]}>
          {/* Profile Info */}
          <View style={s.profileRow}>
            <View style={s.avatar}>
              <User size={40} color={BRAND_COLORS.light} />
            </View>

            <View style={{ flex: 1 }}>
              <Text style={s.name}>{userData.name}</Text>
              <View style={s.inlineRow}>
                <Mail size={14} color={BRAND_COLORS.subtext} />
                <Text style={s.inlineText}>{userData.email}</Text>
              </View>
              <View style={s.inlineRow}>
                <Phone size={14} color={BRAND_COLORS.subtext} />
                <Text style={s.inlineText}>{userData.phone}</Text>
              </View>
            </View>
          </View>

          {/* Stats */}
          <View style={s.statsRow}>
            {profileStats.map((stat, index) => (
              <View key={index} style={s.statCard}>
                <View style={[s.statIconWrapper, { backgroundColor: `${stat.color}20` }]}>
                  <stat.icon size={20} color={stat.color} />
                </View>
                <Text style={s.statValue}>{stat.value}</Text>
                <Text style={s.statLabel}>{stat.label}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Menu Items */}
        <View style={s.section}>
          <Text style={s.sectionTitle}>Account</Text>

          <View style={s.menuBox}>
            {menuItems.map((item, index) => (
              <TouchableOpacity
                key={item.id}
                style={[
                  s.menuItem,
                  index < menuItems.length - 1 && s.menuItemBorder,
                ]}
                onPress={item.onPress}
              >
                <View style={s.menuIconWrapper}>
                  <item.icon size={20} color={BRAND_COLORS.subtext} />
                </View>

                <View style={{ flex: 1 }}>
                  <Text style={s.menuTitle}>{item.title}</Text>
                  <Text style={s.menuSubtitle}>{item.subtitle}</Text>
                </View>

                <ChevronRight size={20} color={BRAND_COLORS.subtext} />
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Incident History */}
        <View style={s.section}>
          <Text style={s.sectionTitle}>Recent Reports</Text>

          <View style={{ gap: 12 }}>
            {incidentHistory.map((incident) => {
              const IncidentIcon = getIncidentIcon(incident.type);
              return (
                <View
                  key={incident.id}
                  style={[
                    s.incidentCard,
                    { borderLeftColor: incident.statusColor },
                  ]}
                >
                  <View style={s.incidentHeader}>
                    <View style={s.incidentHeaderLeft}>
                      <View
                        style={[
                          s.incidentIconWrapper,
                          { backgroundColor: `${incident.statusColor}20` },
                        ]}
                      >
                        <IncidentIcon size={16} color={incident.statusColor} />
                      </View>

                      <View style={{ flex: 1 }}>
                        <Text style={s.incidentTitle}>{incident.title}</Text>
                        <View style={s.inlineRow}>
                          <MapPin size={12} color={BRAND_COLORS.subtext} />
                          <Text style={s.incidentLocation}>
                            {incident.location}
                          </Text>
                        </View>
                      </View>
                    </View>

                    <View
                      style={[
                        s.incidentStatusWrapper,
                        { backgroundColor: `${incident.statusColor}20` },
                      ]}
                    >
                      <Text
                        style={[s.incidentStatus, { color: incident.statusColor }]}
                      >
                        {incident.status}
                      </Text>
                    </View>
                  </View>

                  <View style={s.inlineRow}>
                    <Clock size={12} color={BRAND_COLORS.subtext} />
                    <Text style={s.incidentDate}>
                      {new Date(incident.date).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </Text>
                  </View>
                </View>
              );
            })}
          </View>
        </View>

        {/* Logout Button */}
        <View style={s.section}>
          <TouchableOpacity style={s.logoutBtn} onPress={handleLogout}>
            <LogOut size={20} color={BRAND_COLORS.heatHigh} />
            <Text style={s.logoutText}>Logout</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}
