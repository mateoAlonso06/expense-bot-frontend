<#ftl output_format="plainText">
Hola<#if (user.firstName)?has_content> ${user.firstName}</#if>, pediste cambiar la contraseña de tu cuenta en resiAI.

Creá una contraseña nueva abriendo este link:
${link}

El link vence en ${linkExpirationFormatter(linkExpiration)}. Si no lo pediste, ignorá este mail.
