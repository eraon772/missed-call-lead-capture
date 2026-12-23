(function (global) {
  "use strict";

  function cleanPhoneNumber(value) {
    return String(value || "").replace(/\D/g, "");
  }

  function buildMessage(details) {
    return [
      "Hello " + details.businessName + ", I would like a quote.",
      "",
      "Name: " + details.name,
      "Area: " + details.area,
      "Service: " + details.service,
      "Preferred time: " + details.preferredTime
    ].join("\n");
  }

  function buildWhatsAppUrl(details) {
    var phone = cleanPhoneNumber(details.whatsappNumber);
    if (!phone) {
      throw new Error("A WhatsApp number is required.");
    }
    return "https://wa.me/" + phone + "?text=" + encodeURIComponent(buildMessage(details));
  }

  function init(options) {
    var container = document.querySelector(options.container);
    if (!container) {
      throw new Error("Lead capture container was not found.");
    }

    var services = options.services && options.services.length
      ? options.services
      : ["General enquiry"];

    container.innerHTML = [
      '<form class="mclc-form">',
      '  <h2>Request a quote</h2>',
      '  <p>Tell us what you need and we will reply on WhatsApp.</p>',
      '  <label>Your name <input name="name" required autocomplete="name"></label>',
      '  <label>Your area <input name="area" required autocomplete="address-level2"></label>',
      '  <label>Service <select name="service" required>',
      services.map(function (service) {
        return '    <option>' + service + '</option>';
      }).join("\n"),
      '  </select></label>',
      '  <label>Preferred time <input name="preferredTime" required placeholder="Tomorrow morning"></label>',
      '  <button type="submit">Send on WhatsApp</button>',
      '</form>'
    ].join("\n");

    container.querySelector("form").addEventListener("submit", function (event) {
      event.preventDefault();
      var data = new FormData(event.currentTarget);
      var url = buildWhatsAppUrl({
        businessName: options.businessName,
        whatsappNumber: options.whatsappNumber,
        name: data.get("name"),
        area: data.get("area"),
        service: data.get("service"),
        preferredTime: data.get("preferredTime")
      });
      global.open(url, "_blank", "noopener,noreferrer");
    });
  }

  global.MissedCallLeadCapture = {
    init: init,
    buildMessage: buildMessage,
    buildWhatsAppUrl: buildWhatsAppUrl
  };
})(window);
