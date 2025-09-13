import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Image,
  Dimensions,
  Linking,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { Zap, Shield, Heart } from "lucide-react-native";
import { useFonts } from "expo-font";

const { width, height } = Dimensions.get("window");

// Brand colors
const DARK = "#53161d";
const LIGHT = "#fffbf0";

export default function LandingPage() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  // Load Geomanist font
  const [fontsLoaded] = useFonts({
    Geomanist: require("../assets/fonts/Geomanist-Regular.otf"),
  });

  if (!fontsLoaded) {
    return null; // or a loading screen if you want
  }

  const navigateToLogin = () => {
    router.push("/auth?action=login&userType=citizen");
  };

  return (
    <View style={{ flex: 1, backgroundColor: DARK }}>
      <StatusBar style="light" />
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: insets.bottom + 20 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: insets.top + 20,
            paddingHorizontal: 20,
            paddingBottom: 20,
          }}
        >
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <Image
              source={require("../assets/images/logo.png")}
              style={{ width: 50, height: 50, marginRight: 10 }}
              resizeMode="contain"
            />
            <Text
              style={{
                fontSize: 28,
                fontWeight: "bold",
                color: LIGHT,
                fontFamily: "Geomanist",
              }}
            >
              Saarthi
            </Text>
          </View>

          <TouchableOpacity
            onPress={navigateToLogin}
            style={{
              backgroundColor: LIGHT,
              paddingHorizontal: 16,
              paddingVertical: 8,
              borderRadius: 12,
            }}
          >
            <Text
              style={{
                color: DARK,
                fontWeight: "600",
                fontSize: 16,
                fontFamily: "Geomanist",
              }}
            >
              Login
            </Text>
          </TouchableOpacity>
        </View>

        {/* Hero / Tagline */}
        <View
          style={{
            paddingHorizontal: 20,
            paddingVertical: 30,
            alignItems: "center",
          }}
        >
          <Text
            style={{
              fontSize: 28,
              fontWeight: "bold",
              color: LIGHT,
              textAlign: "center",
              fontFamily: "Geomanist",
            }}
          >
            Guiding India’s Roads
          </Text>
          <Text
            style={{
              fontSize: 28,
              fontWeight: "bold",
              color: "#ff7f50",
              textAlign: "center",
              marginBottom: 12,
              fontFamily: "Geomanist",
            }}
          >
            Saving Precious Lives
          </Text>
          <Text
            style={{
              fontSize: 16,
              color: LIGHT,
              textAlign: "center",
              lineHeight: 22,
              fontFamily: "Geomanist",
            }}
          >
            Revolutionary traffic management system that empowers citizens for
            safer, smarter roads across India. Real-time monitoring, emergency
            response, and intelligent routing in one platform.
          </Text>
        </View>

        {/* Feature Highlights */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-around",
            paddingHorizontal: 20,
            paddingVertical: 20,
          }}
        >
          <View style={{ alignItems: "center" }}>
            <View
              style={{
                width: 50,
                height: 50,
                borderRadius: 25,
                backgroundColor: "#8a272f",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: 8,
              }}
            >
              <Zap size={24} color={LIGHT} />
            </View>
            <Text
              style={{
                fontSize: 12,
                color: LIGHT,
                textAlign: "center",
                fontFamily: "Geomanist",
              }}
            >
              Real-time{"\n"}Traffic
            </Text>
          </View>

          <View style={{ alignItems: "center" }}>
            <View
              style={{
                width: 50,
                height: 50,
                borderRadius: 25,
                backgroundColor: "#a13137",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: 8,
              }}
            >
              <Shield size={24} color={LIGHT} />
            </View>
            <Text
              style={{
                fontSize: 12,
                color: LIGHT,
                textAlign: "center",
                fontFamily: "Geomanist",
              }}
            >
              Emergency{"\n"}SOS
            </Text>
          </View>

          <View style={{ alignItems: "center" }}>
            <View
              style={{
                width: 50,
                height: 50,
                borderRadius: 25,
                backgroundColor: "#c34d45",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: 8,
              }}
            >
              <Heart size={24} color={LIGHT} />
            </View>
            <Text
              style={{
                fontSize: 12,
                color: LIGHT,
                textAlign: "center",
                fontFamily: "Geomanist",
              }}
            >
              Smart{"\n"}Routes
            </Text>
          </View>
        </View>

        {/* Live Traffic Heatmap Preview */}
        <View style={{ paddingHorizontal: 20, paddingVertical: 20 }}>
          <Text
            style={{
              fontSize: 20,
              fontWeight: "600",
              color: LIGHT,
              marginBottom: 5,
              textAlign: "center",
              fontFamily: "Geomanist",
            }}
          >
            Live Traffic Heatmap Preview
          </Text>
          <Text
            style={{
              fontSize: 14,
              color: LIGHT,
              marginBottom: 12,
              textAlign: "center",
              fontFamily: "Geomanist",
            }}
          >
            Real-time traffic monitoring across major Indian cities
          </Text>

          <View
            style={{
              height: 200,
              borderRadius: 15,
              overflow: "hidden",
              backgroundColor: "#8a272f",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <LinearGradient
              colors={["#22c55e", "#facc15", "#f87171"]}
              start={[0, 0]}
              end={[1, 1]}
              style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0 }}
            />

            <View
              style={{
                backgroundColor: "rgba(0,0,0,0.35)",
                padding: 12,
                borderRadius: 12,
                alignItems: "center",
              }}
            >
              {/* Traffic Legend */}
              <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 6 }}>
                <View style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: "#22c55e", marginRight: 6 }} />
                <Text style={{ color: LIGHT, fontFamily: "Geomanist" }}>Low Traffic</Text>
              </View>
              <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 6 }}>
                <View style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: "#facc15", marginRight: 6 }} />
                <Text style={{ color: LIGHT, fontFamily: "Geomanist" }}>Moderate Traffic</Text>
              </View>
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <View style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: "#f87171", marginRight: 6 }} />
                <Text style={{ color: LIGHT, fontFamily: "Geomanist" }}>Heavy Traffic</Text>
              </View>

              <Text
                style={{
                  color: LIGHT,
                  fontFamily: "Geomanist",
                  marginTop: 8,
                  fontSize: 12,
                  textAlign: "center",
                }}
              >
                Interactive map available after login
              </Text>
            </View>
          </View>
        </View>

        {/* Comprehensive Solutions Section */}
        <View
          style={{
            paddingHorizontal: 20,
            paddingVertical: 30,
            alignItems: "center",
          }}
        >
          <Text
            style={{
              fontSize: 22,
              fontWeight: "bold",
              color: LIGHT,
              textAlign: "center",
              marginBottom: 12,
              fontFamily: "Geomanist",
            }}
          >
            Comprehensive Traffic Management
          </Text>
          <Text
            style={{
              fontSize: 16,
              color: LIGHT,
              textAlign: "center",
              lineHeight: 22,
              fontFamily: "Geomanist",
            }}
          >
            Empowering citizens with real-time data, emergency response, and
            intelligent traffic solutions.
          </Text>
        </View>

        {/* Footer */}
        <View
          style={{
            paddingVertical: 20,
            paddingHorizontal: 20,
            alignItems: "center",
            borderTopWidth: 1,
            borderTopColor: LIGHT,
          }}
        >
          <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 12 }}>
            <Image
              source={require("../assets/images/logo.png")}
              style={{ width: 30, height: 30, marginRight: 8 }}
              resizeMode="contain"
            />
            <Text style={{ fontSize: 18, fontWeight: "bold", color: LIGHT, fontFamily: "Geomanist" }}>
              Saarthi
            </Text>
          </View>

          <View style={{ flexDirection: "row", justifyContent: "center", gap: 20 }}>
            {["Privacy Policy", "Terms & Conditions", "Contact"].map((text, idx) => (
              <Text
                key={idx}
                style={{ color: LIGHT, fontFamily: "Geomanist" }}
                onPress={() => Linking.openURL("#")}
              >
                {text}
              </Text>
            ))}
          </View>

          <Text style={{ color: LIGHT, fontSize: 12, marginTop: 8, fontFamily: "Geomanist" }}>
            © 2025 Saarthi. All rights reserved.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}
