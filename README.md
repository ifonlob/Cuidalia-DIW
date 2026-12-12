# CUIDALIA - Plataforma de coordinación de cuidados a domicilio

CUIDALIA es una propuesta de plataforma web pensada para facilitar la organización de los servicios de ayuda a domicilio y mejorar la comunicación entre coordinadores, cuidadores y familiares.

La idea surge de los problemas detectados durante la investigación: horarios repartidos en hojas de cálculo, cambios de última hora difíciles de gestionar e información de las personas mayores distribuida entre WhatsApp, llamadas y documentos en papel.

El objetivo es reunir la información importante en un mismo lugar y ayudar a que cada persona encuentre lo que necesita según su papel. Por lo que, la propuesta prioriza una coordinación más sencilla, la consulta de la información de cada usuario y la búsqueda de sustitutos cuando se producen ausencias imprevistas.

## Enlace a Github Pages del proyecto

[Github Pages](https://ifonlob.github.io/Cuidalia-DIW/)

[Órbita 3: Maquetar para dar forma](./ORBITA3.md)

[Catálogo de componentes](./componentes.html)

## Interactividad con JavaScript

La maqueta incluye una capa sencilla de JavaScript vanilla (`js/`) para poder recorrer el flujo principal de Coordinación:

- En **Iniciar sesión**, el botón de credenciales muestra un aviso durante 3 segundos. Es una simulación: no se envía ningún mensaje real.
- En **Resumen general**, la fecha se genera con el dispositivo y el buscador filtra los turnos visibles.
- En **Cuadrantes**, se pueden combinar semana, trabajador, usuaria y texto. Las semanas anterior y siguiente muestran un estado vacío porque solo hay datos ficticios para la semana actual.
- En **Asignar turno**, se selecciona un candidato, se confirma la asignación simulada y el resultado se muestra una vez al volver a Cuadrantes. Esta acción no actualiza realmente el cuadrante.
- El menú móvil «Más» se puede cerrar con `Escape`.

Para comprobarlo, compila Sass con `npm run saasC`, abre la aplicación publicada o sirve el repositorio con cualquier servidor estático y recorre: acceso → resumen → cuadrantes → asignar turno → cuadrantes.

## Evidencias del proyecto — FigJam

En el siguiente tablero se recoge la investigación y el trabajo realizado durante la Órbita 1.

[**Abrir el tablero completo de FigJam**](<https://www.figma.com/board/bmj5okPQBjTse368s8NVrZ/Ideas-proyecto-DIW?node-id=77-987&t=519FI3YClUYGlSZD-4](https://www.figma.com/board/bmj5okPQBjTse368s8NVrZ/Ideas-proyecto-DIW?node-id=0-1&t=6MBUw1w4ecGgYKDG-1)>)

### 1. Hipótesis inicial

Punto de partida del proyecto, formulado antes de realizar la investigación.

- [Hipótesis inicial](https://www.figma.com/board/bmj5okPQBjTse368s8NVrZ/Ideas-proyecto-DIW?node-id=74-802&t=JC7ScCCstzei9Ztl-4)

### 2. Análisis de referentes

Análisis de otras soluciones del sector para comparar cómo organizan la información y qué aprendizajes pueden aplicarse a CUIDALIA.

- [Análisis de Gesad, CIBERSAD y Birdie](https://www.figma.com/board/bmj5okPQBjTse368s8NVrZ/Ideas-proyecto-DIW?node-id=86-723&t=hH7MmTVuT3WUBFyF-4)

### 3. Entrevistas e investigación

Preguntas y respuestas recogidas durante las entrevistas, identificadas mediante códigos anónimos, junto con el registro del consentimiento de los participantes.

- [P1 - Coordinación](https://www.figma.com/board/bmj5okPQBjTse368s8NVrZ/Ideas-proyecto-DIW?node-id=114-670&t=zbrscIB1Wa5q8TIP-4)
- [P2 - Familiar](https://www.figma.com/board/bmj5okPQBjTse368s8NVrZ/Ideas-proyecto-DIW?node-id=114-674&t=zbrscIB1Wa5q8TIP-4)
- [P3 - Cuidador/a](https://www.figma.com/board/bmj5okPQBjTse368s8NVrZ/Ideas-proyecto-DIW?node-id=114-675&t=zbrscIB1Wa5q8TIP-4)

### 4. Personas usuarias

Fichas que resumen el contexto de uso, las necesidades, los objetivos y las frustraciones de los tres perfiles identificados. Se distingue la persona principal de las personas secundarias.

- [Persona principal — Coordinador/a](https://www.figma.com/board/bmj5okPQBjTse368s8NVrZ/Ideas-proyecto-DIW?node-id=77-987&t=519FI3YClUYGlSZD-4)
- [Persona secundaria — Familiar](https://www.figma.com/board/bmj5okPQBjTse368s8NVrZ/Ideas-proyecto-DIW?node-id=78-1519&t=519FI3YClUYGlSZD-4)
- [Persona secundaria — Cuidador/a](https://www.figma.com/board/bmj5okPQBjTse368s8NVrZ/Ideas-proyecto-DIW?node-id=79-1705&t=519FI3YClUYGlSZD-4)

### 5. MVP y user flow

Definición de las funcionalidades que entran en la primera versión y de las que quedan fuera, con la justificación de las decisiones tomadas. Incluye el recorrido principal y los casos límite previstos.

- [MVP: funcionalidades incluidas y descartadas](https://www.figma.com/board/bmj5okPQBjTse368s8NVrZ/Ideas-proyecto-DIW?node-id=94-668&t=zbrscIB1Wa5q8TIP-4)
- [User flow principal y casos límite](https://www.figma.com/board/bmj5okPQBjTse368s8NVrZ/Ideas-proyecto-DIW?node-id=31-425&t=zbrscIB1Wa5q8TIP-4)

### 6. Sitemap

Estructura de las pantallas y contenidos de la aplicación, organizada según las necesidades de los perfiles y el alcance definido para el MVP (el camino en rosa)

- [Sitemap Coordinador/a](https://www.figma.com/board/bmj5okPQBjTse368s8NVrZ/Ideas-proyecto-DIW?node-id=39-3832&t=zbrscIB1Wa5q8TIP-4)
- [Sitemap Familiar](https://www.figma.com/board/bmj5okPQBjTse368s8NVrZ/Ideas-proyecto-DIW?node-id=39-4055&t=zbrscIB1Wa5q8TIP-4)
- [Sitemap Trabajador](https://www.figma.com/board/bmj5okPQBjTse368s8NVrZ/Ideas-proyecto-DIW?node-id=39-4207&t=zbrscIB1Wa5q8TIP-4)

### 7. Wireframes

Los wireframes de CUIDALIA representan la estructura básica de las pantallas y la organización de sus elementos antes de aplicar el diseño visual definitivo. Se han planteado en baja fidelidad y en escala de grises, teniendo en cuenta las necesidades de cada perfil, las funcionalidades del MVP y el recorrido definido en el user flow. El objetivo es comprobar que la navegación sea clara, que la información esté bien organizada y que cada usuario pueda realizar sus tareas principales de forma sencilla.

- [Enlace a los wireframes](https://www.figma.com/design/F48oSLoyWxhvqBHM8RNxfD/Wireframes-Plataforma-Ayuda-a-Domicilio?node-id=4-6&t=tb9f0dhNhWKIGnoM-1)

### 8. Brief del proyecto

El brief reúne el problema detectado, el alcance del MVP, las personas, los criterios de éxito y las restricciones que orientarán el desarrollo de CUIDALIA.

- [Consultar BRIEF.md](./BRIEF.md)

### 9. Órbita 2 (Mockups)

En este apartado se han desarrollado los Mockups de la aplicación a partir del rediseño de los wireframes realizados en la primera órbita

- [Consultar ORBITA2.md](./ORBITA2.md)
