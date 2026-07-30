# App de Hipertrofia — Programa Personal

PWA (Progressive Web App) de entrenamiento, nutrición y seguimiento para
ganar masa muscular de forma natural. Funciona 100% offline, se instala en
la pantalla de inicio del iPhone desde Safari, y no necesita backend ni
cuenta de usuario: todos los datos se guardan localmente en el dispositivo
(IndexedDB).

## Estructura — todo en archivos, sin carpetas

```
index.html          → la página (única)
app.js               → toda la lógica de la app en un solo archivo
styles.css           → todos los estilos en un solo archivo
manifest.json        → metadata de instalación (PWA)
service-worker.js    → cache offline
icon-192.png         → ícono (pantalla de inicio)
icon-512.png         → ícono (splash / stores)
icon-maskable-512.png→ ícono (Android adaptive icon)
.nojekyll            → le dice a GitHub Pages que sirva los archivos tal cual
```

9 archivos en total, ninguno en subcarpeta. `index.html` carga `styles.css`
y `app.js` con rutas relativas simples (`href="styles.css"`,
`src="app.js"`), sin ningún `./carpeta/archivo`.

`app.js` es un único `<script>` clásico (sin `type="module"`) que contiene
todos los "módulos" de la app (Dashboard, Entrenamiento, Nutrición,
Seguimiento, Estadísticas, Evaluación mensual, Exportación PDF, etc.),
cada uno delimitado con un comentario `// ==== nombre-del-módulo ====` para
que siga siendo fácil de ubicar y editar aunque esté todo en un solo
archivo. Mismo criterio en `styles.css`: cada sección tiene su propio
encabezado de comentario.

## Cómo subirla a GitHub y dejarla funcionando (GitHub Pages)

1. Creá un repositorio nuevo en GitHub (público o privado con GitHub Pro
   para Pages en privado).
2. Subí estos 9 archivos a la raíz del repositorio (no dentro de ninguna
   carpeta) — por la web de GitHub ("Add file" → "Upload files", arrastrás
   los 9 archivos) o por línea de comandos:
   ```bash
   git init
   git add .
   git commit -m "App de hipertrofia"
   git branch -M main
   git remote add origin https://github.com/TU-USUARIO/TU-REPO.git
   git push -u origin main
   ```
3. En el repositorio: **Settings → Pages → Source → Deploy from a branch**,
   elegí la rama `main` y la carpeta `/ (root)`, guardá.
4. GitHub tarda uno o dos minutos en publicar. La URL queda
   `https://TU-USUARIO.github.io/TU-REPO/`.
5. Abrí esa URL desde el iPhone en Safari → ícono de compartir → "Agregar
   a la pantalla de inicio". Ya queda instalada y funciona sin conexión
   desde ese momento (el Service Worker cachea los 9 archivos la primera
   vez que se abre con internet).

No hace falta ningún build step, ninguna Action de GitHub, ningún backend:
son archivos estáticos, y GitHub Pages los sirve tal cual.

## También funciona con doble click, sin subir nada a ningún lado

Como `app.js` es un script clásico (no un ES module), `index.html` se
puede abrir directo haciendo doble click, sin servidor y sin internet.
Esto es intencional: los navegadores (Safari y Chrome incluidos) bloquean
los `import` de ES modules bajo el protocolo `file://` por seguridad, así
que evitamos ese problema de raíz no usando `import`/`export` en el
archivo que corre en el navegador.

(El Service Worker específicamente sí necesita `https://` o `localhost` —
no registra bajo `file://` — así que la instalación offline "de verdad"
solo se activa una vez publicada la app en GitHub Pages o algún hosting.
Abrir el `index.html` con doble click sirve para probar/usar la app en el
momento, pero no deja nada instalado ni cacheado permanentemente.)

## Qué hace la app

- **Onboarding**: carga edad, altura, peso y equipamiento disponible
  (mochila, bidones, sillas) y arma tus objetivos calóricos.
- **Dashboard**: resumen del día — entrenamiento, comidas, agua, creatina,
  sueño, progreso del mes.
- **Entrenamiento**: rutina diaria completa con series/repeticiones/RIR,
  registro de cargas reales (peso de mochila, litros de agua), y
  progresión automática.
- **Nutrición**: calendario de 30 días con recetas económicas (arroz,
  fideos, huevo, pollo, milanesas, medallones + avena/atún/banana),
  cantidades exactas, y lista de compras semanal/mensual con costo
  estimado.
- **Seguimiento**: peso, medidas corporales, fotos de progreso, sueño,
  ánimo, energía, dolor muscular.
- **Estadísticas**: gráficos de peso, calorías, proteína, cumplimiento y
  entrenamientos completados (SVG hecho a mano, sin librerías externas).
- **Evaluación mensual**: analiza todo el mes registrado y genera un
  informe (qué hiciste bien, qué mejorar, ajuste de calorías/volumen para
  el mes siguiente).
- **Exportar PDF**: informe completo de progreso vía "Guardar en PDF"
  del navegador.

## Si querés seguir editando el código

Este paquete prioriza que se pueda subir y funcionar con el mínimo de
fricción posible (por eso todo está en un archivo por tipo). El costo de
esa decisión es que `app.js` es un archivo largo (~150KB) en vez de estar
dividido en módulos pequeños.

Para trabajar cómodo en el código día a día (autocompletado real,
archivos chicos por módulo, y un script que regenera automáticamente el
`app.js` final), existe una versión "de desarrollo" con la misma app
dividida en `js/core/`, `js/modules/`, `js/data/` — si la querés, pedímela
y te la paso en otro paquete. Cualquier cambio ahí se puede volver a
aplanar a un solo `app.js`/`styles.css` como este cuando quieras subir una
versión nueva.
