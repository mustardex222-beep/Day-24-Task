const heading = document.querySelector("h1");
const paragraph = document.querySelector("#intro");
const list = document.querySelector("#myList");
const image = document.querySelector("#myImage");
const link = document.querySelector("#myLink");
const moodBtn = document.querySelector("#moodBtn");
const toggleBtn = document.querySelector("#toggleBtn");
const addBtn = document.querySelector("#addBtn");


heading.textContent = "Day 24: DOM Manipulation Works!";
paragraph.textContent = "JavaScript selected this paragraph and changed its text.";


heading.style.color = "teal";


toggleBtn.addEventListener("click", function () {
  heading.classList.toggle("highlight");
});




image.src = "https://picsum.photos/300/201";
image.alt = "New image changed by JavaScript";
link.setAttribute("href", "https://developer.mozilla.org");
link.textContent = "Visit MDN Web Docs";


const skills = ["querySelector", "textContent", "classList", "createElement", "append"];

skills.forEach(function (skill) {
  const item = document.createElement("li");
  item.textContent = "I learned: " + skill;
  list.append(item);
});


let count = 1;
addBtn.addEventListener("click", function () {
  const item = document.createElement("li");
  item.textContent = "New item added by button: " + count;
  list.append(item);
  count++;
});


const moods = [
  { text: "Mood: Happy 😊", className: "happy" },
  { text: "Mood: Calm 😌", className: "calm" },
  { text: "Mood: Energetic ⚡", className: "energetic" }
];

let moodIndex = 0;

moodBtn.addEventListener("click", function () {
  const mood = moods[moodIndex];

  heading.textContent = mood.text;

  document.body.classList.remove("happy", "calm", "energetic");
  document.body.classList.add(mood.className);

  moodIndex = (moodIndex + 1) % moods.length;
});
