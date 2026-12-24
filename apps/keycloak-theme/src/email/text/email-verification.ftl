<#ftl output_format="plainText">
Hola<#if (user.firstName)?has_content> ${user.firstName}</#if>, gracias por crear tu cuenta en resiAI.

Confirmá que este email es tuyo abriendo este link:
${link}

El link vence en ${linkExpirationFormatter(linkExpiration)}. Si no creaste una cuenta en resiAI, ignorá este mail.
