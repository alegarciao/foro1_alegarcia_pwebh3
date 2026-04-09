# Plan de Implementacion MVP - Sitio de Tipografias / Lettering

## 1. Objetivo

Construir un MVP local inspirado en un sitio de lettering/tipografias como referencia visual, enfocado en mostrar trabajos, organizarlos por categorias y permitir una gestion basica del contenido sin backend ni base de datos.

El sistema funcionara unicamente en frontend con:

- HTML
- CSS
- JavaScript
- jQuery
- Bootstrap
- localStorage

## 2. Alcance del MVP

El MVP debe resolver estas necesidades minimas:

- Mostrar una pagina principal con hero, presentacion y galeria de piezas.
- Visualizar una lista de proyectos o piezas tipograficas.
- Filtrar piezas por categoria, estilo o etiqueta.
- Ver el detalle de una pieza.
- Guardar piezas destacadas, favoritas o marcadas por el usuario usando `localStorage`.
- Administrar contenido localmente desde una vista simple de gestion.
- Persistir datos entre recargas del navegador sin usar backend.

## 3. Objetivos funcionales

### Publico

- Ver portada del sitio.
- Navegar por una galeria de trabajos.
- Filtrar por categorias.
- Buscar por nombre o etiqueta.
- Ver detalle de cada pieza.
- Marcar favoritas.

### Gestion local

- Crear una nueva pieza.
- Editar una pieza existente.
- Eliminar una pieza.
- Cambiar estado de destacada.
- Cargar datos iniciales por defecto si `localStorage` esta vacio.

## 4. No alcance en esta fase

Para mantener el MVP simple, no se implementara:

- Backend
- Base de datos
- Login real
- Subida real de imagenes al servidor
- Panel multiusuario
- SEO avanzado
- Integracion con pagos o e-commerce

## 5. Propuesta de modulos

### Modulo 1. Landing / Home

Debe incluir:

- Navbar
- Hero principal con enfoque visual
- Seccion de piezas destacadas
- Seccion de categorias
- Llamado a explorar la galeria

### Modulo 2. Galeria

Debe incluir:

- Grid responsive de piezas
- Tarjetas con imagen, titulo, categoria y tags
- Filtros por categoria
- Buscador por texto
- Orden basico por nombre o recientes

### Modulo 3. Detalle de pieza

Debe incluir:

- Imagen principal
- Nombre de la obra
- Descripcion
- Tecnica o estilo
- Tags
- Boton para marcar como favorita

### Modulo 4. Favoritos

Debe incluir:

- Listado de piezas favoritas
- Opcion para quitar favoritos
- Persistencia en `localStorage`

### Modulo 5. Panel local de administracion

Debe incluir:

- Formulario para agregar piezas
- Edicion de piezas existentes
- Eliminacion de piezas
- Vista de tabla o cards administrativas
- Guardado automatico en `localStorage`

## 6. Estructura sugerida del proyecto

```text
/
├── index.html
├── galeria.html
├── detalle.html
├── favoritos.html
├── admin.html
├── assets/
│   ├── css/
│   │   ├── bootstrap.min.css
│   │   └── styles.css
│   ├── js/
│   │   ├── jquery.min.js
│   │   ├── bootstrap.bundle.min.js
│   │   ├── storage.js
│   │   ├── data.js
│   │   ├── ui.js
│   │   ├── gallery.js
│   │   ├── detail.js
│   │   ├── favorites.js
│   │   └── admin.js
│   └── img/
│       └── samples/
└── docs/
    └── plan-implementacion-mvp-lettering.md
```

## 7. Modelo de datos local

Se recomienda guardar toda la informacion en `localStorage` usando llaves separadas.

### Claves sugeridas

- `lettering_items`
- `lettering_favorites`
- `lettering_settings`

### Estructura sugerida para una pieza

```json
{
  "id": "item-001",
  "title": "Lettering Editorial",
  "slug": "lettering-editorial",
  "category": "Editorial",
  "style": "Brush Script",
  "description": "Pieza tipografica para portada y promocion.",
  "image": "assets/img/samples/sample-1.jpg",
  "tags": ["brush", "poster", "display"],
  "featured": true,
  "createdAt": "2026-04-02T10:00:00"
}
```

### Estructura de favoritos

```json
["item-001", "item-003"]
```

## 8. Estrategia de persistencia

### Inicializacion

- Al cargar la aplicacion, revisar si existe `lettering_items`.
- Si no existe, insertar un dataset inicial definido en `data.js`.

### Lectura

- Centralizar lectura/escritura en `storage.js`.
- Crear funciones como:
  - `getItems()`
  - `saveItems(items)`
  - `getFavorites()`
  - `toggleFavorite(id)`

