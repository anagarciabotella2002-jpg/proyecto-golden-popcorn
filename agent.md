# Golden Popcorn

Golden Popcorn es una aplicación web dedicada al descubrimiento de películas y series de televisión, dirigida a personas interesadas en el cine y el entretenimiento.

Su objetivo es permitir a los usuarios descubrir novedades, explorar contenido por géneros, buscar películas y series, consultar información detallada sobre ellas y conocer las plataformas de streaming en las que están disponibles.

Golden Popcorn no es una plataforma de reproducción de contenido audiovisual, sino una plataforma de descubrimiento y consulta de información cinematográfica.

El proyecto comenzará desde cero y se desarrollará de forma incremental.

## Stack

### Frontend

- React.
- Vite.
- TypeScript.
- TailwindCSS.
- React Router DOM para la navegación entre páginas.

### Backend (fase futura)

- Node.js.
- Express.
- APIs REST.

### Base de datos (fase futura)

- MySQL.
- Prisma como ORM.

### Testing (fase futura)

- Vitest.

No instalar ni configurar tecnologías correspondientes a fases futuras hasta que se solicite expresamente.

## Comandos

Los comandos disponibles dependerán de la configuración actual del proyecto.

- `npm install` — Instalar dependencias.
- `npm run dev` — Ejecutar el proyecto en desarrollo.
- `npm run build` — Compilar para producción.
- `npm run preview` — Previsualizar la compilación.
- `npm run lint` — Revisar el código.

## Estado inicial del proyecto

El proyecto comienza completamente desde cero.

Inicialmente solo se dispone del logotipo de Golden Popcorn, ubicado dentro de la carpeta `medios/`.

No existen maquetas, interfaces previamente diseñadas ni funcionalidades implementadas.

La identidad visual se construirá tomando como referencia el logotipo y las preferencias de diseño indicadas en este documento.

## Estructura del proyecto

La estructura de referencia será:

```
GoldenPopcorn/
├── src/
│   ├── assets/
│   ├── components/
│   ├── pages/
│   ├── styles/
│   ├── App.tsx
│   └── main.tsx
├── public/
├── medios/
├── docs/
│   └── tareas/
└── AGENTS.md
```

Esta estructura es orientativa.

No crear todas las carpetas ni archivos de forma anticipada. Cada elemento deberá incorporarse cuando sea necesario para la tarea actual.

### src/pages/

Contendrá las páginas principales de la aplicación.

Cada página deberá crearse únicamente cuando se solicite su desarrollo.

### src/components/

Contendrá los componentes reutilizables de la aplicación, como el header, footer, buscador, menú de navegación y tarjetas de películas o series.

### src/assets/

Contendrá los recursos gráficos utilizados directamente por la aplicación.

### src/styles/

Contendrá los estilos globales y otros estilos compartidos cuando sean necesarios.

### medios/

Contiene los recursos originales del proyecto.

Inicialmente contiene el logotipo de Golden Popcorn.

El agente deberá revisar estos recursos antes de tomar decisiones relacionadas con la identidad visual.

No eliminar ni modificar los recursos originales sin autorización.

### docs/tareas/

Contendrá el historial cronológico de las tareas realizadas durante el desarrollo.

## Identidad visual

Golden Popcorn debe tener una estética cinematográfica, moderna, elegante y atractiva.

El diseño debe transmitir personalidad propia y estar inspirado en el mundo del cine y las series.

### Colores

La identidad visual estará basada principalmente en:

- Tonos granates.
- Rojos oscuros.
- Rojos intensos.
- Blancos.
- Tonos neutros y oscuros complementarios.

El agente deberá analizar el logotipo antes de definir la paleta definitiva.

Los colores deberán utilizarse de forma equilibrada, evitando una interfaz excesivamente saturada.

### Tipografías

Seleccionar tipografías modernas, elegantes y fáciles de leer, que encajen con la estética cinematográfica del proyecto.

Mantener una jerarquía visual clara entre títulos, subtítulos y textos.

### Diseño general

- Estética cinematográfica.
- Diseño moderno y profesional.
- Identidad visual propia.
- Buena distribución de los elementos.
- Espaciados equilibrados.
- Contraste adecuado entre textos y fondos.
- Animaciones y transiciones suaves cuando aporten valor.
- Diseño responsive para escritorio, tablet y móvil.
- Navegación intuitiva.
- Evitar diseños genéricos o que parezcan plantillas básicas.
- Evitar copiar directamente la identidad visual de otras plataformas.

