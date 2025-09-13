import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Alert,
  Dimensions,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import MapView, { PROVIDER_GOOGLE, Heatmap } from "react-native-maps";
import * as Location from "expo-location";
import {
  Search,
  AlertTriangle,
  Shield,
  Bell,
  Navigation,
  Clock,
} from "lucide-react-native";
import { homeStyles } from "../../styles/pages/home";
import { BRAND_COLORS } from "../../styles/colors";

const { width, height } = Dimensions.get("window");

export default function Home() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  type Region = {
    latitude: number;
    longitude: number;
    latitudeDelta: number;
    longitudeDelta: number;
  };

  const [location, setLocation] = useState<Region | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [greeting, setGreeting] = useState("Good Morning");

  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: "reroute",
      message: "Heavy traffic on MG Road. Alternative route suggested.",
      time: "5 min ago",
    },
    {
      id: 2,
      type: "closure",
      message: "Road closure on Brigade Road due to construction.",
      time: "15 min ago",
    },
  ]);

  // Mock traffic data
  const trafficData = [
    { latitude: 28.6139, longitude: 77.209, weight: 1 },
    { latitude: 28.6129, longitude: 77.208, weight: 0.8 },
    { latitude: 28.6149, longitude: 77.21, weight: 0.6 },
    { latitude: 28.6159, longitude: 77.211, weight: 0.9 },
    { latitude: 28.6119, longitude: 77.207, weight: 0.7 },
    { latitude: 28.6169, longitude: 77.212, weight: 0.5 },
  ];

  useEffect(() => {
    getCurrentLocation();

    const hour = new Date().getHours();
    if (hour < 12) setGreeting("Good Morning");
    else if (hour < 18) setGreeting("Good Afternoon");
    else setGreeting("Good Evening");
  }, []);

  const getCurrentLocation = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        Alert.alert(
          "Permission denied",
          "Location permission is required for this feature"
        );
        return;
      }

      const currentLocation = await Location.getCurrentPositionAsync({});
      setLocation({
        latitude: currentLocation.coords.latitude,
        longitude: currentLocation.coords.longitude,
        latitudeDelta: 0.0922,
        longitudeDelta: 0.0421,
      });
    } catch (error) {
      console.error("Error getting location:", error);
      setLocation({
        latitude: 28.6139,
        longitude: 77.209,
        latitudeDelta: 0.0922,
        longitudeDelta: 0.0421,
      });
    }
  };

  const handleSearch = () => {
    if (!searchQuery.trim()) {
      Alert.alert(
        "Enter destination",
        "Please enter a destination to search routes"
      );
      return;
    }
    router.push({
      pathname: "/(citizen)/route-planner",
      params: { destination: searchQuery },
    } as any);
  };

  const quickActions = [
    {
      id: "report",
      title: "Report Issue",
      subtitle: "Accident, roadblock",
      icon: AlertTriangle,
      color: BRAND_COLORS.heatHigh,
      bgColor: "#fef2f2",
      onPress: () => router.push("/(citizen)/report-incident" as any),
    },
    {
      id: "sos",
      title: "Emergency SOS",
      subtitle: "Ambulance, Police",
      icon: Shield,
      color: BRAND_COLORS.dark || "#dc2626",
      bgColor: "#fee2e2",
      onPress: () => router.push("/(citizen)/emergency-sos" as any),
    },
  ];

  const trafficStats = [
    { label: "Current Traffic", value: "Moderate", color: BRAND_COLORS.box_border },
    { label: "Avg Speed", value: "25 km/h", color: BRAND_COLORS.subtext },
    { label: "Active Users", value: "1.2K", color: BRAND_COLORS.heatLow },
  ];

  return (
    <View style={homeStyles.container}>
      <StatusBar style="dark" />
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: insets.bottom + 20 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View
          style={[homeStyles.header, { paddingTop: insets.top + 20 }]}
        >
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "flex-start",
              marginBottom: 20,
            }}
          >
            <View>
              <Text style={homeStyles.greetingText}>{greeting}!</Text>
              <Text style={homeStyles.greetingSubText}>
                Stay safe on the roads today
              </Text>
            </View>

            <TouchableOpacity
              style={{ padding: 8 }}
              onPress={() =>
                router.push({ pathname: "/(modals)/notifications" })
              }
            >
              <Bell size={24} color={BRAND_COLORS.subtext} />
              {notifications.length > 0 && (
                <View
                  style={{
                    position: "absolute",
                    top: 6,
                    right: 6,
                    width: 8,
                    height: 8,
                    borderRadius: 4,
                    backgroundColor: BRAND_COLORS.heatHigh,
                  }}
                />
              )}
            </TouchableOpacity>
          </View>

          <View style={homeStyles.searchBar}>
            <Search size={20} color={BRAND_COLORS.feature3} />
            <TextInput
              style={{ flex: 1, marginLeft: 12, color: "#ffffff" }}
              placeholder="Where do you want to go?"
              value={searchQuery}
              onChangeText={setSearchQuery}
              onSubmitEditing={handleSearch}
              placeholderTextColor={BRAND_COLORS.light}
            />
            <TouchableOpacity onPress={handleSearch}>
              <Navigation size={20} color={BRAND_COLORS.accent} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Traffic Stats */}
        <View style={{ paddingHorizontal: 20, marginBottom: 20 }}>
          <View style={{ flexDirection: "row", justifyContent: "space-between", gap: 10 }}>
            {trafficStats.map((stat, idx) => (
              <View key={idx} style={homeStyles.trafficStatCard}>
                <Text style={homeStyles.statValue(stat.color)}>{stat.value}</Text>
                <Text style={homeStyles.statLabel}>{stat.label}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Map */}
        <View style={{ paddingHorizontal: 20, marginBottom: 20 }}>
          <Text style={{ fontSize: 20, fontWeight: "600", color: BRAND_COLORS.dark, marginBottom: 15 }}>
            Live Traffic Heatmap
          </Text>
          <View style={homeStyles.mapContainer}>
            {location && (
              <MapView
                provider={PROVIDER_GOOGLE}
                style={{ flex: 1 }}
                region={location}
                showsUserLocation
                showsMyLocationButton={false}
              >
                <Heatmap points={trafficData} opacity={0.7} radius={50} />
              </MapView>
            )}
          </View>
        </View>

        {/* Quick Actions */}
        <View style={{ paddingHorizontal: 20, marginBottom: 20 }}>
          <Text style={{ fontSize: 20, fontWeight: "600", color: BRAND_COLORS.dark, marginBottom: 15 }}>
            Quick Actions
          </Text>
          <View style={{ gap: 15 }}>
            {quickActions.map((action) => (
              <TouchableOpacity
                key={action.id}
                style={homeStyles.quickActionCard(action.bgColor)}
                onPress={action.onPress}
              >
                <View style={homeStyles.quickActionIconContainer(action.bgColor)}>
                  <action.icon size={24} color={action.color} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={homeStyles.quickActionTitle}>{action.title}</Text>
                  <Text style={homeStyles.quickActionSubtitle}>{action.subtitle}</Text>
                </View>
                <View style={{
                  width: 8,
                  height: 8,
                  borderRadius: 4,
                  backgroundColor: action.color,
                }}/>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Notifications */}
        <View style={{ paddingHorizontal: 20, marginBottom: 20 }}>
          <Text style={{ fontSize: 20, fontWeight: "600", color: BRAND_COLORS.dark, marginBottom: 15 }}>
            Recent Alerts
          </Text>
          <View style={{ gap: 10 }}>
            {notifications.map((notif) => (
              <TouchableOpacity
                key={notif.id}
                style={homeStyles.notificationCard(
                  notif.type === "reroute" ? BRAND_COLORS.box_border : BRAND_COLORS.heatHigh
                )}
                onPress={() => router.push("/(modals)/notifications")}
              >
                <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <Text style={homeStyles.notificationText}>{notif.message}</Text>
                  <View style={{ flexDirection: "row", alignItems: "center" }}>
                    <Clock size={12} color={BRAND_COLORS.feature3} />
                    <Text style={homeStyles.notificationTime}>{notif.time}</Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

      </ScrollView>
    </View>
  );
}
