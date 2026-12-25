import { Directory, File, Paths } from 'expo-file-system';
import { ImageManipulator, SaveFormat } from 'expo-image-manipulator';

// Imágenes guardadas en el almacenamiento PRIVADO de la app (Paths.document): otras apps no pueden leerlas
// y, con allowBackup=false, tampoco se copian a la nube de Google.
const carpeta = (nombre) => {
  const d = new Directory(Paths.document, nombre);
  d.create({ intermediates: true, idempotent: true });
  return d;
};

// Reduce a 1600 px de ancho como máximo, comprime a JPEG y lo guarda de forma permanente.
export async function guardarImagen(uri, ancho = 0, subcarpeta = 'documentos') {
  const ctx = ImageManipulator.manipulate(uri);
  if (ancho > 1600) ctx.resize({ width: 1600 });
  const imagen = await ctx.renderAsync();
  const res = await imagen.saveAsync({ format: SaveFormat.JPEG, compress: 0.85 });
  const destino = new File(carpeta(subcarpeta), `img-${Date.now()}.jpg`);
  new File(res.uri).move(destino);
  return { uri: destino.uri, ancho: res.width, alto: res.height };
}

export function borrarImagen(uri) {
  try {
    const f = new File(uri);
    if (f.exists) f.delete();
  } catch {
    /* el archivo ya no existe */
  }
}
