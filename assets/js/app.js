// === CONFIGURA AQUÍ ===
const PHONE_CO = '573183892373'; // 57 + número sin signos
const WOMPI_LINK = 'https://checkout.wompi.co/l/ENLACE_DE_TU_LINK'; // pega tu link de pago Wompi
const CONTACT_EMAIL = 'Contacto@ServiciosGutierrez.com'; // correo donde recibes los 'mailto:'

// Utilidades
const waMessage = encodeURIComponent('Hola, quiero información sobre soporte/desarrollo.');
const waUrl = `https://wa.me/${PHONE_CO}?text=${waMessage}`;

function wire(id, url){
  const el = document.getElementById(id);
  if(el){ el.setAttribute('href', url); el.setAttribute('rel','noopener'); el.setAttribute('target','_blank'); }
}

// Botones WhatsApp
wire('btnWhats', waUrl);
wire('btnWhats2', waUrl);
wire('btnWhats3', waUrl);
wire('waInline', waUrl);

// Botones Wompi
wire('btnWompi', WOMPI_LINK);
wire('btnWompi2', WOMPI_LINK);

// Footer info
document.getElementById('year').textContent = new Date().getFullYear();
const d = new Date();
document.getElementById('updated').textContent = `${String(d.getDate()).padStart(2,'0')}/${String(d.getMonth()+1).padStart(2,'0')}/${d.getFullYear()}`;

// Enviar por mailto (simple, sin backend). Puedes cambiar a Formspree/Netlify Forms si prefieres.
function sendMail(e){
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const msg = document.getElementById('msg').value.trim();
  const subject = encodeURIComponent(`Consulta desde la web — ${name}`);
  const body = encodeURIComponent(`Nombre: ${name}\nCorreo: ${email}\n\nMensaje:\n${msg}`);
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  return false;
}
