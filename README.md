# Páginas México — sitio web profesional

Proyecto estático, responsive y fácil de replicar. No requiere frameworks, base de datos ni servidor especial para visualizarlo.

## Cómo abrir
1. Descomprime `paginas_mexico.zip`.
2. Abre `index.html` en tu navegador.
3. Para publicarlo, sube todos los archivos conservando la estructura a GitHub Pages, Netlify o tu hosting.

## Estructura
- `index.html`: estructura y contenido de las secciones.
- `assets/css/`: diseño visual, colores, responsive y animaciones.
- `assets/js/main.js`: menú móvil, animaciones de entrada y año del footer.
- `assets/js/assistant-config.js`: **edita aquí las preguntas, botones y respuestas automáticas**.
- `assets/js/assistant.js`: funcionamiento del globo de asistente; normalmente no necesitas tocarlo.
- `assets/img/`: espacio reservado para imágenes propias si deseas sustituir las imágenes remotas.

## Imágenes
El diseño usa fotografías de Unsplash mediante URLs directas de `images.unsplash.com` con identificadores de fotografía específicos. Es un CDN ampliamente utilizado, pero cualquier proveedor externo puede cambiar disponibilidad o condiciones. Para máxima autonomía, descarga fotografías con licencia adecuada y colócalas en `assets/img/`; después cambia las URLs en `assets/css/styles.css`. No se incluyeron fotografías con derechos exclusivos ni se garantiza disponibilidad perpetua del proveedor.

## Personalizar el asistente
Abre `assets/js/assistant-config.js`. Cada grupo contiene opciones con:
- `label`: texto del botón.
- `answer`: respuesta automática.
- `next`: grupo que se muestra después.
- `action`: acción especial opcional (`contact` o `email`).

Puedes cambiar textos, agregar opciones y crear grupos. Conserva la estructura JavaScript y las comas entre elementos.

## Pagos: importante antes de publicar
La sección explica modalidades comerciales, pero **no procesa pagos**. Para cobrar en línea, crea y verifica una cuenta comercial en una pasarela (por ejemplo Mercado Pago o Stripe), configura credenciales y enlaces oficiales y prueba el flujo. No se deben pedir números de tarjeta o datos bancarios por el asistente. Las modalidades contra entrega y primero se hace/después paga son propuestas comerciales sujetas a aceptación, alcance y contrato.

## Datos que debes revisar antes de publicar
- Cambiar `hola@paginasmexico.com` por el correo real si corresponde.
- Añadir teléfono, WhatsApp, dirección, redes sociales y aviso de privacidad.
- Sustituir muestras conceptuales del portafolio por proyectos reales o identificarlas como demostraciones.
- Configurar dominio, analítica y pasarela de pago cuando estés listo.
