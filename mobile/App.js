import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { c } from './src/theme';
import Login from './src/screens/Login';
import Inicio from './src/screens/Inicio';
import Citas from './src/screens/Citas';
import Historial from './src/screens/Historial';
import Perfil from './src/screens/Perfil';

const Tab = createBottomTabNavigator();
const iconos = { Inicio: 'home', Citas: 'calendar', Historial: 'document-text', Perfil: 'person' };

export default function App() {
  const [usuario, setUsuario] = useState(null);
  const [citas, setCitas] = useState([]);

  if (!usuario) return (<SafeAreaProvider><StatusBar style="dark" /><Login onLogin={setUsuario} /></SafeAreaProvider>);

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <NavigationContainer>
        <Tab.Navigator screenOptions={({ route }) => ({
          headerStyle: { backgroundColor: c.bg }, headerTitleStyle: { color: c.ink },
          tabBarActiveTintColor: c.jade, tabBarInactiveTintColor: c.mute,
          tabBarIcon: ({ color, size }) => <Ionicons name={iconos[route.name]} size={size} color={color} />,
        })}>
          <Tab.Screen name="Inicio">{() => <Inicio usuario={usuario} citas={citas} />}</Tab.Screen>
          <Tab.Screen name="Citas">{() => <Citas onAgendar={(cita) => setCitas((p) => [cita, ...p])} />}</Tab.Screen>
          <Tab.Screen name="Historial" component={Historial} />
          <Tab.Screen name="Perfil">{() => <Perfil usuario={usuario} onSalir={() => setUsuario(null)} />}</Tab.Screen>
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
