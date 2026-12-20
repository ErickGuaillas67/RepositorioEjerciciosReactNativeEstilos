import { View, Text, Button, Alert, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.caja}>
      <View style={styles.tarjeta}>
        <Text style={styles.perfilTitulo}>MI PERFIL</Text>
        <Text style={styles.dato}>Nombre: Erick Guaillas</Text>
        <Text style={styles.dato}>Curso: Segundo BGU</Text>
        <Text style={styles.dato}>Especialidad: Desarrollo de Software</Text>
      </View>

      <Text style={styles.texto}>Presiona el botón para recibir un saludo</Text>

      <View style={styles.botonCaja}>
        <Button
          title="SALUDAR"
          color="#9d174d"
          onPress={() => Alert.alert('Hola', 'Bienvenido a mi aplicación')}
        />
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
    gap: 14,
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
  texto: {
    fontSize: 15,
    color: '#fbcfe8',
    textAlign: 'center',
    marginTop: 6,
  },
  botonCaja: {
    width: '100%',
    maxWidth: 320,
  },
});