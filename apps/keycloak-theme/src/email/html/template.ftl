<#ftl output_format="HTML">
<#-- Frame shared by every email, from design/screens/auth/EmailVerificacion.dc.html.
     Tables and inline styles: mail clients ignore most of the rest. -->
<#macro emailLayout footnote="">
<html lang="es">
<body style="margin:0;padding:0;background:#EDF2EE;font-family:Inter,Arial,sans-serif;color:#0F1A14">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#EDF2EE">
  <tr><td align="center" style="padding:40px 16px">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px">
      <tr><td align="center" style="padding-bottom:24px;font-family:'Plus Jakarta Sans',Arial,sans-serif;font-size:24px;font-weight:800;letter-spacing:-0.02em">resi<span style="color:#0A7D48">AI</span></td></tr>
      <tr><td style="background:#FFFFFF;border-radius:24px;padding:40px 32px;font-size:16px;line-height:1.6;color:#3D4B44">
        <#nested>
      </td></tr>
      <tr><td align="center" style="padding-top:24px;font-size:12px;line-height:1.6;color:#4A5A52">
        <#if footnote?has_content>${footnote}<br></#if>resiAI · Gastos por chat, con inteligencia artificial.
      </td></tr>
    </table>
  </td></tr>
</table>
</body>
</html>
</#macro>

<#-- Badge, title, text, button and the link written out, for emails with one action. -->
<#macro actionBody badge title button link expiresIn>
<p style="margin:0 0 22px"><span style="display:inline-block;background:#DDF5E8;color:#065C34;font-size:12px;font-weight:600;padding:5px 12px;border-radius:999px">${badge}</span></p>
<h1 style="margin:0 0 22px;font-family:'Plus Jakarta Sans',Arial,sans-serif;font-size:30px;line-height:1.15;font-weight:800;letter-spacing:-0.02em;color:#0F1A14">${title}</h1>
<p style="margin:0 0 22px"><#nested></p>
<p style="margin:0 0 22px"><a href="${link}" style="display:inline-block;background:#0A7D48;color:#FFFFFF;font-size:16px;font-weight:600;text-decoration:none;padding:16px 32px;border-radius:999px">${button}</a></p>
<p style="margin:0 0 12px;font-size:14px;color:#4A5A52">El link vence en ${expiresIn}. Si el botón no funciona, copiá esta dirección en tu navegador:</p>
<p style="margin:0;background:#F6F8F5;border-radius:12px;padding:12px 14px;font-family:ui-monospace,Menlo,monospace;font-size:12px;line-height:1.5;word-break:break-all">${link}</p>
</#macro>
