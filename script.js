let careerChoice = "";

function setChoice(choice) {
  careerChoice = choice;
  document.getElementById("question").innerText = "¿Qué te gustaría hacer en el futuro?";
  document.getElementById("options").innerHTML = `
    <button onclick="showResult()">Crear soluciones que impacten</button>
    <button onclick="showResult()">Conectar ideas con personas</button>
    <button onclick="showResult()">Optimizar procesos y sistemas</button>
  `;
}

function showResult() {
  document.getElementById("question").style.display = "none";
  document.getElementById("options").style.display = "none";
  document.getElementById("result").style.display = "block";

  let message = "";
  let image = "";

  if (careerChoice === "sistemas") {
    message = `🎉 ¡Elegiste como yo!<br><br>
      Estudio <strong>Licenciatura en Sistemas de Información</strong> en <strong>Oro Verde, UADER</strong>.<br><br>
      Porque creo que la tecnología puede tener identidad, corazón y resolver problemas reales 💙💻🇦🇷`;
    image = "sistemas.jpg";
  } else if (careerChoice === "marketing") {
    message = `📢 ¡Tu camino es el Marketing!<br><br>
      Una carrera para quienes entienden a las personas, conectan ideas y crean impacto.<br><br>
      Ideal para mentes creativas y estratégicas que quieren transformar el mundo con comunicación.`;
    image = "marketing.jpg";
  } else if (careerChoice === "analista") {
    message = `🧠 ¡Elegiste Analista de Sistemas!<br><br>
      Una carrera para quienes disfrutan optimizar, automatizar y trabajar con datos y tecnología.<br><br>
      Perfecta para quienes quieren ser el puente entre la lógica y la solución.`;
    image = "analista.jpg";
  }

  document.getElementById("result").innerHTML = `
    <img src="${image}" alt="Imagen de la carrera elegida">
    ${message}
  `;
}