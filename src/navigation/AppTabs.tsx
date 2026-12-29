import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { useBookings } from '@/hooks/useBookings';
import { SessionsScreen } from '@/screens/SessionsScreen';
import { MyBookingsScreen } from '@/screens/MyBookingsScreen';
import { ProfileScreen } from '@/screens/ProfileScreen';
import type { TabParamList } from '@/navigation/types';

const Tab = createBottomTabNavigator<TabParamList>();
const NAVY = '#1E1B5E';

export function AppTabs() {
  const { data: bookings } = useBookings();

  return (
    <Tab.Navigator screenOptions={{ headerStyle: { backgroundColor: NAVY }, headerTintColor: '#fff', tabBarActiveTintColor: NAVY }}>
      <Tab.Screen name="Sessions" component={SessionsScreen}
        options={{ tabBarIcon: ({ color, size }) => <Ionicons name="people" color={color} size={size} /> }} />
      <Tab.Screen name="My Bookings" component={MyBookingsScreen}
        options={{
          tabBarBadge: bookings?.length || undefined,
          tabBarIcon: ({ color, size }) => <Ionicons name="checkmark-circle" color={color} size={size} />,
        }} />
      <Tab.Screen name="Profile" component={ProfileScreen}
        options={{ tabBarIcon: ({ color, size }) => <Ionicons name="person-circle" color={color} size={size} /> }} />
    </Tab.Navigator>
  );
}