// Portfolio page interaction: reveal the next-step plan.
const goalButton = document.querySelector("#goal-button");
const goalNote = document.querySelector("#goal-note");

goalButton.addEventListener("click", function () {
  const isExpanded = goalButton.getAttribute("aria-expanded") === "true";
  goalNote.hidden = isExpanded;
  goalButton.setAttribute("aria-expanded", String(!isExpanded));
  goalButton.textContent = isExpanded ? "Show My Next Step" : "Hide My Next Step";
});
