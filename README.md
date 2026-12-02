# Entrenador Saber Pro

Simulador de práctica para los módulos genéricos de Saber Pro: Lectura Crítica, Razonamiento Cuantitativo, Competencias Ciudadanas e Inglés.

## Publicar en GitHub Pages

1. Crea un repositorio nuevo en GitHub y sube todos estos archivos a la raíz.
2. En el repo ve a Settings → Pages.
3. En Source elige "Deploy from a branch", rama `main` y carpeta `/ (root)`. Guarda.
4. En uno o dos minutos la página queda en `https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/`.

## Agregar tus preguntas e imágenes

Edita `preguntas.js` siguiendo el ejemplo que tiene adentro y pon las imágenes en la carpeta `img/`. Cada pregunta enlaza su imagen con el campo `img`, por ejemplo `img:'img/rc-001.png'`.

Si subes material de terceros, asegúrate de tener los derechos para publicarlo.

## Cuadernillos oficiales

La pestaña Cuadernillos lee los enlaces de `cuadernillos.js`. Para agregar uno copia un bloque y cambia los datos. La página solo guarda enlaces y las respuestas de cada persona, las preguntas y claves se consultan en los PDF del Icfes.

## Funciones

- Filtro de origen: solo oficiales, solo originales, oficiales primero o mezcladas. Cada pregunta muestra su etiqueta.
- App instalable con el botón "Instalar app" en Chrome o Android. En iPhone se instala desde Safari con Compartir → Agregar a inicio. Funciona sin internet después de la primera visita.
- Retos entre amigos: el botón "Retar a amigos" de cada módulo crea un link con las mismas preguntas para todos.
- Repaso de hoy: las preguntas falladas vuelven el mismo día, al día siguiente y a los tres días hasta que las respondes bien tres veces seguidas.
- Racha de días y meta diaria de preguntas.
- Respaldo del progreso en la pestaña Mi progreso.

Las preguntas originales están en `banco.js`, `banco2.js` y `preguntas_extra.js`.

## Estudiar con amigos

Comparte el link de la página con el botón "Compartir" de arriba. Cada persona tiene su propio progreso, guardado en su navegador, así que nadie ve ni borra el de otro.

## Notas

- El progreso y las sesiones se guardan en el navegador de cada persona.
- Las funciones que usaban IA dentro de Claude, como generar preguntas nuevas, importar cuadernillos en PDF o los comentarios automáticos, no funcionan fuera de Claude. El resto del simulador funciona igual.
