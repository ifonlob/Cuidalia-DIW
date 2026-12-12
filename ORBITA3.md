# Órbita 3: maquetación de Cuidalia

## Enlaces

| Qué                       | Enlace                                                                                                                 |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Aplicación publicada      | [Enlace a la aplicación](https://ifonlob.github.io/Cuidalia-DIW/)                                                      |
| Página de componentes     | [Enlace a página de componentes](./componentes.html)                                                                   |
| Enlace a Mockups de Figma | [Enlace a Mockups](https://www.figma.com/design/F48oSLoyWxhvqBHM8RNxfD/Cuidalia?node-id=737-1697&t=nBFHwwXmihYI9Dcz-1) |

## Decisiones

**Alcance** En esta órbita decidí centrarme en el flujo de Coordinación, ya que en Figma tenía tres recorridos: Coordinación, Cuidador y Familiar, en donde cada uno tenía sus propias pantallas, navegación y tareas, por lo que en la práctica maquetar los tres era casi como hacer tres aplicaciones distintas. Para el tiempo de la órbita, la carga de trabajo habría sido enorme. Preferí dedicar ese tiempo a un solo flujo: acceso, resumen general, cuadrantes, ficha de usuario y asignación de turno.

**Sass** De la misma forma, organicé los parciales con ITCSS y usé `@layer` para fijar el orden de las capas. `main.scss` reúne los estilos que se compilan en `css/main.css`. Además de los parciales, usé mapas y bucles `@each` para convertir los tokens de Sass en variables CSS, y mixins para reutilizar los puntos de ruptura y el anillo de foco, en donde también es importante destacar que nombré los componentes y sus variantes siguiendo BEM.

**Del sistema al código.** Pasé la paleta a tokens primitivos y semánticos: por ejemplo, los botones usan `--action-primary` en vez de escribir el verde azulado directamente. Al llevar los estados al navegador vi que me faltaba un sitio común para definir el grosor del foco y la opacidad de los controles deshabilitados, así que los reuní en el mapa `$interaction`. También conecté los títulos a la escala fluida con `clamp()` y dejé las fuentes IBM Plex en archivos WOFF2 locales. Cabe destacar que he usado variables de componentes en español a diferencia de los tokens primitivos y semánticos, ya que estos siguen poseyendo los nombres originales definidos en Figma.

El cambio de diseño más visible respecto a Figma fue quitar la barra superior en tablet y escritorio, puesto que el desplegable repetía información del perfil de Coordinación que ya estaba en el lateral.Por lo que moví el buscador a la barra lateral completa para reunir la navegación y los controles en un mismo sitio y dar más coherencia visual al conjunto.Finalmente, en móvil mantuve una cabecera con la marca y el buscador porque ahí la navegación está abajo.

**Componentes.** En `componentes.html` reuní muestras de botones, campos, casillas, alertas, tarjetas, tablas y navegación.Asimismo, incluí variantes como el botón primario y secundario, el campo inválido y la casilla deshabilitada. También se pueden probar la cabecera móvil, la barra lateral compacta y el menú inferior sin cambiar el ancho de la ventana.

**Diseño adaptable.** Guardé los breakpoints en `scss/settings/_breakpoints.scss` en `rem`. Los elegí pensando en cuánto espacio le queda al contenido, porque Coordinación necesita poder consultar los mismos datos tanto desde un móvil como desde un ordenador, aunque su dispositivo principal sea un ordenador de escritorio al trabajar en oficina.

| Ancho de la ventana | Qué hice y por qué                                                                                                                                                                                       |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Menos de **425 px** | Puse la navegación abajo para dejar todo el ancho disponible a las tarjetas, filtros y formularios. A **360 px**, que era la referencia móvil de Figma, una barra lateral se llevaría demasiado espacio. |
| De **425 a 768 px** | Usé una barra lateral compacta. Los iconos ocupan menos que un menú con texto y dejan más espacio al contenido. Mantuve **768 px** en este tramo porque es el ancho de la tablet del mockup.             |
| Más de **768 px**   | Recuperé la barra lateral completa. Hay más espacio para identificar las secciones por su nombre y tener el perfil y el buscador a mano.                                                                 |

Los `@media` deciden qué navegación aparece. Para colocar el contenido uso `@container`, porque el `<main>` puede ser bastante más estrecho que la ventana. En el Resumen, los paneles se apilan hasta que el contenido alcanza **40 rem**. En Acceso, el logo y los espacios se compactan si la sección mide menos de **24 rem**. También adapté las dos tablas según su ancho, dado que en el cuadrante semanal se fija la columna de trabajadores al deslizar, y en la tabla de asignación las tres columnas caben sin desplazamiento lateral en móvil.

**Modo oscuro.** Usé `light-dark()` para cambiar los colores según el tema del sistema. Elegí un fondo oscuro sin llegar al negro puro y dejé las tarjetas y superficies elevadas algo más claras para que se distingan. También ajusté el verde azulado de la acción principal y el color del texto que va encima. Las transiciones son cortas y respeto `prefers-reduced-motion` para evitar el efecto de escala si la persona prefiere reducir el movimiento.

## Uso de IA y pendientes

Usé IA como apoyo para organizar Sass, resolver dudas de responsive, revisar la accesibilidad entre otros. Dejé el detalle de los cambios en `CHANGELOG.md`.

Lo que considero que me queda pendiente es comparar los nombres de tokens y las variantes con Figma y centralizar las sombras. Los recorridos de Familiar y Cuidador quedan fuera del alcance que elegí para esta órbita.
