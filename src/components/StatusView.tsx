import { ActivityIndicator, Button, Text, View } from 'react-native';

type Props = { loading?: boolean; message?: string; onRetry?: () => void };

export function StatusView({ loading, message, onRetry }: Props) {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 12 }}>
      {loading && <ActivityIndicator size="large" />}
      {message && <Text>{message}</Text>}
      {onRetry && <Button title="Retry" onPress={onRetry} />}
    </View>
  );
}