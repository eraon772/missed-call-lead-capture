# Missed-Call Lead Capture

A free, open-source website widget that helps small service businesses capture quote requests after hours and send them to WhatsApp.

Many cleaning companies, pet sitters, tradespeople, and other local service businesses lose bookings when they miss a call or a website visitor cannot reach them. This project gives them a simple enquiry form they can add to a website without a CRM or a backend server.

## What it does

- Collects a customer's name, area, service needed, and preferred time
- Builds a clear WhatsApp message from the enquiry
- Opens WhatsApp with the message ready to send to the business
- Works as plain HTML, CSS, and JavaScript
- Can be customised for cleaning, pet care, trades, salons, and other local services

## Quick start

1. Copy `missed-call-lead-capture.js` and `missed-call-lead-capture.css` into your website.
2. Add a container element:

```html
<div id="lead-capture"></div>
```

3. Initialise the widget with your business details:

```html
<script src="missed-call-lead-capture.js"></script>
<script>
  MissedCallLeadCapture.init({
    container: "#lead-capture",
    businessName: "Bright Home Cleaning",
    whatsappNumber: "15551234567",
    services: ["Regular cleaning", "Deep cleaning", "Move-out cleaning"]
  });
</script>
```

Use the full international WhatsApp number, digits only.

See `example.html` for a complete example.

## Privacy

The widget does not send enquiry data to a server. It creates a WhatsApp link on the visitor's device, and the visitor chooses whether to send the message.

## Contributing

Issues and pull requests are welcome. Useful contributions include translations, accessibility improvements, service templates, and tests.

## Licence

MIT
