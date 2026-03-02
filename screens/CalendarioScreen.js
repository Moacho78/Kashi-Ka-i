import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { Calendar } from 'react-native-calendars';

export default function Calendario({ navigation }) {
  return (
    <View style={styles.container}>
    
<View style={styles.header}>
        <Image source={require('../assets/Logo_Kashi___Ka_i-removebg-preview.png')} style={styles.logo} />
        <Text style={styles.title}>Calendario</Text>
      </View>
      {/* Calendario en el centro */}
      <Calendar
        style={styles.calendar}
        // Puedes agregar configuraciones adicionales al calendario
        markedDates={{
          '2025-05-11': { selected: true, selectedColor: 'blue' },
        }}
      />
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
    backgroundColor: '#F5F5F5',  // Color de fondo similar al de tu vista
    alignItems: 'center',
    justifyContent: 'center',
  },
  calendar: {
    width: '90%',  // Ajustar el tamaño del calendario según necesites
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 10,
  },
  bottomIcons: {
    position: 'absolute',
    bottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    paddingHorizontal: 40,
  },
 icon: {
    width: 30,
    height: 30,
    tintColor: '#333',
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
   header: {
    alignItems: 'center',
    marginBottom: 30,
  },
  logo: {
    width: 50,
    height: 50,
    marginBottom: 10,
  },
});
