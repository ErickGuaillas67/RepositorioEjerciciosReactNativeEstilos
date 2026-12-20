import { View, Text, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.caja}>
      
      <Text style={styles.titulo}>Bienvenidos a mi App</Text>
      <Text style={styles.subtitulo}>Estyo aprendiendo React Native</Text>
    </View>
    
  );
}
const styles = StyleSheet.create({
  caja: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#5c162e', // color vino
    padding: 20,
    gap: 8,
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#fff1f2',
    textAlign: 'center',
  },
  subtitulo: {
    fontSize: 16,
    color: '#fbcfe8',
    textAlign: 'center',
  },
});