# Mercado Cerca | EB1

Rediseño del proyecto original Explora Perú como marketplace de puestos de abarrotes, con tres perfiles, páginas independientes y estado compartido. HTML, CSS y JavaScript sin dependencias de instalación.

## Ejecutar
1. Descomprime el ZIP y abre la carpeta `EB1` en Visual Studio Code.
2. Abre `index.html` con Live Server (recomendado). Alternativamente, abre una terminal en esa carpeta, ejecuta `python -m http.server 8000` y visita `http://localhost:8000/`.
3. También puedes publicar los archivos de esa carpeta en la raíz de GitHub Pages. No se necesita backend para la demo.

**Importante:** no abras cada archivo con `file://` porque el almacenamiento puede variar entre páginas según el navegador. Utiliza un servidor local o GitHub Pages.

## Cuentas de prueba
| Perfil | Correo | Contraseña |
|---|---|---|
| Cliente | cliente@demo.pe | Demo1234 |
| Vendedor | vendedor@demo.pe | Demo1234 |
| Repartidor | repartidor@demo.pe | Demo1234 |

También puedes entrar directamente con los botones de demostración en la pantalla de bienvenida. Para probar la interacción entre perfiles, abre tres pestañas del mismo sitio y navegador (no en ventanas de incógnito separadas). Cada pestaña conserva su sesión con `sessionStorage`; todas comparten la información en `localStorage`.

## Recorrido de prueba
1. Repartidor: solicitar asociación a Abarrotes Rosita.
2. Vendedor: abrir Notificaciones y aceptar asociación.
3. Cliente: agregar productos al carrito, completar dirección y confirmar pedido.
4. Vendedor: aceptar pedido, marcarlo listo y asignar al repartidor asociado. También puede rechazar pedidos pendientes; el stock se restaura.
5. Repartidor: ver el pedido asignado en Mis entregas, confirmar recojo y entrega. Puede tomar pedidos listos sin asignar de sus puestos asociados.
6. Cliente: revisar el estado Entregado en Mis pedidos.
7. Vendedor: agregar un producto con una fotografía propia o una URL, editarlo, publicarlo u ocultarlo. El cliente lo verá en su catálogo cuando esté publicado.

## Estructura
- `index.html`, `segmento.html`, `registro.html`, `login.html`: bienvenida, selección de perfil, formularios diferenciados y acceso.
- `catalogo.html`, `carrito.html`, `pedidos.html`: cliente/consumidor.
- `mercado.html`, `notificaciones.html`: vendedor/abarrotero.
- `asociacion.html`, `repartos.html`: repartidor.
- `perfil.html`: datos y cierre de sesión de los tres perfiles.
- `app.js`: configuración, persistencia, iconos y reglas de negocio compartidas.
- `js/auth.js`, `js/panel.js`: comportamiento de las pantallas.
- `styles.css`, `css/auth.css`, `css/panel.css`: diseño responsive; variables `--c-60` blanco, `--c-30` verde, `--c-10` naranja. La proporción 60/30/10 es una guía visual, no una medición exacta de píxeles.
- `assets/FOTOGRAFIAS.md`: fuentes de fotografías y limitación de descarga.
- `tests/core.test.cjs`: prueba automatizada de reglas de negocio (`node tests/core.test.cjs`).

## Alcance y limitaciones
El proyecto es una demostración académica, no un sistema de comercio listo para producción. La lógica se ejecuta en el navegador y los datos permanecen en él. No hay servidor, autenticación segura, sincronización entre dispositivos, pasarela de pagos, mapas GPS ni notificaciones push. Usar únicamente credenciales y datos ficticios. Las notificaciones son internas. El registro permite tres perfiles (cliente y consumidor se interpretan como el mismo comprador, mientras que vendedor es el abarrotero). Los precios y comercios iniciales son ficticios y referenciales. Las fotografías iniciales son referencias externas y requieren internet; la descarga de archivos fotográficos estuvo bloqueada. Si una imagen falla se muestra un marcador accesible. Es posible agregar fotos propias al publicar productos; se comprimen y guardan localmente.

Validación realizada: sintaxis JavaScript y prueba de núcleo de negocio. La prueba visual y de navegación completa en Chromium no pudo ejecutarse por la política de navegación del entorno; se recomienda realizar el recorrido manual descrito arriba.
