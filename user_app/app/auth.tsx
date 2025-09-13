import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowLeft, Mail, Lock, User, Phone, Building2, Eye, EyeOff } from 'lucide-react-native';
import { loginStyles } from '../styles/pages/login';
import { BRAND_COLORS, COLORS, LIGHT_BG } from '../styles/colors';

export default function AuthScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams();
  const { userType, action } = params;

  const isLogin = action === 'login';
  const isCitizen = userType === 'citizen';

  const [formData, setFormData] = useState({ name: '', email: '', phone: '', password: '', deptName: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleInputChange = (field: string, value: string) => setFormData(prev => ({ ...prev, [field]: value }));

  const handleSubmit = async () => {
    setLoading(true);
    if (!formData.email || !formData.password || (!isLogin && ((isCitizen && (!formData.name || !formData.phone)) || (!isCitizen && !formData.deptName)))) {
      Alert.alert('Error', 'Please fill in all required fields');
      setLoading(false);
      return;
    }

    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      if (isCitizen) router.replace("/(citizen)/home" as unknown as any);
    } catch {
      Alert.alert('Error', 'Authentication failed. Please try again.');
    } finally { setLoading(false); }
  };

  return (
    <View style={[loginStyles.container, { backgroundColor: LIGHT_BG }]}>
      <StatusBar style="dark" />
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: insets.bottom + 20 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Form */}
        <View style={{ paddingHorizontal: 20, paddingTop: 60 }}> {/* increased top padding */}
          <Text style={loginStyles.title}>{isLogin ? 'Welcome back!' : 'Create account'}</Text>
          <Text style={loginStyles.subtitle}>{isLogin ? 'Please sign in to your account' : `Join Saarthi as a ${isCitizen ? 'citizen' : 'government official'}`}</Text>

          {/* Name / Dept */}
          {!isLogin && (
            <View style={{ marginBottom: 20 }}>
              <Text style={loginStyles.label}>{isCitizen ? 'Full Name' : 'Department Name'}</Text>
              <View style={loginStyles.inputWrapper}>
                {isCitizen ? <User size={20} color="#64748b"/> : <Building2 size={20} color="#64748b"/>}
                <TextInput
                  style={loginStyles.input}
                  placeholder={isCitizen ? 'Enter your full name' : 'Enter department name'}
                  value={isCitizen ? formData.name : formData.deptName}
                  onChangeText={v => handleInputChange(isCitizen ? 'name' : 'deptName', v)}
                  placeholderTextColor="#94a3b8"
                />
              </View>
            </View>
          )}

          {/* Email */}
          <Text style={loginStyles.label}>Email {!isCitizen && '(Official)'}</Text>
          <View style={loginStyles.inputWrapper}>
            <Mail size={20} color="#64748b"/>
            <TextInput
              style={loginStyles.input}
              placeholder={isCitizen ? 'Enter your email' : 'Enter official email'}
              value={formData.email}
              onChangeText={v => handleInputChange('email', v)}
              keyboardType="email-address"
              autoCapitalize="none"
              placeholderTextColor="#94a3b8"
            />
          </View>

          {/* Phone */}
          {!isLogin && isCitizen && (
            <>
              <Text style={loginStyles.label}>Phone Number</Text>
              <View style={loginStyles.inputWrapper}>
                <Phone size={20} color="#64748b"/>
                <TextInput
                  style={loginStyles.input}
                  placeholder="Enter your phone number"
                  value={formData.phone}
                  onChangeText={v => handleInputChange('phone', v)}
                  keyboardType="phone-pad"
                  placeholderTextColor="#94a3b8"
                />
              </View>
            </>
          )}

          {/* Password */}
          <Text style={loginStyles.label}>Password</Text>
          <View style={loginStyles.inputWrapper}>
            <Lock size={20} color="#64748b"/>
            <TextInput
              style={loginStyles.input}
              placeholder="Enter your password"
              value={formData.password}
              onChangeText={v => handleInputChange('password', v)}
              secureTextEntry={!showPassword}
              placeholderTextColor="#94a3b8"
            />
            <TouchableOpacity style={loginStyles.passwordToggle} onPress={() => setShowPassword(!showPassword)}>
              {showPassword ? <EyeOff size={20} color="#64748b"/> : <Eye size={20} color="#64748b"/>}
            </TouchableOpacity>
          </View>

          {/* Remember Me / Forgot Password */}
          {isLogin && (
            <View style={loginStyles.rememberWrapper}>
              <TouchableOpacity style={loginStyles.checkboxWrapper} onPress={() => setRememberMe(!rememberMe)}>
                <View style={[loginStyles.checkbox, { borderColor: rememberMe ? BRAND_COLORS.dark : "#d1d5db", backgroundColor: rememberMe ? COLORS.primary : "transparent" }]}>
                  {rememberMe && <Text style={{ color: 'white', fontSize: 12, fontWeight: 'bold' }}>✓</Text>}
                </View>
                <Text style={{ fontSize: 14, color: '#64748b' }}>Remember me</Text>
              </TouchableOpacity>
              <TouchableOpacity>
                <Text style={{ fontSize: 14, color: BRAND_COLORS.dark, fontWeight: '500' }}>Forgot Password?</Text>
              </TouchableOpacity>
            </View>
          )}

          {/* Submit */}
          <TouchableOpacity style={[loginStyles.submitButton, { backgroundColor: BRAND_COLORS.dark }]} onPress={handleSubmit} disabled={loading}>
            <Text style={loginStyles.submitText}>{loading ? 'Please wait...' : (isLogin ? 'Sign In' : 'Create Account')}</Text>
          </TouchableOpacity>

          {/* Switch Auth */}
          <View style={loginStyles.switchWrapper}>
            <Text style={loginStyles.switchText}>{isLogin ? "Don't have an account?" : "Already have an account?"}</Text>
            <TouchableOpacity onPress={() => router.replace({ pathname: "/auth" as any, params: { userType, action: isLogin ? 'signup' : 'login' }})}>
              <Text style={[loginStyles.switchAction, { color: BRAND_COLORS.dark }]}>{isLogin ? 'Sign Up' : 'Login'}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
