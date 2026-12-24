<#ftl output_format="HTML">
<#import "template.ftl" as layout>
<@layout.emailLayout footnote="Si no creaste una cuenta en resiAI, ignorá este mail. No vamos a hacer nada con tu dirección.">
<@layout.actionBody badge="Un paso más" title="Confirmá tu email" button="Confirmar email" link=link expiresIn=linkExpirationFormatter(linkExpiration)>
Hola<#if (user.firstName)?has_content> ${user.firstName}</#if>, gracias por crear tu cuenta en resiAI. Confirmá que este email es tuyo y después vinculá Telegram para empezar a anotar gastos.
</@layout.actionBody>
</@layout.emailLayout>
