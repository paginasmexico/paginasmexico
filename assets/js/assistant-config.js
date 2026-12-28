/*
  CONFIGURACIÓN DEL ASISTENTE AUTOMÁTICO
  -------------------------------------
  Edita este archivo para cambiar los textos, opciones y respuestas.
  Cada opción contiene: label (texto del botón), answer (respuesta),
  next (siguiente grupo de opciones) y action (acción especial opcional).
  No necesitas modificar assistant.js para cambiar el contenido.
*/
window.ASSISTANT_CONFIG = {
  welcome: "¡Hola! 👋 Soy el asistente de Páginas México. Te ayudo a conocer nuestros servicios y dar el primer paso para tu página web.",
  fallback: "Gracias por escribirnos. Puedo orientarte con estas opciones o puedes dejarnos tus datos para que una persona del equipo te contacte.",
  groups: {
    inicio: [
      { label: "Quiero una página web", answer: "¡Excelente! Diseñamos sitios profesionales para presentar tus servicios, atraer clientes y fortalecer tu marca. ¿Qué tipo de proyecto tienes?", next: "tipo" },
      { label: "Ver servicios", answer: "Creamos páginas web profesionales y sistemas inteligentes de atención, respuesta y ventas automáticas para negocios, profesionales y empresas.", next: "servicios" },
      { label: "¿Cuánto cuesta?", answer: "El precio depende de las secciones, funciones y contenido. Para darte una cotización real, cuéntanos qué tipo de negocio tienes y qué necesitas.", next: "tipo" },
      { label: "Formas de pago", answer: "Podemos revisar pago seguro, pago contra entrega o un esquema de trabajo por etapas. Las condiciones se acuerdan por escrito antes de iniciar.", next: "pagos" },
      { label: "Hablar con una persona", answer: "Con gusto. Déjanos tu nombre y medio de contacto en el formulario de cotización o escríbenos a #..2211119625 o al correo paginasmexico@hotmail.com.", next: "contacto" }
    ],
    tipo: [
      { label: "Negocio o tienda", answer: "Podemos crear una web para mostrar tus productos, ubicación, horarios, contacto y catálogo. ¿Qué te gustaría hacer ahora?", next: "siguiente" },
      { label: "Profesional o consultorio", answer: "Podemos presentar tus servicios, experiencia, testimonios y facilitar solicitudes de citas o consultas.", next: "siguiente" },
      { label: "Emprendimiento", answer: "Te ayudamos a lanzar tu marca con una presencia digital clara, atractiva y preparada para crecer.", next: "siguiente" },
      { label: "Empresa", answer: "Diseñamos sitios corporativos que comuniquen confianza, servicios, equipo y diferenciadores.", next: "siguiente" }
    ],
    servicios: [
      { label: "Página corporativa", answer: "Ideal para empresas que necesitan presentar su marca, servicios, equipo y vías de contacto.", next: "siguiente" },
      { label: "Catálogo de productos", answer: "Una forma ordenada de mostrar productos y recibir solicitudes. La venta en línea puede añadirse según el alcance.", next: "siguiente" },
      { label: "Landing page", answer: "Una página enfocada en una oferta, campaña o servicio, con llamadas a la acción claras.", next: "siguiente" },
      { label: "Diseño a medida", answer: "Cuéntanos tu idea y plantearemos una solución adaptada a tus objetivos.", next: "siguiente" }
    ],
    pagos: [
      { label: "Pago seguro", answer: "La pasarela de pago se habilitará al configurar la cuenta comercial correspondiente. Nunca solicitamos datos de tarjeta por chat.", next: "contacto" },
      { label: "Contra entrega", answer: "Primero construimos tu sitio web, después pagas. Así de sencillo: primero ves lo que recibes, después pagas por ello. ", next: "contacto" },
      { label: "Primero se hace, después pagas", answer: "Puede valorarse para proyectos seleccionados. Requiere aprobación y un acuerdo firmado con condiciones claras.", next: "contacto" }
    ],
    siguiente: [
      { label: "Quiero una cotización", answer: "¡Vamos a preparar el siguiente paso! Envíanos tu solicitud desde el botón de cotización. También puedes escribir a paginasmexico@hotmail.com.", next: "contacto" },
      { label: "Ver formas de pago", answer: "Consulta las modalidades en la sección «Pago seguro» de esta página. Las condiciones se confirman antes de comenzar.", next: "pagos" },
      { label: "Volver al inicio", answer: "Claro. ¿En qué más puedo ayudarte?", next: "inicio" }
    ],
    contacto: [
      { label: "Ir a cotizar", answer: "Te llevo al formulario de contacto para iniciar tu cotización.", action: "contact" },
      { label: "Enviar correo", answer: "Puedes escribirnos a paginasmexico@hotmail.com. Cuéntanos qué necesitas y cómo podemos contactarte.", action: "email" },
      { label: "Menú principal", answer: "¡Claro! Elige una opción.", next: "inicio" }
    ]
  }
};