El agente tendrá libertad creativa dentro de estas indicaciones, pero deberá consultar los cambios importantes de diseño antes de implementarlos.

## Página principal (Home)

La primera página que se desarrollará será la página principal de Golden Popcorn.

El objetivo inicial es establecer la identidad visual y la estructura general de la aplicación.

La página principal podrá incluir los siguientes elementos, que se desarrollarán progresivamente:

### Header

- Logotipo de Golden Popcorn.
- Menú de navegación.
- Buscador de películas y series.
- Acceso visual al perfil de usuario cuando se solicite.
- Diseño atractivo y coherente con la identidad visual.

### Menú de navegación

Posibles apartados:

- Inicio.
- Películas.
- Series.
- Novedades.
- Favoritos.

No crear las páginas correspondientes a estos apartados hasta que se solicite.

### Sección destacada

Una sección visualmente atractiva para destacar películas, series, estrenos o contenido recomendado.

Su diseño deberá integrarse con la estética general de la aplicación.

### Catálogo de películas y series

El contenido podrá organizarse mediante secciones como:

- Novedades.
- Tendencias.
- Películas populares.
- Series populares.
- Drama.
- Acción.
- Comedia.
- Romance.
- Terror.
- Suspense.
- Ciencia ficción.
- Animación.

Las películas y series deberán presentarse mediante tarjetas visuales reutilizables.

La distribución podrá realizarse mediante filas horizontales o carruseles cuando resulte adecuado.

No es necesario implementar todos los géneros ni todas las secciones desde el principio.

### Footer

El footer deberá mantener la identidad visual del proyecto.

Podrá contener:

- Logotipo.
- Información sobre Golden Popcorn.
- Enlaces de navegación.
- Información de contacto.
- Avisos legales.
- Copyright.

No implementar páginas legales ni funcionalidades adicionales hasta que se soliciten.

## Datos provisionales

Durante las primeras fases se podrán utilizar datos estáticos de ejemplo para construir y revisar las interfaces.

Estos datos deberán estar separados de los componentes visuales cuando resulte necesario.

No realizar conexiones con APIs externas ni con bases de datos hasta que se solicite expresamente.

No presentar los datos provisionales como información real o actualizada.

## Funcionalidades futuras

El proyecto podrá incorporar progresivamente:

- Búsqueda de películas y series.
- Filtrado por géneros.
- Consulta de novedades.
- Información detallada de películas y series.
- Reparto y actores.
- Sinopsis.
- Valoraciones.
- Tráilers.
- Plataformas de streaming disponibles.
- Inicio de sesión.
- Registro de usuarios.
- Perfil de usuario.
- Favoritos.
- Listas personalizadas.

Estas funcionalidades forman parte de la visión futura del proyecto.

No deben implementarse de forma anticipada.

## APIs

En el futuro podrán integrarse servicios externos relacionados con el cine y las series, como TMDB y servicios de disponibilidad de contenido en plataformas de streaming.

No realizar ninguna integración hasta que se solicite.

No incluir claves privadas de APIs en el código del frontend ni en el repositorio.

## Base de datos

La base de datos utilizada en el futuro será MySQL.

No crear bases de datos, tablas, modelos, migraciones ni conexiones hasta que se solicite expresamente.

## Principios

- Pensar antes de programar.
- Reutilizar componentes antes de crear nuevos.
- Mantener el código limpio.
- Evitar archivos excesivamente grandes.
- No complicar soluciones sencillas.
- Explicar las decisiones importantes.
- Mantener siempre una experiencia de usuario moderna y consistente.

## Convenciones

- Utilizar TypeScript.
- Utilizar camelCase para variables y funciones.
- Utilizar PascalCase para componentes de React.
- Mantener los componentes pequeños y comprensibles.
- Evitar duplicar código.
- Priorizar la legibilidad.
- Utilizar nombres descriptivos.
- Separar la lógica de la presentación cuando sea necesario.
- Comentar el código cuando ayude a comprenderlo.
- Mantener una estructura organizada.
- Validar las entradas del usuario cuando se implemente lógica.

## Dependencias

