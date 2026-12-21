import { View, Text, Button, Alert, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.caja}>
      <Text style={styles.texto}>Presiona el botón para recibir un saludo</Text>
      <View style={styles.botonCaja}>
        <Button
          title="SALUDAR"
          color="#9d174d"
          onPress={() => Alert.alert('Hola', 'Bienvenido a mi aplicación')}
        />
      </View>

      <View style={styles.tarjeta}>
        <Text style={styles.titulo}>EDUAPP</Text>
        <Text style={styles.subtitulo}>Menú Principal</Text>

        <Button
          title="Mis cursos"
          color="#9d174d"
          onPress={() => Alert.alert('Cursos', 'Aquí estarán tus cursos')}
        />
        <Button
          title="Mis Tareas"
          color="#9d174d"
          onPress={() => Alert.alert('Tareas', 'Aquí estarán tus tareas')}
        />
        <Button
          title="Perfil"
          color="#9d174d"
          onPress={() => Alert.alert('Perfil', 'Aquí estará tu Perfil')}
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
  texto: {
    fontSize: 15,
    color: '#fbcfe8',
    textAlign: 'center',
  },
  botonCaja: {
    width: '100%',
    maxWidth: 320,
    marginBottom: 10,
  },
  tarjeta: {
    width: '100%',
    maxWidth: 320,
    backgroundColor: '#430f21', 
    padding: 18,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#9d174d',
    gap: 10,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff1f2',
    textAlign: 'center',
  },
  subtitulo: {
    fontSize: 16,
    color: '#fce7f3',
    textAlign: 'center',
    marginBottom: 6,
  },
});