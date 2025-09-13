import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Alert,
  ActivityIndicator,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { useRouter, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import MapView, { PROVIDER_GOOGLE, Marker, Polyline } from "react-native-maps";
import * as Location from "expo-location";
import {
  MapPin,
  Navigation,
  Zap,
  Shield,
  CheckCircle,
  ArrowRight,
  AlertTriangle,
} from "lucide-react-native";
import { routePlannerStyles as styles } from "../../styles/pages/route-planner";

interface Coordinate {
  latitude: number;
  longitude: number;
}

type RouteType = "fastest" | "safest" | "congestion-free";

interface Route {
  id: number;
  type: RouteType;
  title: string;
  distance: string;
  duration: string;
  congestion: string;
  congestionColor: string;
  coordinates: Coordinate[];
  warnings: string[];
}

interface LocationType {
  latitude: number;
  longitude: number;
  latitudeDelta: number;
  longitudeDelta: number;
}

export default function RoutePlanner() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams();
  const initialDestination =
    typeof params.destination === "string"
      ? params.destination
      : Array.isArray(params.destination)
      ? params.destination[0]
      : "";

  const [source, setSource] = useState<string>("Fetching current location...");
  const [destination, setDestination] = useState<string>(initialDestination);
  const [currentLocation, setCurrentLocation] = useState<LocationType | null>(
    null
  );
  const [routes, setRoutes] = useState<Route[]>([]);
  const [selectedRoute, setSelectedRoute] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(false);
  const [loadingLocation, setLoadingLocation] = useState<boolean>(true);

  const mockRoutes: Route[] = [
    {
      id: 1,
      type: "fastest",
      title: "Fastest Route",
      distance: "12.5 km",
      duration: "25 min",
      congestion: "Low",
      congestionColor: "#10b981",
      coordinates: [
        { latitude: 28.6139, longitude: 77.209 },
        { latitude: 28.62, longitude: 77.215 },
        { latitude: 28.625, longitude: 77.22 },
        { latitude: 28.63, longitude: 77.225 },
      ],
      warnings: [],
    },
    {
      id: 2,
      type: "safest",
      title: "Safest Route",
      distance: "14.2 km",
      duration: "30 min",
      congestion: "Medium",
      congestionColor: "#f59e0b",
      coordinates: [
        { latitude: 28.6139, longitude: 77.209 },
        { latitude: 28.618, longitude: 77.212 },
        { latitude: 28.622, longitude: 77.218 },
        { latitude: 28.63, longitude: 77.225 },
      ],
      warnings: ["Construction ahead"],
    },
    {
      id: 3,
      type: "congestion-free",
      title: "Congestion-Free Route",
      distance: "16.8 km",
      duration: "28 min",
      congestion: "Low",
      congestionColor: "#10b981",
      coordinates: [
        { latitude: 28.6139, longitude: 77.209 },
        { latitude: 28.61, longitude: 77.213 },
        { latitude: 28.616, longitude: 77.219 },
        { latitude: 28.63, longitude: 77.225 },
      ],
      warnings: ["Longer route", "Toll road"],
    },
  ];

  useEffect(() => {
    getCurrentLocation();
    if (initialDestination) setRoutes(mockRoutes);
  }, [initialDestination]);

  const getCurrentLocation = async () => {
    try {
      setLoadingLocation(true);
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        Alert.alert("Permission denied", "Location permission is required");
        setSource("");
        return;
      }

      const location = await Location.getCurrentPositionAsync({});
      setCurrentLocation({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
        latitudeDelta: 0.0922,
        longitudeDelta: 0.0421,
      });

      const addressArr = await Location.reverseGeocodeAsync({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      });

      if (addressArr.length > 0) {
        const addr = addressArr[0];
        const fetchedLocation = `${addr.street || ""} ${addr.city || ""} ${
          addr.region || ""
        }`.trim();
        setSource(fetchedLocation);
      } else {
        setSource("Current Location");
      }
    } catch (error) {
      console.error(error);
      setSource("Current Location");
      setCurrentLocation({
        latitude: 28.6139,
        longitude: 77.209,
        latitudeDelta: 0.0922,
        longitudeDelta: 0.0421,
      });
    } finally {
      setLoadingLocation(false);
    }
  };

  const handleSearch = () => {
    if (!destination.trim() || !source.trim()) {
      Alert.alert("Error", "Please enter both source and destination");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setRoutes(mockRoutes);
      setLoading(false);
    }, 1000);
  };

  const handleStartNavigation = () => {
    const route = routes[selectedRoute];
    Alert.alert(
      "Start Navigation",
      `Navigate via ${route.title}?\nDistance: ${route.distance}\nETA: ${route.duration}`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Start",
          onPress: () => {
            Alert.alert(
              "Navigation Started",
              "Turn-by-turn navigation would start here"
            );
          },
        },
      ]
    );
  };

  const getRouteIcon = (type: RouteType) => {
    switch (type) {
      case "fastest":
        return Zap;
      case "safest":
        return Shield;
      case "congestion-free":
        return CheckCircle;
      default:
        return Navigation;
    }
  };

  const getRouteColor = (type: RouteType) => {
    switch (type) {
      case "fastest":
        return "#3b82f6";
      case "safest":
        return "#10b981";
      case "congestion-free":
        return "#8b5cf6";
      default:
        return "#6b7280";
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />

      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 20 }]}>
        <Text style={styles.headerTitle}>Route Planner</Text>

        {/* Source field */}
        <View style={styles.inputContainer}>
          <View style={styles.inputDot("#10b981")} />
          {loadingLocation ? (
            <ActivityIndicator size="small" color="#3b82f6" />
          ) : (
            <TextInput
              style={styles.input}
              placeholder="From (Source)"
              value={source}
              onChangeText={setSource} // now editable
              placeholderTextColor="#94a3b8"
            />
          )}
        </View>

        {/* Destination field */}
        <View style={[styles.inputContainer, { marginBottom: 15 }]}>
          <View style={styles.inputDot("#ef4444")} />
          <TextInput
            style={styles.input}
            placeholder="To (Destination)"
            value={destination}
            onChangeText={setDestination}
            placeholderTextColor="#94a3b8"
          />
        </View>

        <TouchableOpacity
          style={styles.searchButton}
          onPress={handleSearch}
          disabled={loading}
        >
          <Navigation size={20} color="white" />
          <Text style={styles.searchButtonText}>
            {loading ? "Searching..." : "Find Routes"}
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={{ flex: 1 }} contentContainerStyle={styles.scrollContent}>
        {currentLocation && routes.length > 0 && (
          <View>
            {/* Map */}
            <View style={styles.mapContainer}>
              <MapView
                provider={PROVIDER_GOOGLE}
                style={{ flex: 1 }}
                region={currentLocation}
                showsUserLocation={true}
                showsTraffic={true}
                loadingEnabled={true}
              >
                <Marker
                  coordinate={currentLocation}
                  title="Source"
                  pinColor="#10b981"
                />
                <Marker
                  coordinate={{ latitude: 28.63, longitude: 77.225 }}
                  title="Destination"
                  pinColor="#ef4444"
                />
                <Polyline
                  coordinates={routes[selectedRoute].coordinates}
                  strokeColor={getRouteColor(routes[selectedRoute].type)}
                  strokeWidth={4}
                />
              </MapView>
            </View>

            <Text style={styles.sectionTitle}>Route Options</Text>

            {routes.map((route, index) => {
              const RouteIcon = getRouteIcon(route.type);
              const isSelected = selectedRoute === index;
              return (
                <TouchableOpacity
                  key={route.id}
                  style={styles.routeCard(isSelected)}
                  onPress={() => setSelectedRoute(index)}
                >
                  <View style={styles.routeHeader}>
                    <View style={styles.routeIconContainer(isSelected)}>
                      <RouteIcon
                        size={20}
                        color={isSelected ? "white" : "#64748b"}
                      />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.routeTitle}>{route.title}</Text>
                      <Text style={styles.congestionText(route.congestionColor)}>
                        {route.congestion} Traffic
                      </Text>
                    </View>
                    {isSelected && (
                      <View style={styles.selectedTick}>
                        <Text
                          style={{ color: "white", fontSize: 12, fontWeight: "bold" }}
                        >
                          ✓
                        </Text>
                      </View>
                    )}
                  </View>

                  <View style={styles.routeStats}>
                    <View style={styles.statBox}>
                      <Text style={styles.statValue("#1e293b")}>
                        {route.distance}
                      </Text>
                      <Text style={styles.statLabel}>Distance</Text>
                    </View>
                    <View style={styles.statBox}>
                      <Text style={styles.statValue("#1e293b")}>
                        {route.duration}
                      </Text>
                      <Text style={styles.statLabel}>ETA</Text>
                    </View>
                    <View style={styles.statBox}>
                      <Text style={styles.statValue(route.congestionColor)}>
                        {route.congestion}
                      </Text>
                      <Text style={styles.statLabel}>Congestion</Text>
                    </View>
                  </View>

                  {route.warnings.length > 0 && (
                    <View style={styles.warningBox}>
                      <AlertTriangle size={16} color="#d97706" />
                      <Text style={styles.warningText}>
                        {route.warnings.join(", ")}
                      </Text>
                    </View>
                  )}
                </TouchableOpacity>
              );
            })}

            <TouchableOpacity
              style={styles.startButton}
              onPress={handleStartNavigation}
            >
              <Navigation size={20} color="white" />
              <Text style={styles.startButtonText}>Start Navigation</Text>
              <ArrowRight size={20} color="white" style={{ marginLeft: 8 }} />
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </View>
  );
}
