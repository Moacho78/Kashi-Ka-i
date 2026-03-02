import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

export default function Ajustes({ navigation }) {
  return (
    <View style={styles.container}>
      {/* Icono de la parte superior */}
      <View style={styles.header}>
        <Image source={require('../assets/Logo_Kashi___Ka_i-removebg-preview.png')} style={styles.logo} />
        <Text style={styles.title}>Configuración</Text>
      </View>

      {/* Lista de opciones */}
      <View style={styles.menu}>
        <TouchableOpacity style={styles.menuItem}>
          <Text style={styles.menuText}>Mi cuenta</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.menuItem}>
          <Text style={styles.menuText}>Mi app</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.menuItem}>
          <Text style={styles.menuText}>Términos y Condiciones</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.menuItem}>
          <Text style={styles.menuText}>Contenido de interés</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.menuItem}>
          <Text style={styles.menuText}>Cerrar sesión</Text>
        </TouchableOpacity>
      </View>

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
    backgroundColor: '#e3d9f2',
    paddingTop: 50,
    paddingLeft: 20,
    paddingRight: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
  },
  logo: {
    width: 50,
    height: 50,
    marginBottom: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#5c5c5c',
  },
  menu: {
    marginBottom: 30,
  },
  menuItem: {
    padding: 15,
    backgroundColor: 'white',
    borderRadius: 8,
    marginBottom: 10,
    alignItems: 'center',
  },
  menuText: {
    fontSize: 16,
    color: '#5c5c5c',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 20,
  },
   menuContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    paddingVertical: 10,
    borderTopWidth: 1,
    borderColor: '#ccc',
    backgroundColor: '#fff',
  }
  ,
  icon: {
    width: 30,
    height: 30,
    tintColor: '#333',
  },
});
