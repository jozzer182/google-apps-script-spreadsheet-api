/**
 * Mail module for sending summary reports.
 * Sends periodic reports with cross-referenced data and alerts.
 */

/**
 * Send summary report email
 * Generates and sends a weekly report with TCA and ODA data
 * @returns {string} Confirmation message
 */
function sendMailResumen() {
  var datos = crearResumen();
  var odas = crearResumenOE();
  var cruce = generarCruce().filter(e => e.alerta != "");
  var oda = crearInformeOdas();
  cruce.sort((a, b) => a.gestor.localeCompare(b.gestor));

  var template = HtmlService.createTemplateFromFile('mail/template/TemplateMailResumen');
  template.datos = datos;
  template.odas = odas;
  template.cruce = cruce;
  template.oda = oda;

  var html = template.evaluate().getContent();

  // List of recipient email addresses - REPLACE WITH YOUR OWN
  var destinatarios = [
    'user1@example.com',
    'user2@example.com',
    'user3@example.com'
  ];

  // Email subject
  var asunto = 'Weekly Report (Test)';

  // Send email
  MailApp.sendEmail({
    to: destinatarios.join(','),
    subject: asunto,
    htmlBody: html,
    name: "Material Order Control System",
  });

  return "Email Sent";
}
