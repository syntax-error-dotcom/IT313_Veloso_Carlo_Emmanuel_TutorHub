//Web Development diri

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AppTabs } from './src/navigation/AppTabs';
import { SessionDetailsScreen } from './src/screens/SessionDetailsScreen';
import { BookSessionScreen } from './src/screens/BookSessionScreen';
import { sessions } from './src/data/sessions';
import type { RootStackParamList } from './src/navigation/types';
import { RootNavigator } from './src/navigation/RootNavigator';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <RootNavigator />
    </NavigationContainer>
  );
}
