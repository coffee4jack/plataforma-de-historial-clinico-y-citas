import { useState } from 'react';
import { View, Pressable } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { c } from './src/theme';
import Bg from './src/ui/Bg';
import { api, setUser } from './src/data/repo';
import Login from './src/screens/Login';
import Inicio from './src/screens/Inicio';
import Citas from './src/screens/Citas';
import Expediente from './src/screens/Expediente';
import Perfil from './src/screens/Perfil';
import Documentos from './src/screens/Documentos';
import Agenda from './src/screens/medico/Agenda';
import Pacientes from './src/screens/medico/Pacientes';

const Tab = createBottomTabNavigator();
const iconos = { Inicio: 'home', Citas: 'calendar', Expediente: 'folder-open', Perfil: 'person', Agenda: 'calendar', Pacientes: 'people', Documentos: 'scan' };
const tema = { ...DefaultTheme, colors: { ...DefaultTheme.colors, background: 'transparent' } };

export default function App() {
  const [usuario, setUsuario] = useState(null);
  const [citas, setCitas] = useState([]);

  const entrar = async (u) => { setUser(u.identidad); setCitas(await api.listCitas()); setUsuario(u); };
  const salir = () => { setUsuario(null); setCitas([]); };
  const agendar = async (cita) => { await api.addCita(cita); setCitas((p) => [cita, ...p]); };
  const medico = usuario?.rol === 'medico';

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <View style={{ flex: 1 }}>
        <Bg />
        {!usuario ? <Login onLogin={entrar} /> : (
          <NavigationContainer theme={tema}>
            <Tab.Navigator key={usuario.rol} screenOptions={({ route }) => ({
              sceneStyle: { backgroundColor: 'transparent' },
              headerStyle: { backgroundColor: 'transparent' }, headerShadowVisible: false, headerTitleStyle: { color: c.ink },
              tabBarStyle: { backgroundColor: c.glass, borderTopWidth: 0 },
              tabBarActiveTintColor: c.jade, tabBarInactiveTintColor: c.mute,
              tabBarIcon: ({ color, size }) => <Ionicons name={iconos[route.name]} size={size} color={color} />,
              headerRight: () => (
                <Pressable onPress={salir} accessibilityLabel="Cerrar sesión" style={{ marginRight: 16 }}>
                  <Ionicons name="log-out-outline" size={24} color={c.alert} />
                </Pressable>
              ),
            })}>
              {medico ? (<>
                <Tab.Screen name="Agenda">{() => <Agenda usuario={usuario} />}</Tab.Screen>
                <Tab.Screen name="Pacientes" component={Pacientes} />
                <Tab.Screen name="Documentos" component={Documentos} />
                <Tab.Screen name="Perfil">{() => <Perfil usuario={usuario} onSalir={salir} />}</Tab.Screen>
              </>) : (<>
                <Tab.Screen name="Inicio">{() => <Inicio usuario={usuario} citas={citas} />}</Tab.Screen>
                <Tab.Screen name="Citas">{() => <Citas onAgendar={agendar} />}</Tab.Screen>
                <Tab.Screen name="Documentos" component={Documentos} />
                <Tab.Screen name="Expediente" component={Expediente} />
                <Tab.Screen name="Perfil">{() => <Perfil usuario={usuario} onSalir={salir} />}</Tab.Screen>
              </>)}
            </Tab.Navigator>
          </NavigationContainer>
        )}
      </View>
    </SafeAreaProvider>
  );
}
