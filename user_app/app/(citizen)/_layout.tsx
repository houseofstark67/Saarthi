import { Tabs } from 'expo-router';
import { Home, MapPin, AlertTriangle, Shield, User } from 'lucide-react-native';

export default function CitizenTabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#53161d',
          borderTopWidth: 1,
          borderColor: '#E5E7EB',
          paddingTop: 4,
        },
        tabBarActiveTintColor: '#fffbf0',
        tabBarInactiveTintColor: '#b0afafff',
        tabBarLabelStyle: { fontSize: 12 },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <Home color={color} size={24} />,
        }}
      />
      <Tabs.Screen
        name="route-planner"
        options={{
          title: 'Routes',
          tabBarIcon: ({ color }) => <MapPin color={color} size={24} />,
        }}
      />
      <Tabs.Screen
        name="report-incident"
        options={{
          title: 'Report',
          tabBarIcon: ({ color }) => <AlertTriangle color={color} size={24} />,
        }}
      />
      <Tabs.Screen
        name="emergency-sos"
        options={{
          title: 'SOS',
          tabBarIcon: ({ color }) => <Shield color={color} size={24} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color }) => <User color={color} size={24} />,
        }}
      />
    </Tabs>
  );
}
