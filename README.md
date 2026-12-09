# Punto Nutritivo v2

Aplicación web desarrollada con React para la reserva y gestión administrativa de mesas del restaurante Punto Nutritivo.

Esta segunda versión amplía el proyecto original mediante gestión global del estado, consulta pública de reservas, búsqueda y filtros administrativos, estadísticas, integración meteorológica, autenticación administrativa mejorada, optimización de rendimiento, pruebas automatizadas y despliegue continuo.

## Aplicación publicada

[Punto Nutritivo v2 en Vercel](https://punto-nutritivo-v2.vercel.app/)

## Repositorio

[Repositorio de Punto Nutritivo v2 en GitHub](https://github.com/Marcelobrde/punto-nutritivo-v2)

## Funcionalidades públicas

La aplicación permite a los clientes:

- Consultar la información general del restaurante.
- Seleccionar una fecha futura para la reserva.
- Indicar una cantidad de entre 1 y 8 personas.
- Consultar horarios disponibles.
- Obtener automáticamente una mesa compatible.
- Consultar el pronóstico meteorológico para la fecha elegida.
- Registrar sus datos personales.
- Recibir un código de reserva.
- Visualizar la mesa, fecha, hora y clima previsto.
- Consultar posteriormente el estado de la reserva mediante su código.

## Funcionalidades administrativas

El administrador puede:

- Iniciar y cerrar sesión.
- Acceder a rutas protegidas.
- Visualizar reservas en un calendario mensual.
- Consultar un resumen mensual por estado.
- Crear reservas desde el panel administrativo.
- Editar reservas pendientes.
- Marcar reservas como cumplidas.
- Cancelar reservas.
- Eliminar registros creados por error.
- Buscar reservas por código, nombre o DNI.
- Filtrar reservas por estado.
- Consultar estadísticas generales.
- Identificar el horario más solicitado.
- Identificar el tamaño de grupo más frecuente.
- Consultar la tasa de cumplimiento.

## Credenciales de demostración

- **Usuario:** `admin`
- **Contraseña:** `12345`

El usuario y la contraseña se validan mediante hashes SHA-256 almacenados en la aplicación. Las credenciales no se conservan directamente en texto plano dentro del archivo de configuración.

> La autenticación es una simulación académica ejecutada en el frontend. En una aplicación real, la validación debe realizarse mediante un backend seguro.

## Reglas de negocio

### Capacidad de las mesas

- De 1 a 2 personas: mesa con capacidad para 2.
- De 3 a 4 personas: mesa con capacidad para 4.
- De 5 a 6 personas: mesa con capacidad para 6.
- De 7 a 8 personas: mesa con capacidad para 8.

### Horarios

El restaurante atiende de 13:00 a 21:00.

Los horarios disponibles para iniciar una reserva son:

- 13:00
- 14:00
- 15:00
- 16:00
- 17:00
- 18:00
- 19:00

Cada reserva dura 2 horas. La última reserva comienza a las 19:00 y finaliza a las 21:00.

### Disponibilidad

El sistema calcula la disponibilidad considerando:

- La fecha seleccionada.
- La cantidad de personas.
- La capacidad de las mesas.
- Las reservas pendientes existentes.
- La duración de las reservas.
- El solapamiento de horarios.
- La exclusión de la propia reserva durante una edición.

Las reservas cumplidas y canceladas no bloquean mesas ni horarios.

### Restricción de fechas

Las reservas pueden registrarse a partir del día siguiente. No se admiten fechas anteriores ni reservas para el mismo día.

### Estados

Una reserva puede encontrarse en uno de estos estados:

- `pendiente`: está activa y bloquea una mesa.
- `cumplida`: fue atendida y permanece en el historial.
- `cancelada`: fue anulada y permanece en el historial.

La acción **Eliminar** borra definitivamente un registro.

## Pronóstico meteorológico

La aplicación consume la API de Open-Meteo para mostrar información meteorológica de Lima:

- Condición meteorológica.
- Temperatura mínima.
- Temperatura máxima.
- Probabilidad de precipitación.

La solicitud se actualiza cuando cambia la fecha seleccionada.

Si el pronóstico no está disponible o la API presenta un error, el usuario puede continuar con la reserva. El clima funciona como información complementaria y no como una condición obligatoria.

## Persistencia de datos

Las reservas se guardan en `localStorage` con la clave:

`reservas_punto_nutritivo`

La sesión administrativa se guarda en `sessionStorage`.

### Consideraciones sobre la persistencia

- Los datos permanecen al recargar la página.
- Las reservas son independientes para cada navegador y dominio.
- Las reservas de `localhost` no se transfieren a Vercel.
- Las reservas no se sincronizan entre dispositivos.
- Borrar los datos del navegador elimina las reservas almacenadas.
- Vercel publica la aplicación, pero no funciona como base de datos.

## Gestión del estado

La versión 2 utiliza:

- `useState` para estados locales de formularios, filtros, selección y modales.
- `useEffect` para sincronización con sistemas externos y solicitudes meteorológicas.
- `useContext` para compartir reservas y operaciones globales.
- `useMemo` para horarios, filtros y estadísticas derivadas.
- `useCallback` para conservar referencias de controladores.
- `React.memo` para evitar renderizados innecesarios.

También se incorporaron los hooks personalizados:

- `useReservations`
- `useWeather`

## Arquitectura y componentes escalables

El proyecto utiliza una estructura híbrida que combina la organización por tipo de archivo con la agrupación de componentes por funcionalidad.

Los componentes se encuentran organizados en cuatro áreas principales:

- `admin`: calendario, filtros, listados, resúmenes y modales administrativos.
- `reservations`: formulario, disponibilidad, datos personales, confirmación y consulta de reservas.
- `statistics`: tarjetas y barras reutilizables para la presentación de métricas.
- `weather`: presentación de los estados del pronóstico meteorológico.

`ReservationForm` actúa como componente coordinador. Mantiene el estado y la lógica principal, pero delega la presentación en componentes especializados:

- `ReservationAvailability`: muestra la disponibilidad y los horarios.
- `ReservationDetailsFields`: representa la fecha, el pronóstico, la cantidad de personas y la hora.
- `CustomerFields`: representa los datos personales.
- `ReservationSubmit`: muestra el botón de envío y la información de tolerancia.
- `ReservationModal`: presenta la confirmación de una reserva pública.

Esta separación reduce la duplicación, facilita la lectura del código y permite modificar cada sección con menor impacto sobre el resto del formulario.

La arquitectura también separa:

- Páginas.
- Componentes.
- Contexto global.
- Hooks personalizados.
- Servicios.
- Datos estáticos.
- Utilidades.
- Pruebas automatizadas.

Los hooks `useReservations` y `useWeather` encapsulan lógica reutilizable. `ReservationProvider` centraliza las operaciones globales de las reservas, mientras que los servicios aíslan la persistencia, la autenticación, las reglas de disponibilidad y el consumo de la API meteorológica.

## Optimización

La aplicación incluye:

- Componentes memorizados con `React.memo`.
- Funciones memorizadas con `useCallback`.
- Datos derivados calculados con `useMemo`.
- Cancelación de solicitudes meteorológicas mediante `AbortController`.
- Recursos gráficos convertidos a WebP.
- Reducción del tamaño de imágenes.
- Favicon optimizado.
- Diseño responsive con Bootstrap.
- Preferencia de reducción de movimiento mediante `prefers-reduced-motion`.
- Cálculo de la fecha mínima mediante valores locales para evitar desfases causados por la conversión a UTC.
- Conservación de la fecha original al editar reservas antiguas.
- Centralización de la transformación del pronóstico almacenado.
- División del formulario de reservas en componentes especializados.

## Tecnologías utilizadas

- React
- React Router
- Vite
- JavaScript
- Bootstrap
- CSS
- Open-Meteo API
- Web Crypto API
- Jest
- React Testing Library
- ESLint
- GitHub Actions
- Vercel
- Figma

## Requisitos previos

Para ejecutar el proyecto localmente se necesita:

- Node.js
- npm
- Git
- Un navegador moderno

## Instalación

### 1. Clonar el repositorio

```bash
git clone https://github.com/Marcelobrde/punto-nutritivo-v2.git
```

### 2. Entrar en la carpeta

```bash
cd punto-nutritivo-v2
```

### 3. Instalar las dependencias

```bash
npm install
```

### 4. Iniciar el servidor de desarrollo

```bash
npm run dev
```

Vite mostrará en la terminal la dirección local de la aplicación.

## Comandos disponibles

### Servidor de desarrollo

```bash
npm run dev
```

### Pruebas automatizadas

```bash
npm test
```

### Pruebas con detalle

```bash
npm test -- --verbose
```

### Pruebas en modo observación

```bash
npm run test:watch
```

### Cobertura de pruebas

```bash
npm run test:coverage
```

### Análisis de código

```bash
npm run lint
```

### Compilación de producción

```bash
npm run build
```

### Previsualización de la compilación

```bash
npm run preview
```

## Pruebas automatizadas

El proyecto utiliza Jest y React Testing Library.

Actualmente se incluyen 23 pruebas distribuidas en cinco suites.

### `reservationService.test.js`

Comprueba:

- Generación del primer código de reserva.
- Asignación de una mesa compatible.
- Horarios disponibles sin reservas.
- Bloqueo cuando todas las mesas compatibles están ocupadas.
- Disponibilidad cuando queda una mesa compatible.
- Liberación de mesas canceladas.
- Exclusión de la propia reserva durante la edición.

### `WeatherCard.test.jsx`

Comprueba:

- Estado de carga.
- Mensaje de error.
- Fecha sin pronóstico.
- Visualización de un pronóstico.
- Ausencia de contenido cuando no hay datos.

### `authService.test.js`

Comprueba:

- Credenciales administrativas correctas.
- Usuario incorrecto.
- Contraseña incorrecta.
- Normalización de espacios.
- Inicio y cierre de sesión.

### `dateUtils.test.js`

Comprueba:

- Formateo de fechas utilizando los valores de la zona horaria local.
- Conservación del día local durante las últimas horas del día.
- Uso de dos dígitos para el mes y el día.
- Prevención del desfase de fecha generado por la conversión a UTC.

### `reservationFormUtils.test.js`

Comprueba:

- Transformación del pronóstico al formato almacenado en una reserva.
- Devolución de `null` cuando no existe un pronóstico.
- Conservación del pronóstico anterior durante una edición.
- Sustitución del pronóstico anterior cuando existe información meteorológica nueva.

## Integración y despliegue continuos

El proyecto utiliza GitHub Actions para ejecutar automáticamente:

1. Instalación de dependencias con `npm ci`.
2. Pruebas automatizadas.
3. Análisis del código con ESLint.
4. Compilación de producción.

El flujo se ejecuta en cada `push` y `pull request` dirigido a la rama `main`.

Vercel está conectado al repositorio y despliega automáticamente la versión más reciente de la rama de producción.

El archivo `vercel.json` configura las rutas de la aplicación SPA para que puedan recargarse directamente sin devolver un error 404.

## Rutas principales

| Ruta | Acceso | Descripción |
|---|---|---|
| `/` | Público | Página principal |
| `/reservar` | Público | Registro de reservas |
| `/consultar-reserva` | Público | Consulta mediante código |
| `/admin/login` | Público | Inicio de sesión administrativo |
| `/dashboard` | Protegido | Gestión administrativa |
| `/estadisticas` | Protegido | Estadísticas de reservas |

Las rutas `/dashboard` y `/estadisticas` redirigen al login cuando no existe una sesión administrativa activa.

## Estructura principal del proyecto

```text
src/
├── assets/
│   └── Imágenes y recursos optimizados
│
├── components/
│   ├── admin/
│   │   ├── AdminCalendar.jsx
│   │   ├── AdminReservationModal.jsx
│   │   ├── EditReservationModal.jsx
│   │   ├── MonthlySummary.jsx
│   │   ├── ProtectedRoute.jsx
│   │   ├── ReservationFilters.jsx
│   │   └── ReservationList.jsx
│   │
│   ├── reservations/
│   │   ├── utils/
│   │   │   └── reservationFormUtils.js
│   │   ├── CustomerFields.jsx
│   │   ├── ReservationAvailability.jsx
│   │   ├── ReservationDetailsFields.jsx
│   │   ├── ReservationForm.jsx
│   │   ├── ReservationModal.jsx
│   │   ├── ReservationStatusCard.jsx
│   │   └── ReservationSubmit.jsx
│   │
│   ├── statistics/
│   │   ├── StatisticCard.jsx
│   │   └── StatisticsBars.jsx
│   │
│   ├── weather/
│   │   └── WeatherCard.jsx
│   │
│   └── Navbar.jsx
│
├── context/
│   ├── ReservationContext.jsx
│   └── ReservationProvider.jsx
│
├── data/
│   ├── adminData.js
│   └── mockData.js
│
├── hooks/
│   ├── useReservations.js
│   └── useWeather.js
│
├── pages/
│   ├── DashboardPage.jsx
│   ├── Home.jsx
│   ├── LoginPage.jsx
│   ├── ReservationPage.jsx
│   ├── ReservationStatusPage.jsx
│   └── StatisticsPage.jsx
│
├── router/
│   └── AppRouter.jsx
│
├── services/
│   ├── authService.js
│   ├── reservationService.js
│   ├── storageService.js
│   └── weatherService.js
│
├── styles/
│   └── global.css
│
├── tests/
│   ├── authService.test.js
│   ├── dateUtils.test.js
│   ├── reservationFormUtils.test.js
│   ├── reservationService.test.js
│   └── WeatherCard.test.jsx
│
├── utils/
│   └── dateUtils.js
│
├── App.jsx
└── main.jsx
```

## Diseño responsive

La interfaz utiliza el sistema de rejilla mobile-first de Bootstrap y estilos propios.

Se comprobaron vistas de referencia para:

- Móvil.
- Tableta.
- Escritorio.

El diseño adapta formularios, tarjetas, controles, calendario, estadísticas y botones al ancho disponible.

## Flujo de CI/CD

```text
Cambio local
    ↓
Commit y push
    ↓
GitHub Actions
    ↓
Pruebas, lint y build
    ↓
Despliegue automático en Vercel
```

## Limitaciones

Punto Nutritivo v2 es un prototipo académico.

Actualmente:

- No utiliza backend.
- No utiliza una base de datos centralizada.
- Las reservas se guardan localmente en cada navegador.
- No existe sincronización entre dispositivos.
- No envía correos electrónicos ni mensajes SMS.
- La autenticación administrativa se ejecuta en el frontend.
- La aplicación dispone de un único administrador.
- El pronóstico depende de la disponibilidad de Open-Meteo.
- Los hashes incluidos en el frontend no sustituyen una autenticación segura de servidor.

## Mejoras futuras

- Incorporar backend y base de datos.
- Sincronizar reservas entre dispositivos.
- Añadir autenticación segura basada en servidor.
- Incorporar roles administrativos.
- Enviar confirmaciones reales por correo o SMS.
- Añadir recuperación segura de contraseña.
- Exportar reportes administrativos.
- Incorporar un plano visual de las mesas.
- Ampliar las pruebas de componentes, contexto y flujos administrativos.
- Añadir pruebas end-to-end.
- Implementar monitorización centralizada de errores.

## Autor

Marcelo Briceño Delgado

## Propósito académico

Proyecto desarrollado con fines académicos para demostrar conocimientos de:

- Diseño de interfaces.
- Experiencia de usuario.
- Desarrollo con React.
- Componentes reutilizables.
- Hooks de React.
- Gestión global del estado.
- Consumo de APIs.
- Optimización de rendimiento.
- Pruebas automatizadas.
- Integración continua.
- Despliegue continuo.
- Diseño responsive.

## Licencia

Proyecto desarrollado con fines educativos. No está autorizado para uso comercial sin la revisión y autorización de sus autores.