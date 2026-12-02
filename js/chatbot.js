(function () {
  "use strict";

  var toggle = document.getElementById("chatbot-toggle");
  var close = document.getElementById("chatbot-close");
  var panel = document.getElementById("chatbot-panel");
  var messages = document.getElementById("chatbot-messages");
  var options = document.getElementById("chatbot-options");

  if (!toggle || !close || !panel || !messages || !options) return;

  var siteData = typeof site !== "undefined" ? site : {};
  var schedule = Array.isArray(siteData.scheduleFull)
    ? siteData.scheduleFull.join(" · ")
    : "Consulta el horario de atención en la sección de contacto.";

  var topics = [
    {
      label: "Servicios",
      answer: "Fabricamos restauraciones CAD/CAM y trabajos dentales digitales. Aceptamos archivos STL, PLY y OBJ.",
      link: "#servicios",
      linkText: "Ver servicios"
    },
    {
      label: "Consultar una orden",
      answer: "Para consultar el avance, usa el código de la orden y el correo o teléfono registrado.",
      link: "#consulta",
      linkText: "Ir a consulta de casos"
    },
    {
      label: "Enviar una consulta",
      answer: "Puedes registrar la consulta en el formulario o elegir WhatsApp; revisa el contenido antes de enviarlo.",
      link: "#contacto",
      linkText: "Ir a contacto"
    },
    {
      label: "Preguntas frecuentes",
      answer: "En las preguntas frecuentes encontrarás información sobre formatos, recojos, tiempos y garantías.",
      link: "#preguntas",
      linkText: "Ver preguntas frecuentes"
    },
    {
      label: "Horario y ubicación",
      answer: (siteData.labAddress ? siteData.labAddress + ". " : "") + schedule,
      link: "#contacto",
      linkText: "Ver ubicación y contacto"
    },
    {
      label: "Hablar por WhatsApp",
      answer: "Se abrirá WhatsApp con un saludo preparado. Confirma el envío desde esa aplicación.",
      whatsapp: true
    }
  ];

  function appendMessage(text, sender, link, linkText, external) {
    var message = document.createElement("p");
    message.className = "chatbot-message chatbot-message-" + sender;
    message.textContent = text;

    if (link) {
      var anchor = document.createElement("a");
      anchor.href = link;
      anchor.textContent = linkText;

      if (external) {
        anchor.target = "_blank";
        anchor.rel = "noopener noreferrer";
      }

      message.appendChild(document.createElement("br"));
      message.appendChild(anchor);
    }

    messages.appendChild(message);
    messages.scrollTop = messages.scrollHeight;
  }

  function renderOptions() {
    options.textContent = "";

    topics.forEach(function (topic) {
      var button = document.createElement("button");
      button.type = "button";
      button.className = "chatbot-option";
      button.textContent = topic.label;
      button.addEventListener("click", function () {
        appendMessage(topic.label, "user");

        var link = topic.link;
        var external = false;
        if (topic.whatsapp) {
          var number = String(siteData.whatsapp || "").replace(/\D/g, "");
          var text = encodeURIComponent("Hola NETSAL, necesito orientación sobre sus servicios.");
          link = number ? "https://wa.me/" + number + "?text=" + text : null;
          external = true;
        }

        appendMessage(topic.answer, "assistant", link, topic.linkText || "Abrir WhatsApp", external);
      });
      options.appendChild(button);
    });
  }

  function setOpen(open) {
    panel.hidden = !open;
    toggle.setAttribute("aria-expanded", String(open));

    if (open) {
      close.focus();
    } else {
      toggle.focus();
    }
  }

  toggle.addEventListener("click", function () {
    setOpen(panel.hidden);
  });

  close.addEventListener("click", function () {
    setOpen(false);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !panel.hidden) setOpen(false);
  });

  panel.addEventListener("click", function (event) {
    if (event.target.closest("a[href^='#']")) setOpen(false);
  });

  renderOptions();
})();
