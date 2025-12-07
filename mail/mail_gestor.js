/**
 * Mail module for sending manager (gestor) notifications.
 * Sends preorder notifications to managers.
 */

/**
 * Send email notification to manager
 * @param {Array<Object>} datos - Order data
 * @param {string} preorden - Preorder number
 * @param {string} remitente - Sender name
 * @param {string} e4e - E4E code
 * @param {string} descripcion - Description
 * @param {Array<string>} destinatarios - Recipients
 * @param {Array<string>} cc - CC recipients
 * @param {string} nota - Note
 * @returns {string} Confirmation message
 */
function sendMailGestor(
  datos,
  preorden,
  remitente,
  e4e,
  descripcion,
  destinatarios,
  cc,
  nota
) {
  var template = HtmlService.createTemplateFromFile(
    "mail/template/gestor_preorden"
  );
  template.datos = datos;
  template.preorden = preorden;
  template.remitente = remitente;
  template.nota = nota;

  var html = template.evaluate().getContent();

  // Email subject
  var asunto = `[MANAGER] ORDER ${preorden} | ${e4e} ${descripcion}`;

  // Send email
  MailApp.sendEmail({
    to: destinatarios.join(","),
    cc: cc.join(","),
    subject: asunto,
    htmlBody: html,
    name: "Material Order Control System",
  });

  return "Email Sent";
}
