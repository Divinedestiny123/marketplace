import { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Pressable, Platform, Switch, ActivityIndicator } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/context/ThemeContext';
import * as Location from 'expo-location';
import AsyncStorage from '@react-native-async-storage/async-storage';

const LOCATION_ENABLED_KEY = '@localmarket_location_enabled';

export default function LocationServicesScreen() {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const [locationEnabled, setLocationEnabled] = useState(true);
  const [currentLocation, setCurrentLocation] = useState<string | null>(null);
  const [coords, setCoords] = useState<{ latitude: number; longitude: number } | null>(null);
  const [loading, setLoading] = useState(false);
  const [permissionStatus, setPermissionStatus] = useState<string>('unknown');

  useEffect(() => {
    AsyncStorage.getItem(LOCATION_ENABLED_KEY).then((val) => {
      if (val !== null) setLocationEnabled(val === 'true');
    });
    checkPermission();
  }, []);

  const checkPermission = async () => {
    try {
      if (Platform.OS === 'web') {
        setPermissionStatus('web');
        return;
      }
      const { status } = await Location.getForegroundPermissionsAsync();
      setPermissionStatus(status);
      if (status === 'granted') {
        fetchLocation();
      }
    } catch {
      setPermissionStatus('error');
    }
  };

  const requestPermission = async () => {
    try {
      if (Platform.OS === 'web') {
        fetchLocationWeb();
        return;
      }
      const { status } = await Location.requestForegroundPermissionsAsync();
      setPermissionStatus(status);
      if (status === 'granted') {
        fetchLocation();
      }
    } catch {
      setPermissionStatus('error');
    }
  };

  const fetchLocation = async () => {
    setLoading(true);
    try {
      const loc = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
      setCoords({ latitude: loc.coords.latitude, longitude: loc.coords.longitude });
      const [geocode] = await Location.reverseGeocodeAsync({ latitude: loc.coords.latitude, longitude: loc.coords.longitude });
      if (geocode) {
        const parts = [geocode.name, geocode.street, geocode.city, geocode.region, geocode.postalCode].filter(Boolean);
        setCurrentLocation(parts.join(', '));
      } else {
        setCurrentLocation(`${loc.coords.latitude.toFixed(4)}, ${loc.coords.longitude.toFixed(4)}`);
      }
    } catch {
      setCurrentLocation('Unable to fetch location');
    }
    setLoading(false);
  };

  const fetchLocationWeb = async () => {
    setLoading(true);
    try {
      if ('geolocation' in navigator) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            setCoords({ latitude: position.coords.latitude, longitude: position.coords.longitude });
            setCurrentLocation(`${position.coords.latitude.toFixed(4)}, ${position.coords.longitude.toFixed(4)}`);
            setPermissionStatus('granted');
            setLoading(false);
          },
          () => {
            setCurrentLocation('Location access denied');
            setLoading(false);
          }
        );
      }
    } catch {
      setCurrentLocation('Unable to fetch location');
      setLoading(false);
    }
  };

  const handleToggle = (val: boolean) => {
    setLocationEnabled(val);
    AsyncStorage.setItem(LOCATION_ENABLED_KEY, String(val));
    if (val && permissionStatus !== 'granted') {
      requestPermission();
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { paddingTop: insets.top + (Platform.OS === 'web' ? 67 : 8) }]}>
        <Pressable onPress={() => router.back()} style={({ pressed }) => [styles.backBtn, { opacity: pressed ? 0.6 : 1 }]}>
          <Ionicons name="chevron-back" size={24} color={colors.text} />
        </Pressable>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Location Services</Text>
        <View style={{ width: 40 }} />
      </View>

      <View style={styles.content}>
        <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={[styles.iconCircle, { backgroundColor: colors.primaryLight }]}>
            <Ionicons name="location" size={28} color={colors.primary} />
          </View>
          <Text style={[styles.cardTitle, { color: colors.text }]}>Location Access</Text>
          <Text style={[styles.cardDesc, { color: colors.textSecondary }]}>
            Enable location services to find nearby deals, sellers, and get distance-based recommendations.
          </Text>
        </View>

        <View style={[styles.settingRow, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={{ flex: 1 }}>
            <Text style={[styles.settingLabel, { color: colors.text }]}>Enable Location</Text>
            <Text style={[styles.settingDesc, { color: colors.textSecondary }]}>Allow LocalMarket to access your location</Text>
          </View>
          <Switch value={locationEnabled} onValueChange={handleToggle} trackColor={{ false: colors.border, true: colors.primary }} thumbColor="#FFF" />
        </View>

        <View style={[styles.locationCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={styles.locationHeader}>
            <Text style={[styles.locationTitle, { color: colors.text }]}>Current Location</Text>
            <Pressable onPress={locationEnabled ? (Platform.OS === 'web' ? fetchLocationWeb : fetchLocation) : undefined} disabled={!locationEnabled}>
              <Ionicons name="refresh" size={20} color={locationEnabled ? colors.primary : colors.textTertiary} />
            </Pressable>
          </View>
          {loading ? (
            <ActivityIndicator color={colors.primary} style={{ marginVertical: 16 }} />
          ) : currentLocation ? (
            <View style={styles.locationInfo}>
              <Ionicons name="navigate" size={16} color={colors.primary} />
              <Text style={[styles.locationText, { color: colors.textSecondary }]}>{currentLocation}</Text>
            </View>
          ) : (
            <Text style={[styles.locationPlaceholder, { color: colors.textTertiary }]}>
              {locationEnabled ? 'Tap refresh to detect your location' : 'Enable location to see your current position'}
            </Text>
          )}
          {coords && (
            <View style={[styles.coordsRow, { backgroundColor: colors.inputBackground }]}>
              <Text style={[styles.coordsText, { color: colors.textTertiary }]}>
                Lat: {coords.latitude.toFixed(6)} | Lng: {coords.longitude.toFixed(6)}
              </Text>
            </View>
          )}
        </View>

        <View style={[styles.infoCard, { backgroundColor: colors.primaryLight }]}>
          <Ionicons name="information-circle" size={18} color={colors.primary} />
          <Text style={[styles.infoText, { color: colors.primary }]}>
            Your location data is only used to improve your marketplace experience. We never share your exact location with other users.
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingBottom: 12 },
  backBtn: { width: 40, height: 40, justifyContent: 'center', alignItems: 'center' },
  headerTitle: { flex: 1, fontSize: 17, fontFamily: 'Inter_600SemiBold', textAlign: 'center' },
  content: { flex: 1, paddingHorizontal: 16, gap: 16 },
  card: { padding: 24, borderRadius: 16, borderWidth: 1, alignItems: 'center', gap: 8 },
  iconCircle: { width: 56, height: 56, borderRadius: 28, justifyContent: 'center', alignItems: 'center', marginBottom: 4 },
  cardTitle: { fontSize: 18, fontFamily: 'Inter_600SemiBold' },
  cardDesc: { fontSize: 13, fontFamily: 'Inter_400Regular', textAlign: 'center', lineHeight: 20 },
  settingRow: { flexDirection: 'row', alignItems: 'center', padding: 16, borderRadius: 14, borderWidth: 1, gap: 12 },
  settingLabel: { fontSize: 15, fontFamily: 'Inter_600SemiBold', marginBottom: 2 },
  settingDesc: { fontSize: 12, fontFamily: 'Inter_400Regular' },
  locationCard: { padding: 16, borderRadius: 14, borderWidth: 1 },
  locationHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  locationTitle: { fontSize: 15, fontFamily: 'Inter_600SemiBold' },
  locationInfo: { flexDirection: 'row', alignItems: 'flex-start', gap: 8 },
  locationText: { flex: 1, fontSize: 14, fontFamily: 'Inter_400Regular', lineHeight: 20 },
  locationPlaceholder: { fontSize: 13, fontFamily: 'Inter_400Regular', paddingVertical: 8 },
  coordsRow: { marginTop: 12, padding: 10, borderRadius: 8 },
  coordsText: { fontSize: 11, fontFamily: 'Inter_400Regular', textAlign: 'center' },
  infoCard: { flexDirection: 'row', alignItems: 'flex-start', gap: 8, padding: 14, borderRadius: 12 },
  infoText: { flex: 1, fontSize: 12, fontFamily: 'Inter_400Regular', lineHeight: 18 },
});
