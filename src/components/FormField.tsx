import { Text, TextInput, View, type TextInputProps } from 'react-native';

type Props = TextInputProps & { label: string; error?: string };

export function FormField({ label, error, ...inputProps }: Props) {
  return (
    <View style={{ gap: 4 }}>
      <Text>{label}</Text>
      <TextInput
        {...inputProps}
        style={{ borderWidth: 1, borderRadius: 8, padding: 10, borderColor: error ? 'red' : '#ccc' }}
      />
      {error ? <Text style={{ color: 'red' }}>{error}</Text> : null}
    </View>
  );
}