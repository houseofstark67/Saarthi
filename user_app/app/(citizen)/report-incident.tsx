import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Alert,
  Image,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import * as ImagePicker from "expo-image-picker";
import * as Location from "expo-location";
import KeyboardAvoidingAnimatedView from "@/components/KeyboardAvoidingAnimatedView";
import {
  AlertTriangle,
  Camera,
  MapPin,
  Send,
  X,
  Car,
  Construction,
  Zap,
  Users,
  CheckCircle,
} from "lucide-react-native";
import { reportIncidentStyles as s } from "../../styles/pages/report";
import { BRAND_COLORS } from "../../styles/colors";

export default function ReportIncident() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const [selectedType, setSelectedType] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState<{ latitude: number; longitude: number } | null>(null);
  const [locationText, setLocationText] = useState("");
  const [photos, setPhotos] = useState<ImagePicker.ImagePickerAsset[]>([]);
  const [loading, setLoading] = useState(false);

  const incidentTypes = [
    { id: "accident", title: "Accident", subtitle: "Vehicle collision", icon: Car, color: BRAND_COLORS.heatHigh },
    { id: "roadblock", title: "Road Block", subtitle: "Obstruction", icon: AlertTriangle, color: BRAND_COLORS.heatMedium },
    { id: "construction", title: "Construction", subtitle: "Road work", icon: Construction, color: BRAND_COLORS.feature3 },
    { id: "breakdown", title: "Breakdown", subtitle: "Vehicle stalled", icon: Zap, color: BRAND_COLORS.accent },
    { id: "crowd", title: "Crowd/Event", subtitle: "Gathering", icon: Users, color: BRAND_COLORS.heatLow },
  ];

  useEffect(() => {
    getCurrentLocation();
  }, []);

  const getCurrentLocation = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        Alert.alert("Permission denied", "Location permission is required");
        return;
      }
      const currentLocation = await Location.getCurrentPositionAsync({});
      setLocation({
        latitude: currentLocation.coords.latitude,
        longitude: currentLocation.coords.longitude,
      });
      const address = await Location.reverseGeocodeAsync({
        latitude: currentLocation.coords.latitude,
        longitude: currentLocation.coords.longitude,
      });
      if (address.length > 0) {
        const addr = address[0];
        setLocationText(`${addr.street || ""} ${addr.city || ""} ${addr.region || ""}`.trim());
      }
    } catch {
      setLocationText("Location unavailable");
    }
  };

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") return;
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.8,
    });
    if (!result.canceled && result.assets[0]) setPhotos((p) => [...p, result.assets[0]]);
  };

  const takePhoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== "granted") return;
    const result = await ImagePicker.launchCameraAsync({ quality: 0.8 });
    if (!result.canceled && result.assets[0]) setPhotos((p) => [...p, result.assets[0]]);
  };

  const removePhoto = (i: number) => setPhotos((p) => p.filter((_, idx) => idx !== i));
  const showImageOptions = () =>
    Alert.alert("Add Photo", "Choose an option", [
      { text: "Camera", onPress: takePhoto },
      { text: "Gallery", onPress: pickImage },
      { text: "Cancel", style: "cancel" },
    ]);

  const handleSubmit = async () => {
    if (!selectedType || !description.trim())
      return Alert.alert("Error", "Fill all fields");
    setLoading(true);
    await new Promise((r) => setTimeout(r, 2000));
    setLoading(false);
    Alert.alert("Report Submitted", "Authorities have been notified", [
      { text: "OK", onPress: () => router.back() },
    ]);
  };

  return (
    <KeyboardAvoidingAnimatedView style={s.container} behavior="padding">
      <View style={s.container}>
        <StatusBar style="dark" />
        <ScrollView
          contentContainerStyle={{ paddingBottom: insets.bottom + 20 }}
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View style={[s.header, { paddingTop: insets.top + 20 }]}>
            <Text style={s.headerTitle}>Report Incident</Text>
            <Text style={s.headerSubtitle}>
              Help keep roads safe by reporting issues
            </Text>
          </View>

          {/* Incident Type */}
          <View style={s.section}>
            <Text style={s.sectionTitle}>What happened?</Text>
            <View style={s.incidentList}>
              {incidentTypes.map((t) => {
                const isSelected = selectedType === t.id;
                return (
                  <TouchableOpacity
                    key={t.id}
                    style={[
                      s.incidentItem,
                      isSelected && {
                        borderColor: t.color,
                        backgroundColor: BRAND_COLORS.slight_fill,
                      },
                    ]}
                    onPress={() => setSelectedType(t.id)}
                  >
                    <View
                      style={[
                        s.iconWrapper,
                        isSelected && { backgroundColor: t.color },
                      ]}
                    >
                      <t.icon
                        size={20}
                        color={
                          isSelected
                            ? BRAND_COLORS.light
                            : BRAND_COLORS.subtext
                        }
                      />
                    </View>
                    <View style={s.incidentTextWrapper}>
                      <Text style={s.incidentTitle}>{t.title}</Text>
                      <Text style={s.incidentSubtitle}>{t.subtitle}</Text>
                    </View>
                    {isSelected && <CheckCircle size={20} color={t.color} />}
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          {/* Description */}
          <View style={s.section}>
            <Text style={s.sectionTitle}>Description</Text>
            <TextInput
              style={s.descriptionInput}
              placeholder="Describe the incident..."
              value={description}
              onChangeText={setDescription}
              multiline
              placeholderTextColor={BRAND_COLORS.subtext}
            />
          </View>

          {/* Location */}
          <View style={s.section}>
            <Text style={s.sectionTitle}>Location</Text>
            <View style={s.locationBox}>
              <MapPin size={20} color={BRAND_COLORS.subtext} />
              <Text
                style={[
                  s.locationText,
                  !locationText && s.locationTextPlaceholder,
                ]}
              >
                {locationText || "Getting location..."}
              </Text>
              <TouchableOpacity onPress={getCurrentLocation}>
                <Text style={s.refreshText}>Refresh</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Photos */}
          <View style={s.section}>
            <Text style={s.sectionTitle}>Photos (Optional)</Text>
            {photos.length > 0 && (
              <View style={s.photoGrid}>
                {photos.map((p, i) => (
                  <View key={i} style={s.photoWrapper}>
                    <Image source={{ uri: p.uri }} style={s.photo} />
                    <TouchableOpacity
                      style={s.removePhotoBtn}
                      onPress={() => removePhoto(i)}
                    >
                      <X size={12} color={BRAND_COLORS.light} />
                    </TouchableOpacity>
                  </View>
                ))}
              </View>
            )}
            <TouchableOpacity style={s.addPhotoBtn} onPress={showImageOptions}>
              <Camera size={20} color={BRAND_COLORS.subtext} />
              <Text style={s.addPhotoText}>Add Photo</Text>
            </TouchableOpacity>
          </View>

          {/* Submit */}
          <View style={{ paddingHorizontal: 20 }}>
            <TouchableOpacity
              style={[
                s.submitBtn,
                {
                  backgroundColor: loading
                    ? BRAND_COLORS.subtext
                    : BRAND_COLORS.dark,
                },
              ]}
              onPress={handleSubmit}
              disabled={loading}
            >
              <Send size={20} color={BRAND_COLORS.light} />
              <Text style={s.submitText}>
                {loading ? "Submitting..." : "Submit Report"}
              </Text>
            </TouchableOpacity>
            <Text style={s.disclaimer}>
              Your report will be sent to traffic authorities and other users
              will be notified
            </Text>
          </View>
        </ScrollView>
      </View>
    </KeyboardAvoidingAnimatedView>
  );
}
