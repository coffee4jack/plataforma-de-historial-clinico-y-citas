import { useEffect, useState } from 'react';
import { BackHandler, Pressable, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { TemaProvider, useTema } from './src/theme';
import Bg from './src/ui/Bg';
import { api, setUser } from './src/data/repo';
import Onboarding from './src/screens/auth/Onboarding';
import Registro from './src/screens/auth/Registro';
import Recuperar from './src/screens/auth/Recuperar';
import Login from './src/screens/Login';
import Inicio from './src/screens/Inicio';
import Citas from './src/screens/Citas';
import Expediente from './src/screens/Expediente';
import Documentos from './src/screens/Documentos';
import Perfil from './src/screens/Perfil';
import Medidas from './src/screens/salud/Medidas';
import Medicacion from './src/screens/salud/Medicacion';
import Nutricion from './src/screens/salud/Nutricion';
import RecetasSaludables from './src/screens/salud/RecetasSaludables';
import Consentimientos from './src/screens/Consentimientos';
import Accesos from './src/screens/Accesos';
import EditarPerfil from './src/screens/EditarPerfil';
import Ajustes from './src/screens/Ajustes';
import Ayuda from './src/screens/Ayuda';
import VerDocumento from './src/screens/VerDocumento';
import Agenda from './src/screens/medico/Agenda';
import Pacientes from './src/screens/medico/Pacientes';
import PacienteDetalle from './src/screens/medico/PacienteDetalle';
import NuevaConsulta from './src/screens/medico/NuevaConsulta';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();
const iconos = { Inicio: 'home', Citas: 'calendar', Expediente: 'folder-open', Documentos: 'scan', Perfil: 'person', Agenda: 'calendar', Pacientes: 'people' };

// Pantallas que se abren encima de las pestañas.
const PANTALLAS = [
  ['Medidas', Medidas, 'Mis medidas'], ['Medicacion', Medicacion, 'Medicación'], ['Nutricion', Nutricion, 'Alimentación'],
  ['RecetasSaludables', RecetasSaludables, 'Recetas saludables'], ['Consentimientos', Consentimientos, 'Consentimientos'], ['Accesos', Accesos, 'Registro de accesos'],
  ['EditarPerfil', EditarPerfil, 'Editar perfil'], ['Ayuda', Ayuda, 'Ayuda'], ['VerDocumento', VerDocumento, 'Documento'],
  ['PacienteDetalle', PacienteDetalle, 'Paciente'], ['NuevaConsulta', NuevaConsulta, 'Nueva consulta'],
];

function Tabs({ usuario, citas, agendar, salir }) {
  const { c } = useTema();
  const medico = usuario.rol === 'medico';
  const opciones = ({ route }) => ({
    animation: 'fade',
    sceneStyle: { backgroundColor: 'transparent' },
    headerStyle: { backgroundColor: 'transparent' }, headerShadowVisible: false, headerTitleAlign: 'left', headerTitleStyle: { color: c.ink, fontWeight: '700' },
    tabBarStyle: { backgroundColor: c.tab, borderTopColor: c.line },
    tabBarActiveTintColor: c.accent, tabBarInactiveTintColor: c.mute,
    tabBarIcon: ({ color, size }) => <Ionicons name={iconos[route.name]} size={size} color={color} />,
    headerRight: () => (
      <Pressable onPress={salir} accessibilityRole="button" accessibilityLabel="Cerrar sesión" style={{ marginRight: 16 }}>
        <Ionicons name="log-out-outline" size={24} color={c.alert} />
      </Pressable>
    ),
  });
  return (
    <Tab.Navigator key={usuario.rol} screenOptions={opciones}>
      {medico ? (<>
        <Tab.Screen name="Agenda">{() => <Agenda usuario={usuario} />}</Tab.Screen>
        <Tab.Screen name="Pacientes" component={Pacientes} />
        <Tab.Screen name="Documentos" component={Documentos} />
        <Tab.Screen name="Perfil">{({ navigation }) => <Perfil usuario={usuario} onSalir={salir} navigation={navigation} />}</Tab.Screen>
      </>) : (<>
        <Tab.Screen name="Inicio">{({ navigation }) => <Inicio usuario={usuario} citas={citas} navigation={navigation} />}</Tab.Screen>
        <Tab.Screen name="Citas">{() => <Citas citas={citas} onAgendar={agendar} />}</Tab.Screen>
        <Tab.Screen name="Expediente" component={Expediente} />
        <Tab.Screen name="Documentos" component={Documentos} />
        <Tab.Screen name="Perfil">{({ navigation }) => <Perfil usuario={usuario} onSalir={salir} navigation={navigation} />}</Tab.Screen>
      </>)}
    </Tab.Navigator>
  );
}

function Raiz() {
  const { c } = useTema();
  const [vista, setVista] = useState('cargando'); // cargando | onboarding | login | registro | recuperar
  const [usuario, setUsuario] = useState(null);
  const [citas, setCitas] = useState([]);

  useEffect(() => { api.onboardingVisto().then((visto) => setVista(visto ? 'login' : 'onboarding')); }, []);
  useEffect(() => {
    if (usuario || (vista !== 'registro' && vista !== 'recuperar')) return undefined;
    const sub = BackHandler.addEventListener('hardwareBackPress', () => { setVista('login'); return true; });
    return () => sub.remove();
  }, [usuario, vista]);

  const entrar = async (u) => { setUser(u.id); setCitas(await api.listCitas()); setUsuario(u); };
  const salir = () => { setUsuario(null); setCitas([]); setVista('login'); };
  const agendar = async (cita) => { await api.addCita(cita); setCitas(await api.listCitas()); };
  const terminarOnboarding = async () => { await api.marcarOnboarding(); setVista('login'); };

  const tema = { ...DefaultTheme, colors: { ...DefaultTheme.colors, background: 'transparent', card: 'transparent', text: c.ink, border: c.line } };
  const pila = { headerStyle: { backgroundColor: c.bg }, headerTintColor: c.ink, headerShadowVisible: false, headerTitleStyle: { fontWeight: '700', color: c.ink }, contentStyle: { backgroundColor: c.bg }, animation: 'slide_from_right' };

  return (
    <View style={{ flex: 1, backgroundColor: c.bg }}>
      <StatusBar style="dark" />
      <Bg />
      {usuario ? (
        <NavigationContainer theme={tema}>
          <Stack.Navigator key={usuario.id} screenOptions={pila}>
            <Stack.Screen name="Tabs" options={{ headerShown: false, contentStyle: { backgroundColor: 'transparent' }, animation: 'none' }}>
              {() => <Tabs usuario={usuario} citas={citas} agendar={agendar} salir={salir} />}
            </Stack.Screen>
            {PANTALLAS.map(([nombre, pantalla, titulo]) => <Stack.Screen key={nombre} name={nombre} component={pantalla} options={{ title: titulo }} />)}
            <Stack.Screen name="Ajustes" options={{ title: 'Ajustes' }}>{(props) => <Ajustes {...props} onSalir={salir} />}</Stack.Screen>
          </Stack.Navigator>
        </NavigationContainer>
      ) : (<>
        {vista === 'onboarding' && <Onboarding onTerminar={terminarOnboarding} />}
        {vista === 'login' && <Login onLogin={entrar} onRegistro={() => setVista('registro')} onRecuperar={() => setVista('recuperar')} />}
        {vista === 'registro' && <Registro onTerminar={entrar} onVolver={() => setVista('login')} />}
        {vista === 'recuperar' && <Recuperar onVolver={() => setVista('login')} />}
      </>)}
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
