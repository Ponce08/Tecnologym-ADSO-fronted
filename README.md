# Tecnologym - Frontend

Aplicación web de **Tecnologym**, una tienda virtual de productos deportivos y tecnológicos. Su interfaz permite a los usuarios explorar el catálogo de productos, consultar sus precios, registrarse, iniciar sesión y administrar los productos de su carrito de compras.

El frontend está desarrollado con React y TypeScript, y se comunica con un backend mediante una API REST.

## Tecnologías utilizadas

- **React:** biblioteca para la construcción de interfaces de usuario.
- **TypeScript:** tipado estático para mejorar la organización y confiabilidad del código.
- **Vite:** herramienta para el entorno de desarrollo y construcción de la aplicación.
- **React Router:** gestión de rutas y navegación.
- **Axios:** comunicación HTTP con el backend.
- **CSS:** estilos y presentación de los componentes.
- **Cloudinary:** servicio utilizado para alojar las imágenes de los productos, que son consultadas a través de la información proporcionada por el backend.

## Funcionalidades desarrolladas

### 1. Catálogo de productos

- Visualización de productos disponibles.
- Presentación de imágenes de los productos.
- Consulta de nombres y precios.
- Acceso a las opciones disponibles para agregar productos al carrito.

### 2. Registro de usuarios

- Formulario para registrar nuevos usuarios.
- Captura de los datos solicitados.
- Comunicación con el backend para crear la cuenta.

### 3. Inicio de sesión

- Formulario de autenticación.
- Envío de credenciales al backend.
- Gestión del estado de autenticación mediante un contexto de React.
- Acceso a las funcionalidades que requieren autenticación.

### 4. Carrito de compras

- Consulta de los productos agregados.
- Visualización de imágenes, precios y cantidades.
- Cálculo de subtotales y total del carrito.
- Aumento y disminución de cantidades.
- Eliminación de productos.
- Opción para vaciar el carrito.

### 5. Navegación

- Navegación entre las diferentes secciones de la aplicación.
- Acceso a las opciones disponibles según el estado de autenticación del usuario.

## Arquitectura y organización

El frontend está organizado mediante componentes, páginas, servicios y contextos, buscando mantener separadas las responsabilidades de la interfaz y la comunicación con el backend.

Una estructura general del proyecto es:

```text
src/
├── components/
├── pages/
├── services/
├── context/
├── assets/
├── App.tsx
├── main.tsx
└── index.css
```

### Descripción de las carpetas

- **components:** contiene componentes reutilizables de la interfaz.
- **pages:** contiene las páginas principales de la aplicación.
- **services:** contiene los servicios encargados de comunicarse con la API REST.
- **context:** administra información compartida mediante contextos de React, como el estado de autenticación.
- **assets:** almacena recursos estáticos utilizados por la aplicación.

## Comunicación con el backend

El frontend utiliza Axios para realizar solicitudes HTTP al backend de Tecnologym.

Entre los servicios utilizados se encuentran:

- **authService:** operaciones relacionadas con autenticación.
- **productService:** consulta de productos.
- **cartService:** operaciones del carrito de compras.

La comunicación se realiza mediante los endpoints expuestos por el backend.

## Autenticación

La aplicación utiliza un contexto de React denominado `AuthContext` para gestionar el estado de autenticación.

Este contexto permite compartir la información de autenticación entre los componentes y controlar el acceso a las funcionalidades que requieren que el usuario haya iniciado sesión.

## Instalación y ejecución

### Requisitos previos

- Node.js.
- npm.
- Acceso al backend de Tecnologym.

### 1. Clonar el repositorio

```bash
git clone URL_DEL_REPOSITORIO
```

### 2. Ingresar al proyecto

```bash
cd tecnologym-frontend
```

### 3. Instalar dependencias

```bash
npm install
```

### 4. Configurar la conexión con el backend

Configurar la dirección de la API REST en la variable de entorno utilizada por el proyecto.

Si el proyecto utiliza una variable de Vite, su formato puede ser:

```env
VITE_API_URL=URL_DEL_BACKEND
```

La variable debe coincidir con la configuración que utiliza Axios en los servicios del proyecto.

### 5. Ejecutar en desarrollo

```bash
npm run dev
```

Vite iniciará el servidor de desarrollo y mostrará en la terminal la dirección local para acceder a la aplicación.

### 6. Generar la versión de producción

```bash
npm run build
```

Este comando genera los archivos optimizados para el despliegue.

## Despliegue

El frontend se ha trabajado para su publicación en **Render**.

Para desplegarlo se debe configurar el repositorio correspondiente y utilizar los siguientes comandos, si se mantiene la configuración estándar de Vite:

**Build Command:**

```bash
npm install && npm run build
```

**Publish Directory:**

```text
dist
```

Al tratarse de una aplicación que utiliza React Router con `BrowserRouter`, el servicio de alojamiento debe configurarse para redirigir las rutas de la aplicación a `index.html`, evitando errores al actualizar directamente una ruta interna.

## Estado actual del proyecto

La versión del frontend presentada cuenta con las siguientes funcionalidades:

- Visualización del catálogo.
- Registro e inicio de sesión.
- Consulta del carrito.
- Modificación de cantidades.
- Eliminación de productos del carrito.
- Vaciado del carrito.

**Importante:** el botón «Finalizar compra» se encuentra visible, pero todavía no está habilitado para completar una compra. Por lo tanto, esta versión no debe considerarse como un proceso de pago terminado.

## Integración con el backend

El frontend consume los servicios de la API REST de Tecnologym para consultar productos, autenticar usuarios y gestionar el carrito de compras.

Esta separación permite que la interfaz y la lógica de negocio se mantengan en proyectos independientes.

## Autoría

**Proyecto:** Tecnologym  
**Tipo:** Aplicación web de comercio electrónico  
**Tecnologías principales:** React, TypeScript, Vite y Axios.  
**Contexto:** Proyecto de formación SENA.
