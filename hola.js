window.addEventListener('DOMContentLoaded', () => {
  // 1) Mata cualquier intervalo viejo
  const lastId = window.setInterval(() => {}, 0);
  for (let i = 1; i <= lastId; i++) clearInterval(i);

  const slider = document.querySelector('.image-slider-vertical');
  if (!slider) return;

  const images = slider.querySelectorAll('img');

  // 2) Asegura que solo la primera esté activa
  let index = 0;
  images.forEach((img, i) => img.classList.toggle('active', i === 0));

  // 3) Control del slider
  let timer = null;
  const SPEED = 1000; // 🔹 ahora 0.5 segundos

  function showNextImage() {
    images[index].classList.remove('active');
    index = (index + 1) % images.length;
    images[index].classList.add('active');
  }

  function startSlider() {
    if (timer) return; // evita duplicados
    timer = setInterval(showNextImage, SPEED);
  }

  function stopSlider() {
    if (!timer) return;
    clearInterval(timer);
    timer = null;
  }

  // 4) Inicia SOLO tras interacción del usuario
  slider.addEventListener('pointerenter', startSlider, { passive: true }); // hover (PC)
  slider.addEventListener('pointerdown',  startSlider, { passive: true }); // click/touch
  slider.addEventListener('touchstart',   startSlider, { passive: true }); // móviles

  // (Opcional) Pausa si cambias de pestaña
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopSlider();
  });

  // (Opcional) detener al salir con el mouse:
  // slider.addEventListener('pointerleave', stopSlider);
});
document.addEventListener("DOMContentLoaded", () => {
  const images = document.querySelectorAll(".image-slider-vertical img");
  const audio = document.getElementById("bg-music");
  audio.volume = 0.6; // 🔊 Volumen al 20%
  let current = 0;
  let isPlaying = false;

  function showNextImage() {
    images[current].classList.remove("active");
    current = (current + 1) % images.length;
    images[current].classList.add("active");
  }

  // Cambiar imagen al tocar/clicar
  images.forEach(img => {
    img.addEventListener("click", () => {
      showNextImage();

      if (!isPlaying) {
        audio.play().catch(err => console.log("Autoplay bloqueado:", err));
        isPlaying = true;
      }
    });

    img.addEventListener("touchstart", () => {
      showNextImage();

      if (!isPlaying) {
        audio.play().catch(err => console.log("Autoplay bloqueado:", err));
        isPlaying = true;
      }
    });
  });
});
