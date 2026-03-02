import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoginScreen from './screens/LoginScreen';
import RegisterScreen from './screens/RegisterScreen';
import HomeScreen from './screens/HomeScreen';
import AjustesScreen from './screens/AjustesScreen';
import CalendarioScreen from './screens/CalendarioScreen';
const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="Login" component={LoginScreen} options={{ title: 'Iniciar Sesión' }} />
        <Stack.Screen name="Register" component={RegisterScreen} options={{ title: 'Registro de Usuario' }} />
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Home Usuario' }} />
         <Stack.Screen name="Configuracion" component={AjustesScreen} options={{ title: 'Configuracion' }} />
         <Stack.Screen name="Calendario" component={CalendarioScreen} options={{ title: 'Calendario' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
