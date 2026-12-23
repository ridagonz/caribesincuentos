# Identidad del sitio

Todo sale del logo oficial. El archivo no se redibujó ni se recoloreó: solo se recortó el fondo gris que rodeaba el círculo.

## Colores

Definidos en `app/globals.css`.

| Nombre | Valor | Origen | Uso |
|---|---|---|---|
| `noche` | `#072325` | Fondo del círculo | Menú, carrusel, pie, titulares |
| `marca` | `#69df2f` | Verde de la burbuja | Categorías, botones y sección activa. Siempre con texto `noche`, nunca como color de texto sobre blanco |
| `sol` | `#e8df1c` | Amarillo de la burbuja | Solo la franja de última hora |
| `paja` | `#f5efdc` | Fibra del sombrero | Fondo de Regiones y franja vueltiao |
| `marca-texto` | `#1c6f1a` | Verde del aro, oscurecido | Enlaces y categorías en texto pequeño |
| `peligro` | `#b3261e` | Funcional | Errores y acciones que borran |

## Elementos propios

- **Burbuja**: la categoría va dentro de la burbuja del logo, con su cola.
- **Franja vueltiao**: tejido del sombrero, bajo el menú y sobre el pie. No la repitas en cada sección.
- **Titulares**: Mona Sans condensada y pesada. **Lectura**: Literata. Ambas con licencia SIL OFL y servidas desde el propio sitio.

## Pendiente: logo en alta

El archivo recibido mide 150 x 150 px. Se ve bien hasta unos 110 px en pantalla normal y algo suave en pantallas de alta densidad. Para corregirlo, reemplaza `public/marca/logo-csc.png` por una versión con fondo transparente de 1024 px o más, conservando el nombre, y actualiza las medidas `146` en `app/(site)/layout.tsx` y `app/manifest.ts`. Google pide que el logo de un medio tenga al menos 112 px, requisito que la versión actual cumple.
