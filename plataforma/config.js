// Dirección del banco y clave pública. Esta clave puede estar a la vista: lo que protege los datos son las reglas del banco.
// La clave de administración (service_role) nunca va en este archivo ni en ningún otro del sitio.
const NUBE_URL="https://fyscpcpsakoxlpyievzm.supabase.co",NUBE_CLAVE="sb_publishable_91Lks0rzZ-RZm0JVq6a-aA_9_Cfd0nH";
const correoDe=u=>u+"@alumnos.sinapsis.invalid"; // correo interno, nunca recibe mensajes
const WHATSAPP="5493412821170"; // el mismo número de la página de la mentoría
const CAPTCHA=""; // clave de sitio de Cloudflare Turnstile. Ponerla acá ANTES de activar el CAPTCHA en Supabase, o nadie podrá ingresar
