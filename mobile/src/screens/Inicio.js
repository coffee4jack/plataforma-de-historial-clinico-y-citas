import { ScrollView, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { c } from '../theme';
import { Enter } from '../ui/Motion';

export default function Inicio({ usuario, citas }) {
  return (
    <LinearGradient
      colors={['#12313A', '#1F8A70', '#A8DCCB']}
      locations={[0, 0.5, 1]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={s.fondo}
    >
      <ScrollView contentContainerStyle={s.contenido}>
        <Enter><Text style={s.hola}>Hola, {usuario.nombre}</Text></Enter>
        <Enter i={1}><Text style={s.titulo}>Próxima cita</Text></Enter>

        {citas.length === 0 ? (
          <Enter i={2} style={s.vacio}>
            <Text style={{ color: c.ink }}>
              No tienes citas. Ve a la pestaña Citas para agendar una.
            </Text>
          </Enter>
        ) : (
          citas.map((x, i) => (
            <Enter key={i} i={i + 2} style={s.cita}>
              <Text style={s.doc}>{x.doctor}</Text>
              <Text style={{ color: c.mute }}>
                {x.especialidad}
              </Text>
              <Text style={s.hora}>
                {x.hora} · Pagada
              </Text>
            </Enter>
          ))
        )}
      </ScrollView>
    </LinearGradient>
  );
}

const s = StyleSheet.create({
  fondo: {
    flex: 1,
  },

  contenido: {
    padding: 20,
    flexGrow: 1,
  },

  hola: {
    fontSize: 24,
    fontWeight: '700',
    color: c.white,
    marginBottom: 20,
  },

  titulo: {
    fontSize: 16,
    fontWeight: '600',
    color: c.white,
    marginBottom: 10,
  },

  vacio: {
    backgroundColor: c.white,
    padding: 16,
    borderRadius: 12,
  },

  cita: {
    backgroundColor: c.white,
    borderLeftWidth: 4,
    borderLeftColor: c.jade,
    padding: 16,
    borderRadius: 12,
    marginBottom: 10,
  },

  doc: {
    fontSize: 17,
    fontWeight: '700',
    color: c.ink,
  },

  hora: {
    marginTop: 6,
    color: c.jade,
    fontWeight: '600',
  },
});
