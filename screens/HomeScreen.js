import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';

export default function HomeScreen({ navigation }) {  // Recibe el prop `navigation`
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mi ciclo</Text>
      <Image
        source={require('../assets/Logo_Kashi___Ka_i-removebg-preview.png')}
        style={styles.image}
        resizeMode="contain"
      />
      <Text style={styles.subtitle}>¿Qué tal todo?</Text>
      {/* Menú inferior */}
      <View style={styles.menuContainer}>
        <TouchableOpacity onPress={() => navigation.navigate('Home')}>
          <Image
            source={require('../assets/Logo_Kashi___Ka_i-removebg-preview.png')}
            style={styles.icon}
          />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('Calendario')}>
          <Image
            source={require('../assets/calendario.png')}
            style={styles.icon}
          />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('Notas')}>
          <Image
            source={require('../assets/icon.png')}
            style={styles.icon}
          />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('Configuracion')}>
          <Image
            source={require('../assets/icons8-ajustes-24.png')}
            style={styles.icon}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3ecff',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 30,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  cicloImage: {
    width: 200,
    height: 200,
    resizeMode: 'contain',
  },
  question: {
    fontSize: 16,
    marginTop: 20,
    marginBottom: 10,
  },
  menuContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    paddingVertical: 10,
    borderTopWidth: 1,
    borderColor: '#ccc',
    backgroundColor: '#fff',
  },
  icon: {
    width: 30,
    height: 30,
    tintColor: '#333',
  },
});