### Ventajas

- Menor acoplamiento entre pantallas
- Facil mantenimiento
- Facil migracion futura a API o base de datos

## 9. Flujo de pantallas

### Home

- Presenta identidad visual del sitio
- Muestra piezas destacadas
- Dirige a galeria

### Galeria

- Lista todas las piezas
- Aplica filtros y busqueda
- Entra al detalle

### Detalle

- Muestra informacion completa
- Permite agregar o quitar favorito

### Favoritos

- Muestra solo piezas favoritas

### Admin

- Gestiona CRUD local de piezas

## 10. Tecnologias y responsabilidades

### HTML

- Estructura semantica de paginas
- Secciones reutilizables

### CSS

- Personalizacion visual
- Estilo inspirado en un portafolio de lettering
- Responsive design

### Bootstrap

- Grid
- Navbar
- Formularios
- Modales o alerts
- Utilidades responsive

### jQuery

- Manejo de eventos
- Renderizado dinamico simple
- Manipulacion del DOM
- Formularios CRUD

### JavaScript

- Logica de negocio
- Persistencia local
- Filtros, favoritos y navegacion de detalle

## 11. Fases de implementacion

### Fase 1. Base del proyecto

- Crear estructura de carpetas
- Integrar Bootstrap y jQuery
- Crear `styles.css`
- Crear layout base con navbar y footer

### Fase 2. Dataset y almacenamiento

- Definir dataset inicial en `data.js`
- Implementar utilidades de `localStorage` en `storage.js`
- Crear funcion de inicializacion

### Fase 3. Home y galeria

- Diseñar home inicial
- Construir tarjetas de piezas
- Renderizar items dinamicamente
- Implementar filtros y buscador

### Fase 4. Detalle y favoritos

- Crear vista de detalle por `id` o `slug`
- Guardar favoritos en `localStorage`
- Mostrar favoritos persistentes

### Fase 5. Panel admin local

- Crear formulario de alta y edicion
- Implementar eliminacion
- Refrescar lista en tiempo real

### Fase 6. Ajustes finales

- Mejorar responsive
- Validaciones basicas
- Empty states
- Mensajes de confirmacion
- Pruebas manuales

## 12. Historias de usuario minimas

- Como visitante, quiero ver una galeria de lettering para explorar trabajos.
- Como visitante, quiero filtrar piezas por categoria para encontrar estilos rapidamente.
- Como visitante, quiero ver el detalle de una obra para revisar informacion completa.
- Como visitante, quiero guardar favoritas para revisarlas luego.
- Como administrador local, quiero agregar y editar piezas sin depender de internet ni backend.

## 13. Criterios de aceptacion del MVP

- El sitio funciona localmente abriendo `index.html`.
- Los datos se cargan desde `localStorage`.
- Si no hay datos previos, se inicializa contenido por defecto.
- La galeria permite filtrar y buscar.
- El detalle muestra informacion de una pieza seleccionada.
- Favoritos persisten al recargar la pagina.
- El panel admin permite crear, editar y eliminar piezas.
- El sitio es usable en desktop y mobile.

## 14. Riesgos y mitigaciones

### Riesgo 1. Limites de localStorage

Mitigacion:

- Guardar solo metadata y rutas locales de imagen
- Evitar almacenar imagenes en base64 en esta fase

### Riesgo 2. Complejidad de varias paginas sin backend

Mitigacion:

- Centralizar utilidades en archivos JS comunes
- Usar parametros por query string para detalle

### Riesgo 3. Inconsistencia visual

Mitigacion:

- Definir paleta, tipografias y componentes reutilizables desde el inicio

## 15. Recomendaciones de UI para el MVP

- Estetica editorial y artesanal
- Uso fuerte de imagenes de piezas
- Tarjetas amplias con foco visual
- Tipografia protagonista
- Espaciado generoso y grid limpio
- Version mobile con cards apiladas

## 16. Roadmap posterior al MVP

Una vez validado el MVP, se puede evolucionar hacia:

- Carga de imagenes real
- Exportacion e importacion de JSON
- Modo oscuro
- Categorias dinamicas
- Paginacion
- Integracion con backend
- Panel autenticado

## 17. Entregables sugeridos

- Maquetacion base del sitio
- Dataset inicial de ejemplo
- CRUD local funcional
- Sistema de favoritos
- Documento de uso local

## 18. Supuestos de este plan

- El proyecto se ejecutara localmente en navegador.
- Las imagenes del MVP seran archivos locales o placeholders.
- La administracion sera solo para pruebas o uso individual.
- La prioridad es validar experiencia y flujo, no escalabilidad.