Instalar únicamente las dependencias necesarias para la tarea actual.

Antes de instalar una dependencia, indicar brevemente:

- Qué dependencia se necesita.
- Para qué se utilizará.
- Por qué es necesaria.

Esperar confirmación antes de instalar dependencias nuevas, salvo que su instalación ya haya sido autorizada.

No instalar librerías por anticipado.

Utilizar configuraciones compatibles con las versiones instaladas de las tecnologías.

## Desarrollo por fases

El proyecto se desarrollará progresivamente.

Cada tarea deberá limitarse exclusivamente a lo solicitado.

El orden inicial de desarrollo será:

1. Inicialización del proyecto.
2. Definición de la identidad visual.
3. Header y menú de navegación.
4. Buscador.
5. Sección destacada de la página principal.
6. Tarjetas de películas y series.
7. Secciones de contenido agrupadas por géneros.
8. Footer.
9. Revisión general y adaptación responsive de la página principal.

Este orden es orientativo y podrá modificarse según las indicaciones del usuario.

No comenzar una fase nueva sin autorización.

## Documentación de tareas

Después de completar cualquier tarea, el agente deberá documentar el trabajo realizado.

Cada tarea deberá registrarse en un nuevo archivo Markdown dentro de:

`docs/tareas/`

Los archivos deberán nombrarse siguiendo el formato:

`AAAA-MM-DD-nombre-de-la-tarea.md`

Ejemplos:

- `2026-12-10-inicializacion.md`
- `2026-12-10-identidad-visual.md`
- `2026-12-11-header.md`
- `2026-12-12-buscador.md`
- `2026-12-13-footer.md`

Si existen varias tareas con el mismo nombre y fecha, añadir un sufijo numérico para evitar sobrescribir documentos anteriores.

Cada documento deberá incluir:

```
# Nombre de la tarea

Fecha: AAAA-MM-DD

## Tarea realizada

Breve descripción de la tarea.

## Archivos creados o modificados

- archivo1
- archivo2

## Desarrollo

Explicación sencilla de cómo se ha realizado
la tarea.

## Comprobaciones

Indicar qué se ha comprobado y si existen
errores o aspectos pendientes.
```

La documentación deberá estar escrita en español, utilizando un lenguaje claro, sencillo y fácil de comprender.

No generar documentación excesivamente extensa.

Antes de comenzar una tarea, revisar la documentación anterior relacionada cuando exista.

## No hagas

- No implementar funcionalidades no solicitadas.
- No crear páginas por anticipado.
- No crear archivos vacíos innecesarios.
- No crear carpetas que todavía no se necesiten.
- No instalar dependencias innecesarias.
- No modificar archivos ajenos a la tarea actual.
- No cambiar la identidad visual sin autorización.
- No eliminar recursos originales.
- No complicar soluciones sencillas.
- No duplicar componentes o lógica.
- No incluir contraseñas ni claves privadas en el repositorio.
- No comenzar el backend ni la base de datos antes de que se solicite.
- No avanzar a la siguiente tarea sin autorización.

## Flujo de trabajo

### Antes de comenzar

1. Leer las instrucciones de AGENTS.md.
2. Analizar el estado actual del proyecto.
3. Revisar los recursos y la documentación relacionada.
4. Proponer un plan breve.
5. Indicar los archivos que será necesario crear o modificar.
6. Indicar las dependencias necesarias, si las hubiera.
7. Esperar confirmación.

### Durante el desarrollo

- Trabajar únicamente en la tarea solicitada.
- Mantener el código sencillo y organizado.
- Consultar las decisiones importantes.
- Preguntar si existe alguna duda relevante.
- No anticipar trabajo futuro.

### Al finalizar

- Comprobar que el proyecto funciona correctamente.
- Revisar los posibles errores.
- Explicar brevemente los cambios realizados.
- Indicar los archivos creados o modificados.
- Crear la documentación correspondiente en `docs/tareas/`.
- Esperar nuevas instrucciones.

## Objetivo final

Construir una aplicación web de cine y series con una identidad visual propia, una experiencia de usuario atractiva y una arquitectura sencilla, organizada y preparada para evolucionar.

Priorizar siempre la calidad del código, la coherencia visual y el desarrollo progresivo frente a la cantidad de funcionalidades implementadas.