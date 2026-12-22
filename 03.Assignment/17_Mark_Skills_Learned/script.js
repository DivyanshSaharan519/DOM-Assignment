const starterSkills = [
  { name: "HTML", learned: false },
  { name: "CSS", learned: false },
  { name: "JavaScript", learned: false }
];
function getSkills() {
  return JSON.parse(localStorage.getItem("skills")) || starterSkills;
}
function showSkills() {
  const area = document.getElementById("skills");
  area.innerHTML = "";
  getSkills().forEach(function (skill, index) {
    const row = document.createElement("p");
    row.textContent = skill.name + (skill.learned ? " - Learned" : " - Not learned");
    const button = document.createElement("button");
    button.textContent = "Toggle learned";
    button.addEventListener("click", function () {
      const skills = getSkills();
      skills[index].learned = !skills[index].learned;
      localStorage.setItem("skills", JSON.stringify(skills));
      showSkills();
    });
    row.appendChild(button);
    area.appendChild(row);
  });
}
if (!localStorage.getItem("skills")) {
  localStorage.setItem("skills", JSON.stringify(starterSkills));
}
showSkills();