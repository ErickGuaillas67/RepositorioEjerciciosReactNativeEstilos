import { View, Text, StyleSheet} from 'react-native';
export default function App() {
  return (
    <View style={styles.caja}>
      
      <Text style={styles.titulo}>Bienvenidos a mi App</Text>
      <Text style={styles.subtitulo}>Estyo aprendiendo React Native</Text>
    <View style={styles.tarjeta}>
        <Text style={styles.perfilTitulo}>MI PERFIL</Text>
        <Text style={styles.dato}>Nombre: Erick Guaillas</Text>
        <Text style={styles.dato}>Curso: Segundo BGU</Text>
        <Text style={styles.dato}>Especialidad: Desarrollo de Software</Text>
    </View>
  </View>

  );
}
const styles = StyleSheet.create({
  caja: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#5c162e', 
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
    marginBottom: 16,
  },
  tarjeta: {
    width: '100%',
    maxWidth: 320,
    backgroundColor: '#430f21',
    padding: 18,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#9d174d',
    gap: 6,
  },
  perfilTitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff1f2',
    textAlign: 'center',
    marginBottom: 6,
  },
  dato: {
    fontSize: 15,
    color: '#fce7f3',
  },
});