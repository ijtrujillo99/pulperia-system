import { Text, View } from 'react-native';
import { apiConfig } from '../src/config/apiConfig';

export default function HomeScreen() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 24 }}>
      <Text style={{ fontSize: 28, fontWeight: '700' }}>Pulperia POS</Text>
      <Text>Mobile inventory and point-of-sale scaffold.</Text>
      <Text>API: {apiConfig.baseUrl}</Text>
    </View>
  );
}
