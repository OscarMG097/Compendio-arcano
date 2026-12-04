# Compendio Arcano v1.0

Aplicación web instalable (PWA) para **Pathfinder 1ª edición**: compendio de conjuros de las 13 clases lanzadoras, fichas de personaje, cálculo de CD de salvación (con Foco de conjuro y Foco de conjuro mayor), espacios de conjuro automáticos según clase, nivel y característica, y seguimiento de conjuros gastados.

Funciona **sin conexión** una vez instalada. Es de uso personal, no oficial; Pathfinder es marca de Paizo Inc. El compendio es un resumen de los conjuros publicados en rolroyce.com.

## Estructura del proyecto

```
compendio-arcano/
├── index.html              Página principal (carga todo lo demás)
├── manifest.webmanifest    Nombre, colores e iconos de la app instalada
├── sw.js                   Service worker: caché para uso sin conexión
├── .nojekyll               Evita que GitHub Pages procese los archivos
├── css/
│   └── styles.css          Estilos (tema claro y oscuro automáticos)
├── js/
│   ├── core.js             Tablas base, modales y utilidades
│   ├── data/               Un archivo por clase, se cargan en orden numérico
│   │   ├── 01-alquimista.js
│   │   ├── 02-bardo.js
│   │   ├── 03-bruja.js
│   │   ├── 04-chaman.js
│   │   ├── 05-clerigo-oraculo.js
│   │   ├── 06-convocador.js
│   │   ├── 07-druida.js
│   │   ├── 08-explorador.js
│   │   ├── 09-rabioso-de-sangre.js
│   │   ├── 10-hechicero-mago.js
│   │   ├── 11-magus.js
│   │   ├── 12-inquisidor.js
│   │   └── 13-paladin.js
│   ├── app.js              Lógica: fichas, CD, espacios, interfaz
│   └── pwa.js              Registro del service worker
└── icons/                  Iconos de la app (192, 512, maskable, iOS, favicon)
```

**Importante:** el orden de los archivos de `js/data/` y su orden en `index.html` importan, porque las descripciones de los conjuros repetidos se reutilizan entre clases. Si añades una clase, ponla al final de la lista y en `index.html` y en `sw.js`.

## Publicarla en GitHub (gratis)

1. Crea una cuenta en https://github.com si no tienes.
2. Pulsa **New repository**, ponle un nombre (por ejemplo `compendio-arcano`), déjalo **Public** y créalo.
3. Sube el contenido de esta carpeta (no la carpeta en sí):
   - **Desde la web:** en el repositorio, **Add file → Upload files** y arrastra todo lo que hay dentro de `compendio-arcano/`, incluidas las carpetas y los archivos que empiezan por punto (`.nojekyll`). Pulsa **Commit changes**.
   - **Con git:**
     ```bash
     cd compendio-arcano
     git init
     git add .
     git commit -m "Compendio Arcano v1.0"
     git branch -M main
     git remote add origin https://github.com/TU_USUARIO/compendio-arcano.git
     git push -u origin main
     ```
4. En el repositorio ve a **Settings → Pages**. En *Build and deployment* elige **Deploy from a branch**, rama **main**, carpeta **/ (root)** y pulsa **Save**.
5. Espera uno o dos minutos. La app quedará en `https://TU_USUARIO.github.io/compendio-arcano/`. Ese es el enlace que puedes pasar a tus amigos.

## Instalarla en el móvil

- **Android (Chrome):** abre el enlace, pulsa el menú de los tres puntos y elige **Instalar aplicación** (o **Añadir a la pantalla de inicio**). Aparecerá con el icono y el nombre «Compendio Arcano».
- **iPhone (Safari):** abre el enlace en Safari, pulsa **Compartir** y elige **Añadir a pantalla de inicio**.

Tras la primera carga funciona sin conexión.

## Actualizar la app

1. Cambia lo que quieras en los archivos y súbelos al repositorio.
2. **Sube el número de versión de la caché** en `sw.js` (por ejemplo `compendio-arcano-v1.0.1`). Si no lo haces, los móviles seguirán mostrando la versión anterior.
3. Los usuarios verán la versión nueva la próxima vez que abran la app (a veces tras abrirla dos veces).

## Datos de los personajes

Las fichas se guardan **en el navegador de cada móvil** (no en un servidor). Si se borran los datos del navegador o se desinstala la app, se pierden. Usa **Exportar** para guardar una copia y **Importar** para recuperarla o pasarla a otro dispositivo.

## Probarla en tu ordenador

El service worker solo funciona con un servidor, no abriendo el archivo directamente:

```bash
cd compendio-arcano
python3 -m http.server 8000
```

Y abre http://localhost:8000.

## Limitaciones conocidas

- Los espacios de conjuro de Paladín, Explorador y Rabioso de sangre están hechos de memoria; verifícalos con tu libro (puedes corregir cualquier máximo a mano).
- No se suman solos los espacios de dominio del Clérigo, los de escuela del mago especialista ni los que dan objetos o dotes.
- Algunas descripciones están vacías porque la web de origen no las traía.
- Algunos conjuros marcados «xxx» en la web de origen no están cargados.
