# Frontend Mentor - Solución de Intro section with dropdown navigation

[English](./README.md) | **Español**

Esta es mi solución al [desafío Intro section with dropdown navigation de Frontend Mentor](https://www.frontendmentor.io/challenges). Los desafíos de Frontend Mentor ayudan a mejorar tus habilidades de programación construyendo proyectos realistas.

![Vista previa del diseño del desafío Intro section with dropdown navigation](public/images/preview.jpg)

## Tabla de contenidos

- [Resumen](#resumen)
  - [El desafío](#el-desafío)
  - [Funcionalidades](#funcionalidades)
  - [Enlaces](#enlaces)
- [Mi proceso](#mi-proceso)
  - [Construido con](#construido-con)
  - [Estructura del proyecto](#estructura-del-proyecto)
  - [Lo que aprendí](#lo-que-aprendí)
  - [Desarrollo futuro](#desarrollo-futuro)
- [Primeros pasos](#primeros-pasos)
- [Autor](#autor)

## Resumen

### El desafío

Los usuarios deben poder:

- Ver los menús desplegables correspondientes en desktop y mobile al interactuar con los enlaces de navegación
- Ver el diseño óptimo del contenido según el tamaño de pantalla de su dispositivo
- Ver los estados hover de todos los elementos interactivos de la página

### Funcionalidades

- **Layout responsive del hero:** un único marcado semántico que apila la ilustración sobre el texto en mobile y coloca el texto a la izquierda en desktop.
- **Navegación desktop:** menús desplegables flotantes para _Features_ y _Company_, alineados según el diseño. Solo un desplegable está abierto a la vez, y se cierra al hacer clic afuera, con `Escape` o al seleccionar un enlace.
- **Menú mobile:** panel lateral deslizante con overlay oscurecido, submenús tipo acordeón y bloqueo del scroll del body mientras está abierto. Se cierra automáticamente si el viewport crece hasta el tamaño desktop.
- **Estados hover y cursor** en todos los elementos interactivos.
- **Accesible por defecto:** `aria-expanded` y `aria-controls` en cada toggle, un `nav` con etiqueta, un elemento `picture` que cambia la imagen del hero según el breakpoint y paneles ocultos fuera del orden de tabulación.

### Enlaces

- URL de la solución: [https://github.com/coronelhernan/frontend-mentor-intro-section-dropdown-navigation](https://github.com/coronelhernan/frontend-mentor-intro-section-dropdown-navigation)
- URL del sitio en vivo: [https://intro-section-dropdown-navigation-xi.vercel.app/](https://intro-section-dropdown-navigation-xi.vercel.app/)

## Mi proceso

### Construido con

- Marcado semántico HTML5
- [React 19](https://react.dev/) - Librería de JS
- [Vite](https://vite.dev/) - Herramienta de build y servidor de desarrollo
- [Tailwind CSS 4](https://tailwindcss.com/) - Framework CSS basado en utilidades, configurado con tokens de diseño mediante `@theme`
- Flujo de trabajo mobile-first
- Flexbox
- [pnpm](https://pnpm.io/) - Gestor de paquetes
- Desplegado en [Vercel](https://vercel.com/)

### Estructura del proyecto

```text
src/
├── components/
│   ├── Layout.jsx      # Estructura de la página: header + main
│   ├── Header.jsx      # Logo + navbar
│   ├── Navbar.jsx      # Toggle mobile, estado y efectos secundarios
│   ├── Menu.jsx        # Panel lateral mobile con submenús tipo acordeón
│   ├── DesktopNav.jsx  # Enlaces desktop, desplegables, Login y Register
│   └── Hero.jsx        # Sección de introducción
├── data/
│   └── navigation.js   # Única fuente de verdad de los enlaces de navegación
├── App.css             # Importación de Tailwind y tokens del tema
├── App.jsx
└── main.jsx
```

### Lo que aprendí

**1. Un solo marcado, dos layouts.** En lugar de duplicar el hero para mobile y desktop, el DOM mantiene un único orden (primero el texto, después la ilustración) y solo cambia la dirección del flex. Así el `h1` queda primero para los lectores de pantalla y el SEO.

```jsx
<section className="flex flex-col-reverse lg:flex-row lg:items-start">
  <div>{/* text */}</div>
  <figure>{/* illustration */}</figure>
</section>
```

**2. Elegir el elemento semántico correcto.** `article` es para contenido autocontenido y `aside` para contenido tangencial, por lo que ninguno encajaba en el hero. Una `section` etiquetada por su encabezado, más un `figure` con un `picture` para la imagen con dirección de arte, describe el contenido con mayor fidelidad.

```jsx
<picture>
  <source media="(min-width: 1024px)" srcSet="/images/image-hero-desktop.png" />
  <img src="/images/image-hero-mobile.png" alt="..." />
</picture>
```

**3. Tailwind 4 cambió el cursor por defecto de los botones.** Los botones ya no traen `cursor: pointer` de fábrica, así que lo restauré con una única regla base en lugar de repetir una utilidad en cada botón.

```css
@layer base {
  button:not(:disabled),
  [role="button"]:not(:disabled) {
    cursor: pointer;
  }
}
```

**4. Datos de navegación reutilizables.** Tanto el menú mobile como la navbar desktop se renderizan desde el mismo archivo `navigation.js`, por lo que agregar un enlace o un ítem de un desplegable es un cambio de una sola línea.

**5. Patrones de divulgación accesibles.** Los desplegables y el toggle mobile usan `aria-expanded` y `aria-controls`, se cierran con `Escape` y limpian sus event listeners en `useEffect`. El panel mobile cerrado usa `invisible`, de modo que sus enlaces nunca reciben el foco mientras está oculto.

### Desarrollo futuro

- Agregar navegación con las flechas del teclado dentro de los desplegables
- Atrapar el foco dentro del menú mobile mientras está abierto
- Animar los desplegables al abrirse y cerrarse
- Agregar tests unitarios para el comportamiento del menú

## Primeros pasos

1. Clona el repositorio

   ```bash
   git clone https://github.com/coronelhernan/frontend-mentor-intro-section-dropdown-navigation.git
   cd frontend-mentor-intro-section-dropdown-navigation
   ```

2. Instala las dependencias

   ```bash
   pnpm install
   ```

3. Inicia el servidor de desarrollo

   ```bash
   pnpm dev
   ```

   La aplicación estará disponible en `http://localhost:5173`.

4. Genera el build de producción

   ```bash
   pnpm build
   ```

## Autor

- GitHub - [@coronelhernan](https://github.com/coronelhernan)
- Frontend Mentor - Agrega aquí el enlace a tu perfil de Frontend Mentor
