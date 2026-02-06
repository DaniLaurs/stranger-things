document.addEventListener("DOMContentLoaded", () => {
  const textSpan = document.getElementById("typewriter-text");

  if (!textSpan) {
    console.error("ID typewriter-text não encontrado no HTML");
    return;
  }

  const fullText = "O mundo invertido está mais próximo do que você imagina.";
  let index = 0;

  function typeWriter() {
    if (index < fullText.length) {
      textSpan.textContent += fullText.charAt(index);
      index++;
      setTimeout(typeWriter, 80);
    }
  }

  typeWriter();
});
