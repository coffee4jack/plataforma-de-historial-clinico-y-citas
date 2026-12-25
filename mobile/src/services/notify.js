import { Platform } from 'react-native';
import * as Notifications from 'expo-notifications';
import { AndroidImportance, AndroidNotificationVisibility } from 'expo-notifications';

Notifications.setNotificationHandler({
  handleNotification: async () => ({ shouldShowBanner: true, shouldShowList: true, shouldPlaySound: false, shouldSetBadge: false }),
});

// Programa un recordatorio repetido por cada medicamento detectado. Devuelve cuántos programó.
export async function programarRecordatorios(recs) {
  if (!recs?.length) return 0;
  if (Platform.OS === 'android') await Notifications.setNotificationChannelAsync('default', { name: 'Recordatorios', importance: AndroidImportance.DEFAULT, lockscreenVisibility: AndroidNotificationVisibility.PRIVATE });
  const { status } = await Notifications.requestPermissionsAsync();
  if (status !== 'granted') return 0;
  for (const r of recs) {
    await Notifications.scheduleNotificationAsync({
      content: { title: 'Hora de tu medicamento', body: `${r.medicamento} ${r.dosis}` },
      trigger: { type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL, seconds: Math.max(60, r.cadaHoras * 3600), repeats: true },
    });
  }
  return recs.length;
}
