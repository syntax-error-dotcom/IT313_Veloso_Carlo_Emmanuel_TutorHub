import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AppTabs } from './AppTabs';
import { SessionDetailsScreen } from '../screens/SessionDetailsScreen';
import { BookSessionScreen } from '../screens/BookSessionScreen';
import type { RootStackParamList } from './types';
import { useAuth } from '@/context/AuthContext';
import { AuthStack } from './AuthStack';
import { SplashScreen } from '@/screens/SplashScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  const { session, loading } = useAuth();
  if (loading) return <SplashScreen />;
  if (!session) return <AuthStack />;

  return (
    <Stack.Navigator screenOptions={{ headerStyle: { backgroundColor: '#1E1B5E' }, headerTintColor: '#fff' }}>
      <Stack.Screen name="Tabs" component={AppTabs} options={{ headerShown: false }} />
      <Stack.Screen name="SessionDetails" component={SessionDetailsScreen} />
      <Stack.Screen name="BookSession" component={BookSessionScreen} options={{ presentation: 'modal', title: 'Book session' }} />
    </Stack.Navigator>
  );
}
