const starterSkills = [
  { name: "HTML", learned: true },
  { name: "CSS", learned: false },
  { name: "JavaScript", learned: false }
];
const skills = JSON.parse(localStorage.getItem("skills")) || starterSkills;
localStorage.setItem("skills", JSON.stringify(skills));
skills.forEach(function (skill) {
  const row = document.createElement("p");
  row.textContent = skill.name + (skill.learned ? " - Learned" : " - Not learned");
  row.className = skill.learned ? "learned" : "not-learned";
  document.getElementById("skills").appendChild(row);
});