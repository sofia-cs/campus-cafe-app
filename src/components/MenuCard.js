import { StyleSheet, Text, TouchableOpacity } from 'react-native';

export default function MenuCard({ name, price, details = 'No details yet', onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.price}>Rs. {price}</Text>
      <Text style={styles.details}>{details}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { borderWidth: 1, borderColor: '#999', borderRadius: 9, padding: 12, marginBottom: 10 },
  name: { fontSize: 18, fontWeight: 'bold' },
  price: { fontSize: 16, marginTop: 4 },
  details: { fontSize: 14, color: 'gray', marginTop: 4 },
});