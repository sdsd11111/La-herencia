# Documentación de Cambios

## 1. **Hero Component**
### Cambios realizados:
- **Fondo dinámico:** El fondo del Hero ahora se conecta con las imágenes en la carpeta `public/uqloads` según el título del plato.
- **Opacidad del fondo:** Se agregó una ligera opacidad al fondo para resaltar el texto.
- **Fecha dinámica:** Se agregó la fecha dinámica en la esquina inferior derecha con el formato "Menu del día (fecha del día)". La fecha está en negrita para resaltar.
- **Flechas de navegación:** Se añadieron flechas para desplazarse entre los platos directamente en el recuadro blanco.

## 2. **Panel de Administración**
### Cambios realizados:
- **Vista de todos los platos:** Ahora el panel muestra todos los platos en una cuadrícula, eliminando la navegación por flechas.
- **Activar/Desactivar:** Botones para activar o desactivar cada plato directamente desde la vista.
- **Subida de imágenes:** Las imágenes se suben al servidor y se guardan en la carpeta `public/uqloads`.

## 3. **API de Platos**
### Cambios realizados:
- **Persistencia de datos:** Los datos de los platos ahora se guardan en un archivo JSON (`data/dishes.json`) para garantizar que persistan incluso después de reiniciar el servidor.
- **Operaciones CRUD:** La API permite crear, leer, actualizar y eliminar platos, interactuando directamente con el archivo JSON.

## 4. **General**
### Mejoras:
- **Documentación:** Se creó este archivo para registrar todos los cambios realizados durante la sesión.

---
### Notas:
- Asegúrate de reiniciar el servidor después de realizar cambios para que se reflejen correctamente.
- Si necesitas más ajustes, no dudes en solicitarlo.