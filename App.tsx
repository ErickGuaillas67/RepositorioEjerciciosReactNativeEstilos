import { View, Text, Button, Alert, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.caja}>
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

      <View style={styles.tarjeta}>
        <Text style={styles.titulo}>UETS</Text>
        <Text style={styles.subtitulo}>Bienvenido a la web de la UETS</Text>

        <Button
          title="Oferta Académica"
          color="#9d174d"
          onPress={() => Alert.alert('Oferta', '10MO 9NO 8VO')}
        />
        <Button
          title="Horarios"
          color="#9d174d"
          onPress={() => Alert.alert('Horarios', 'Aquí estarán tus horarios')}
        />
        <Button
          title="Contacto"
          color="#9d174d"
          onPress={() => Alert.alert('Contacto', 'Teléfono: 067996954')}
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
    gap: 16,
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
    fontSize: 15,
    color: '#fce7f3',
    textAlign: 'center',
    marginBottom: 6,
  },
});