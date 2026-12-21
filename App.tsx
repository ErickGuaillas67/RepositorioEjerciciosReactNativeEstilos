import { View, Text, Button, Alert, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.caja}>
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

      <View style={styles.tarjeta}>
        <Text style={styles.titulo}>Mi agenda</Text>
        <Text style={styles.subtitulo}>Erick Guaillas</Text>

        <Button
          title="Clases"
          color="#9d174d"
          onPress={() =>
            Alert.alert('Clases', 'Matemática, Programación, Química')
          }
        />
        <Button
          title="Actividades"
          color="#9d174d"
          onPress={() => Alert.alert('Actividades', 'Insumo1, Insumo2, Insumo3')}
        />
        <Button
          title="Recordatorios"
          color="#9d174d"
          onPress={() =>
            Alert.alert('Recordatorios', 'No hay recordatorios')
          }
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