/* Impulsa - script.js
   - Manejo del formulario (simulado)
   - Smooth scroll ligero para los links a la misma sección
   - Coloca el año actual en el footer
*/

// Poner año actual
document.getElementById('year').textContent = new Date().getFullYear();

// Smooth scroll para links que apuntan a #landing (mejor experiencia)
document.querySelectorAll('a[href="#landing"]').forEach(a=>{
  a.addEventListener('click', function(e){
    e.preventDefault();
    document.getElementById('landing').scrollIntoView({behavior:'smooth'});
  });
});

// Formulario: validación mínima y simulación de envío
const form = document.getElementById('contact');
if(form){
  form.addEventListener('submit', function(e){
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    if(!name || !email){
      alert('Por favor completa tu nombre y correo.');
      return;
    }
    // Aquí podrías conectar con un endpoint real (fetch)
    alert(Gracias, ${name}. Hemos recibido tu mensaje y te contactaremos pronto.);
    form.reset();
  });
}

// Botón llamar (simulado en desktop; en móvil puede abrir tel:)
const phoneBtn = document.getElementById('phoneBtn');
if(phoneBtn){
  phoneBtn.addEventListener('click', function(){
    // En desktop muestra el número; en móvil podría abrir tel:
    if(/Mobi|Android/i.test(navigator.userAgent)){
      window.location.href = 'tel:‪+573001234567‬';
    } else {
      alert('Llámanos al ‪+57 300 123 4567‬');
    }
  });
}