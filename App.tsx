import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AppTabs } from './src/navigation/AppTabs';
import { SessionDetailsScreen } from './src/screens/SessionDetailsScreen';
import { sessions } from './src/data/sessions';
import type { RootStackParamList } from './src/navigation/types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: '#1E1B5E' },
          headerTintColor: '#fff',
        }}
      >
        <Stack.Screen
          name="Tabs"
          component={AppTabs}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="SessionDetails"
          component={SessionDetailsScreen}
          options={({ route }) => ({
            title: sessions.find((s) => s.id === route.params.sessionId)?.subject,
          })}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}