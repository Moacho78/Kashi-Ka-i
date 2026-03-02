import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
  Alert
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function LoginScreen() {
  const navigation = useNavigation();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

const handleLogin = () => {
  if (username === 'admin' && password === '1234') {
    Alert.alert('Inicio de sesión exitoso');
    navigation.navigate('Home'); // navega a la vista llamada "Home"
  } else {
    Alert.alert('Credenciales incorrectas');
  }
};


  return (
    <View style={styles.container}>
      <Text style={styles.title}>Kashi & Ka´i</Text>

      <Image
        source={require('../assets/Logo_Kashi___Ka_i-removebg-preview.png')} // ajusta si tu logo tiene otro nombre
        style={styles.logo}
      />

      <Text style={styles.subtitle}>Una sexualidad libre de tabues</Text>

      <Text style={styles.label}>Usuario:</Text>
      <TextInput
        style={styles.input}
        placeholder="Ingresa tu usuario"
        value={username}
        onChangeText={setUsername}
      />

      <Text style={styles.label}>Contraseña:</Text>
      <TextInput
        style={styles.input}
        placeholder="Ingresa tu contraseña"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity onPress={handleLogin}>
        <Text style={styles.loginButton}>Iniciar Sesión</Text>
      </TouchableOpacity>

      <TouchableOpacity>
        <Text style={styles.link}>¿Olvidaste tu usuario?</Text>
      </TouchableOpacity>

      <TouchableOpacity>
        <Text style={styles.link}>¿Olvidaste tu Contraseña?</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('Register')}>
        <Text style={styles.createAccount}>Crear un nuevo usuario</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    marginTop: 80,
    alignItems: 'center'
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10
  },
  logo: {
    width: 100,
    height: 100,
    marginVertical: 10,
    resizeMode: 'contain'
  },
  subtitle: {
    fontStyle: 'italic',
    marginBottom: 20
  },
  label: {
    alignSelf: 'flex-start',
    marginLeft: 30,
    marginTop: 10,
    fontWeight: 'bold'
  },
  input: {
    width: '80%',
    padding: 10,
    borderRadius: 10,
    backgroundColor: '#e0e0ff',
    marginBottom: 10
  },
  loginButton: {
    backgroundColor: '#6a5acd',
    color: 'white',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
    marginTop: 10,
    textAlign: 'center',
    fontWeight: 'bold'
  },
  link: {
    color: 'blue',
    textDecorationLine: 'underline',
    marginTop: 5
  },
  createAccount: {
    marginTop: 20,
    fontWeight: 'bold',
    color: 'black'
  }
});


