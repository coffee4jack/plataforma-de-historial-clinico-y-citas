import { useState } from 'react';
import { View, Pressable } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { TemaProvider, useTema } from './src/theme';
import Bg from './src/ui/Bg';
import { api, setUser } from './src/data/repo';
import Login from './src/screens/Login';
import Inicio from './src/screens/Inicio';
import Citas from './src/screens/Citas';
import Expediente from './src/screens/Expediente';
import Documentos from './src/screens/Documentos';
import Perfil from './src/screens/Perfil';
import Agenda from './src/screens/medico/Agenda';
import Pacientes from './src/screens/medico/Pacientes';

const Tab = createBottomTabNavigator();
const iconos = { Inicio: 'home', Citas: 'calendar', Expediente: 'folder-open', Documentos: 'scan', Perfil: 'person', Agenda: 'calendar', Pacientes: 'people' };

function Raiz() {
  const { c, modo } = useTema();
  const [usuario, setUsuario] = useState(null);
  const [citas, setCitas] = useState([]);

  const entrar = async (u) => { setUser(u.identidad); setCitas(await api.listCitas()); setUsuario(u); };
  const salir = () => { setUsuario(null); setCitas([]); };
  const agendar = async (cita) => { await api.addCita(cita); setCitas(await api.listCitas()); };
  const medico = usuario?.rol === 'medico';

  const tema = { ...(modo === 'dark' ? DarkTheme : DefaultTheme), colors: { ...(modo === 'dark' ? DarkTheme : DefaultTheme).colors, background: 'transparent', card: 'transparent', text: c.ink, border: c.line } };
  const opciones = ({ route }) => ({
    animation: 'fade',
    sceneStyle: { backgroundColor: 'transparent' },
    headerStyle: { backgroundColor: 'transparent' }, headerShadowVisible: false, headerTitleAlign: 'left', headerTitleStyle: { color: c.ink, fontWeight: '700' },
    tabBarStyle: { backgroundColor: c.tab, borderTopColor: c.line },
    tabBarActiveTintColor: c.accent, tabBarInactiveTintColor: c.mute,
    tabBarIcon: ({ color, size }) => <Ionicons name={iconos[route.name]} size={size} color={color} />,
    headerRight: () => (
      <Pressable onPress={salir} accessibilityLabel="Cerrar sesión" style={{ marginRight: 16 }}>
        <Ionicons name="log-out-outline" size={24} color={c.alert} />
      </Pressable>
    ),
  });

  return (
    <View style={{ flex: 1, backgroundColor: c.bg }}>
      <StatusBar style={modo === 'dark' ? 'light' : 'dark'} />
      <Bg />
      {!usuario ? <Login onLogin={entrar} /> : (
        <NavigationContainer theme={tema}>
          <Tab.Navigator key={usuario.rol} screenOptions={opciones}>
            {medico ? (<>
              <Tab.Screen name="Agenda">{() => <Agenda usuario={usuario} />}</Tab.Screen>
              <Tab.Screen name="Pacientes" component={Pacientes} />
              <Tab.Screen name="Documentos" component={Documentos} />
              <Tab.Screen name="Perfil">{() => <Perfil usuario={usuario} onSalir={salir} />}</Tab.Screen>
            </>) : (<>
              <Tab.Screen name="Inicio">{({ navigation }) => <Inicio usuario={usuario} citas={citas} navigation={navigation} />}</Tab.Screen>
              <Tab.Screen name="Citas">{() => <Citas citas={citas} onAgendar={agendar} />}</Tab.Screen>
              <Tab.Screen name="Expediente" component={Expediente} />
              <Tab.Screen name="Documentos" component={Documentos} />
              <Tab.Screen name="Perfil">{() => <Perfil usuario={usuario} onSalir={salir} />}</Tab.Screen>
            </>)}
          </Tab.Navigator>
        </NavigationContainer>
      )}
    </View>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <TemaProvider><Raiz /></TemaProvider>
    </SafeAreaProvider>
  );
}
