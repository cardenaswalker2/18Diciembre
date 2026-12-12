# Navidad Ajover Darnel 2026
## «Un año de recuerdos, una Navidad de esperanza»
### Experiencia digital emocional e interactiva · 18 de diciembre de 2026

Experiencia web editorial, cálida y mobile-first diseñada para compartirse mediante código QR durante la celebración de las novenas navideñas de Ajover Darnel.

---

## Estructura del proyecto

```text
18Anita/
├── index.html
├── css/
│   ├── styles.css
│   ├── animations.css
│   └── responsive.css
├── js/
│   ├── main.js
│   ├── music.js
│   ├── animations.js
│   ├── notes.js
│   └── note-export.js
├── assets/
│   ├── images/
│   │   ├── infancia-recuerdos.jpg
│   │   ├── paso-del-tiempo.jpg
│   │   ├── agradecimiento-hogar.jpg
│   │   └── cierre-arbol-navidad.jpg
│   └── audio/
│       └── (colocar aquí navidad.mp3)
├── .gitignore
└── README.md
```

---

## 1. Cómo ejecutar el proyecto localmente

Debido a que el proyecto usa módulos ES6 (`<script type="module">`), debe abrirse a través de un servidor web local (no directamente con doble clic sobre `file://`).

Opciones rápidas:

- **Python (incluido en la mayoría de sistemas):**
  ```bash
  python -m http.server 8080
  ```
  Luego abre `http://localhost:8080` en tu navegador.

- **Node.js:**
  ```bash
  npx serve .
  ```

- **VS Code:** Usa la extensión *Live Server* haciendo clic derecho en `index.html` → *Open with Live Server*.

---

## 2. Cómo incorporar la pista musical autorizada

1. Consigue una pista instrumental navideña suave (piano ambiental o melodía cinematográfica tranquila) con licencia de uso y distribución autorizada o de dominio público.
2. Renombra el archivo a `navidad.mp3`.
3. Colócalo dentro de la carpeta:
   `assets/audio/navidad.mp3`
4. La página está configurada para reproducir `assets/audio/navidad.mp3` automáticamente al pulsar **«ABRIR MI CARTA»** a un volumen moderado (`35%`).
5. Si el archivo `navidad.mp3` aún no se ha agregado, la página activa un acompañamiento ambiental suave de respaldo generado por Web Audio API para no interrumpir la experiencia ni mostrar errores.

---

## 3. Cómo sustituir imágenes

Las imágenes editoriales se encuentran en `assets/images/`:

- `infancia-recuerdos.jpg` (Escena 2: Infancia)
- `paso-del-tiempo.jpg` (Escena 3: El paso del tiempo)
- `agradecimiento-hogar.jpg` (Escena 5: Agradecimiento)
- `cierre-arbol-navidad.jpg` (Escena 8: Cierre final)

Para reemplazar cualquiera de ellas, guarda la nueva imagen optimizada (JPG o WebP) con el mismo nombre o actualiza el atributo `src` correspondiente en `index.html`.

---

## 4. Cómo incorporar el logotipo oficial de Ajover Darnel

Actualmente la marca se presenta con una composición tipográfica elegante (`AJOVER DARNEL`) en la bienvenida, la carta institucional y el cierre final.

Si deseas incluir el logotipo oficial en formato SVG o PNG transparente:

1. Guarda el archivo oficial en `assets/images/logo-ajover-darnel.png` (o `.svg`).
2. En `index.html`, reemplaza o acompaña los bloques `.brand-eyebrow`, `.brand-monogram` y `.finale-brand` con:
   ```html
   <img src="assets/images/logo-ajover-darnel.svg" alt="Ajover Darnel" class="brand-logo" />
   ```
3. Ajusta `max-height` en `css/styles.css` manteniendo `width: auto` para no deformar su identidad visual.

---

## 5. Cómo publicar el proyecto (GitHub Pages o Netlify)

### Opción A: Netlify (la más rápida)
1. Ingresa a [netlify.com](https://www.netlify.com/) e inicia sesión.
2. Arrastra la carpeta completa del proyecto (`18Anita/`) al panel **Sites → Add new site → Deploy manually**.
3. En segundos tendrás una URL pública HTTPS lista para compartir.

### Opción B: GitHub Pages
1. Crea un repositorio en GitHub y sube todos los archivos del proyecto.
2. Ve a **Settings → Pages**.
3. En **Source**, selecciona la rama `main` y la carpeta `/ (root)` y guarda.
4. Espera 1-2 minutos hasta que GitHub publique tu enlace.

---

## 6. Obtener el enlace público

Una vez desplegado en Netlify o GitHub Pages, copia la URL pública final (por ejemplo, `https://tu-sitio.netlify.app/` o `https://tu-usuario.github.io/navidad-ajover-darnel/`). Verifica abriéndola desde un celular con datos móviles que `index.html` cargue directo sin pedir permisos ni inicio de sesión.

---

## 7. Generar el código QR

1. Con la URL pública ya verificada, utiliza un generador de códigos QR confiable que genere enlace directo (sin redirecciones publicitarias ni caducidad), por ejemplo:
   - Generador QR integrado de Chrome/Edge (clic derecho en la página publicada → *Crear código QR para esta página*).
   - O herramientas como QR Code Monkey / Canva descargando en formato **SVG** o **PNG de alta resolución** para impresión.
2. Imprime el código QR en el material de las novenas del **18 de diciembre de 2026** y realiza una prueba de escaneo real con cámaras de Android y iPhone antes de la impresión final.
