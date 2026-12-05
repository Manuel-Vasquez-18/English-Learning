/* Pantalla de resultados: conserva el sistema original de progreso. */
const gameResults = [
  ["Estás aprendiendo. Intentarlo es ganar.", "You are learning. Trying is winning.", "#ff536b"],
  ["Todo empieza por un paso.", "Everything starts with one step.", "#ffad45"],
  ["1 + 1 es 2. Eso es avanzar.", "1 + 1 is 2. That is progress.", "#ffd65c"],
  ["Estás progresando. ¡No te detengas!", "You are making progress. Keep going!", "#59f58b"],
  ["El inicio ya está lejos de donde estás.", "You have come a long way from the start.", "#51e9ff"],
  ["¡Guau! Has dejado atrás a tu antiguo yo. ¡Sigue así!", "Wow! You have come so far. Keep it up!", "#619dff"],
  ["¡Eres imparable! Practica más.", "You are unstoppable! Keep practicing.", "#b98aff"],
  ["Estos son los pasos que ya has dado. ¡Tú puedes con lo que falta!", "Look how far you have come. You can do the rest!", "#ff76dc"],
  ["La meta está cerca. Tu yo del pasado no lo creía. ¿Qué dice el de ahora?", "The goal is near. Your past self did not believe it. What do you think now?", "#ff9acc"],
  ["No hay victoria sin derrotas. Solo un paso para la cima.", "There is no victory without setbacks. One more step to the top.", "#ff7951"],
  ["¡Lo lograste! Eres increíble. Tu esfuerzo forjó esta victoria.", "You did it! You are amazing. Your hard work made this victory possible.", "#ffdb63"]
];

function showGameResult() {
  stopListening();
  const score = correctCount;
  const success = score === 10;
  const [spanish, english, accent] = gameResults[score];

  if (success) {
    if (!progress[currentCategory]) {
      progress[currentCategory] = { phases: {} };
    }
    progress[currentCategory].phases[currentPhase] = true;
    saveProgress();
  }

  document.getElementById("questionBar").style.width = "100%";
  const feedback = document.getElementById("feedback");
  feedback.textContent = "";
  feedback.className = "feedback";

  document.getElementById("activityContent").innerHTML = `
    <section class="game-result game-score-${score}" style="--result-accent:${accent}">
      <div class="game-kicker">RESULT / RESULTADO</div>
      <div class="game-art">
        <img src="resultados/${score}.webp" alt="Ilustración motivacional: ${score} de 10 aciertos">
        ${success ? `<div class="game-confetti" aria-hidden="true">${Array.from({length: 16}, (_, i) => `<i style="--i:${i}"></i>`).join("")}</div>` : ""}
      </div>
      <div class="game-points">${score}<small> / 10</small></div>
      <div class="game-kicker">CORRECT ANSWERS / ACIERTOS</div>
      <div class="game-meter" aria-hidden="true"><span style="width:${score * 10}%"></span></div>
      <h2>${english}</h2>
      <p class="game-spanish">${spanish}</p>
      <p class="game-note">${success ? "Phase completed / Fase completada" : "Try the phase again / Intenta nuevamente la fase"}</p>
      <div class="activity-actions">
        <button class="secondary" onclick="showPhases()">FINISHED / TERMINADO</button>
        ${success ? `<button class="primary" onclick="continueAfterPhase()">CONTINUE / SEGUIR →</button>` : `<button class="primary" onclick="startPhase(currentPhase)">RETRY ALL / REINTENTAR TODO</button>`}
      </div>
    </section>`;
}
