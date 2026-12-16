/*
 * WEB 97: Speck's email signature, from his screenshot. Kept in the KB at
 * insero_knowledge_base/sales/campaigns.md ("Speck's email signature").
 *
 * Email-safe: table layout, inline styles only, no external CSS. The logo is
 * an absolute PNG URL (email clients block SVG and relative paths); the file
 * is public/email/insero-logo-tagline.png, 400px wide for 2x screens, shown
 * at 200px.
 */

export const SIGNATURE_TEXT = `Speck Hansen
Master Decisionator
541-842-8203
insero.cloud`;

const FONT = "font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;";

export const SIGNATURE_HTML = `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse: collapse; ${FONT}">
  <tr>
    <td style="padding: 0 16px 0 0; vertical-align: middle; ${FONT} font-size: 14px; line-height: 20px;">
      <div style="font-weight: 700; color: #1a2530;">Speck Hansen</div>
      <div style="font-weight: 700; color: #008838;">Master Decisionator</div>
      <div><a href="tel:+15418428203" style="color: #4a5560; text-decoration: underline;">541-842-8203</a></div>
      <div><a href="https://insero.cloud" style="font-weight: 700; color: #008838; text-decoration: none;">insero.cloud</a></div>
    </td>
    <td style="width: 2px; padding: 0; background-color: #008838; font-size: 0; line-height: 0;" width="2" bgcolor="#008838">&nbsp;</td>
    <td style="padding: 0 0 0 16px; vertical-align: middle;">
      <a href="https://insero.cloud" style="text-decoration: none;"><img src="https://insero.cloud/email/insero-logo-tagline.png" width="200" height="83" alt="Insero" style="display: block; width: 200px; height: auto; border: 0;" /></a>
    </td>
  </tr>
</table>`;
