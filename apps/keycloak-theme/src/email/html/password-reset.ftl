<#ftl output_format="HTML">
<#import "template.ftl" as layout>
<@layout.emailLayout footnote="Si no pediste cambiar tu contraseña, ignorá este mail. Tu cuenta sigue igual.">
<@layout.actionBody badge="Tu cuenta" title="Recuperá tu contraseña" button="Crear contraseña nueva" link=link expiresIn=linkExpirationFormatter(linkExpiration)>
Hola<#if (user.firstName)?has_content> ${user.firstName}</#if>, pediste cambiar la contraseña de tu cuenta en resiAI.
</@layout.actionBody>
</@layout.emailLayout>
