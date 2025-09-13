import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Alert,
  Animated,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import MapView, { PROVIDER_GOOGLE, Marker, Polyline } from "react-native-maps";
import * as Location from "expo-location";
import {
  Shield,
  Phone,
  Clock,
  AlertTriangle,
  CheckCircle,
  Truck,
} from "lucide-react-native";

import { emergencySOSStyles as styles } from "../../styles/pages/emergency-sos";
import { BRAND_COLORS } from "../../styles/colors";

// Types
type LocationType = {
  latitude: number;
  longitude: number;
  latitudeDelta: number;
  longitudeDelta: number;
};

type EmergencyService = {
  id: string;
  title: string;
  subtitle: string;
  phone: string;
  color: string;
  icon: React.ComponentType<{ size: number; color: string }>;
  eta: string;
};

type GreenCorridorType = {
  route: { latitude: number; longitude: number }[];
  hospital: { latitude: number; longitude: number };
  distance: string;
  eta: string;
};

export default function EmergencySOS() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const [location, setLocation] = useState<LocationType | null>(null);
  const [selectedService, setSelectedService] = useState<string>("");
  const [sosActive, setSosActive] = useState(false);
  const [greenCorridor, setGreenCorridor] =
    useState<GreenCorridorType | null>(null);
  const [pulseAnim] = useState(new Animated.Value(1));

  const emergencyServices: EmergencyService[] = [
    {
      id: "ambulance",
      title: "Ambulance",
      subtitle: "Medical Emergency",
      phone: "108",
      color: BRAND_COLORS.heatHigh,
      icon: Truck,
      eta: "8-12 min",
    },
    {
      id: "police",
      title: "Police",
      subtitle: "Security Emergency",
      phone: "100",
      color: BRAND_COLORS.feature3,
      icon: Shield,
      eta: "5-8 min",
    },
    {
      id: "fire",
      title: "Fire Brigade",
      subtitle: "Fire Emergency",
      phone: "101",
      color: BRAND_COLORS.heatMedium,
      icon: AlertTriangle,
      eta: "10-15 min",
    },
  ];

  // Mock green corridor route
  const mockGreenCorridor: GreenCorridorType = {
    route: [
      { latitude: 28.6139, longitude: 77.209 },
      { latitude: 28.618, longitude: 77.212 },
      { latitude: 28.622, longitude: 77.215 },
      { latitude: 28.626, longitude: 77.218 },
      { latitude: 28.63, longitude: 77.221 },
    ],
    hospital: { latitude: 28.63, longitude: 77.221 },
    distance: "8.5 km",
    eta: "12 min",
  };

  useEffect(() => {
    getCurrentLocation();
    startPulseAnimation();
  }, []);

  const getCurrentLocation = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        Alert.alert(
          "Permission denied",
          "Location permission is required for emergency services"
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

  const startPulseAnimation = () => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.2,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  };

  const handleServiceSelect = (service: EmergencyService) => {
    setSelectedService(service.id);

    Alert.alert(
      `Call ${service.title}?`,
      `This will call ${service.phone} and send your location to emergency services.`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Call Now",
          style: "destructive",
          onPress: () => activateSOS(service),
        },
      ]
    );
  };

  const activateSOS = async (service: EmergencyService) => {
    setSosActive(true);

    setTimeout(() => {
      if (service.id === "ambulance") {
        setGreenCorridor(mockGreenCorridor);
      }

      Alert.alert(
        "SOS Activated",
        `Emergency services have been notified. ${service.title} is on the way.${
          service.id === "ambulance"
            ? " Green corridor has been generated."
            : ""
        }`,
        [{ text: "OK" }]
      );
    }, 2000);
  };

  const cancelSOS = () => {
    Alert.alert("Cancel Emergency?", "Are you sure you want to cancel?", [
      { text: "No", style: "cancel" },
      {
        text: "Yes, Cancel",
        style: "destructive",
        onPress: () => {
          setSosActive(false);
          setGreenCorridor(null);
          setSelectedService("");
        },
      },
    ]);
  };

  const selectedServiceData = emergencyServices.find(
    (s) => s.id === selectedService
  );

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: insets.bottom + 20 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View
          style={[
            styles.header,
            { paddingTop: insets.top + 20 },
            sosActive && styles.headerActive,
          ]}
        >
          <View style={styles.headerRow}>
            <View
              style={[
                styles.headerIcon,
                { backgroundColor: sosActive ? BRAND_COLORS.heatHigh : BRAND_COLORS.feature3 },
              ]}
            >
              <Shield size={20} color={BRAND_COLORS.light} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.headerTitle}>Emergency SOS</Text>
              <Text
                style={[
                  styles.headerSubtitle,
                  sosActive && styles.headerSubtitleActive,
                ]}
              >
                {sosActive
                  ? "Emergency Active"
                  : "Quick access to emergency services"}
              </Text>
            </View>
          </View>
        </View>

        {/* Map & Status Card */}
        {sosActive && selectedServiceData && location && (
          <View style={styles.mapWrapper}>
            <View style={styles.mapContainer}>
              <MapView
                provider={PROVIDER_GOOGLE}
                style={{ flex: 1 }}
                region={location}
                showsUserLocation={true}
              >
                <Marker
                  coordinate={location}
                  title="Your Location"
                  pinColor={BRAND_COLORS.feature3}
                />
                {selectedServiceData.id === "ambulance" && greenCorridor && (
                  <>
                    <Marker
                      coordinate={greenCorridor.hospital}
                      title="Hospital"
                      pinColor={BRAND_COLORS.heatHigh}
                    />
                    <Polyline
                      coordinates={greenCorridor.route}
                      strokeColor={BRAND_COLORS.heatLow}
                      strokeWidth={6}
                    />
                  </>
                )}
              </MapView>
            </View>

            {/* Status Card */}
            <View style={styles.statusCard}>
              <View style={{ alignItems: "center" }}>
                <Text style={styles.statusValue}>
                  {selectedServiceData.id === "ambulance" && greenCorridor
                    ? greenCorridor.distance
                    : "—"}
                </Text>
                <Text style={styles.statusLabel}>Distance</Text>
              </View>
              <View style={{ alignItems: "center" }}>
                <Text style={styles.statusValue}>{selectedServiceData.eta}</Text>
                <Text style={styles.statusLabel}>ETA</Text>
              </View>
              <View style={{ alignItems: "center" }}>
                <CheckCircle size={16} color={BRAND_COLORS.heatLow} />
                <Text style={styles.statusLabel}>Active</Text>
              </View>
            </View>

            {/* Cancel Button */}
            <TouchableOpacity style={styles.cancelBtn} onPress={cancelSOS}>
              <Text style={styles.cancelBtnText}>Cancel Emergency</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Emergency Services */}
        {!sosActive && (
          <View style={styles.servicesWrapper}>
            <Text style={styles.servicesTitle}>Emergency Services</Text>
            <View style={{ gap: 15 }}>
              {emergencyServices.map((service) => (
                <TouchableOpacity
                  key={service.id}
                  style={styles.serviceCard}
                  onPress={() => handleServiceSelect(service)}
                >
                  <View style={[styles.serviceIcon, { backgroundColor: BRAND_COLORS.slight_fill }]}>
                    <service.icon size={28} color={service.color} />
                  </View>

                  <View style={{ flex: 1 }}>
                    <Text style={styles.serviceTitle}>{service.title}</Text>
                    <Text style={styles.serviceSubtitle}>{service.subtitle}</Text>
                    <View style={styles.serviceInfoRow}>
                      <Phone size={14} color={BRAND_COLORS.subtext} />
                      <Text style={styles.serviceInfo}>{service.phone}</Text>
                      <Clock size={14} color={BRAND_COLORS.subtext} />
                      <Text style={styles.serviceInfo}>ETA: {service.eta}</Text>
                    </View>
                  </View>

                  <View
                    style={[
                      styles.serviceIndicator,
                      { backgroundColor: service.color },
                    ]}
                  />
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}
      </ScrollView>
    </View>
  );
}
