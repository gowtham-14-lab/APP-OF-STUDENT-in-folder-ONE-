const STORAGE_KEY = "hackathon_study_topics_v1";
let topics = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

const form = document.getElementById("topic-form");
const subjectInput = document.getElementById("subject");
const topicInput = document.getElementById("topic");
const listEl = document.getElementById("topic-list");
const statsEl = document.getElementById("stats");

function saveAndRender() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(topics));
  render();
}

function render() {
  listEl.innerHTML = "";
  let completed = 0;

  topics.forEach((item, index) => {
    if (item.done) completed += 1;

    const li = document.createElement("li");
    const label = document.createElement("span");
    label.textContent = `${item.subject}: ${item.topic}`;
    if (item.done) label.classList.add("done");

    const actions = document.createElement("div");

    const toggleBtn = document.createElement("button");
    toggleBtn.textContent = item.done ? "Undo" : "Done";
    toggleBtn.onclick = () => {
      topics[index].done = !topics[index].done;
      saveAndRender();
    };

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.onclick = () => {
      topics.splice(index, 1);
      saveAndRender();
    };

    actions.append(toggleBtn, deleteBtn);
    li.append(label, actions);
    listEl.appendChild(li);
  });

  statsEl.textContent = `${completed} / ${topics.length} completed`;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const subject = subjectInput.value.trim();
  const topic = topicInput.value.trim();
  if (!subject || !topic) return;

  topics.push({ subject, topic, done: false });
  subjectInput.value = "";
  topicInput.value = "";
  saveAndRender();
});

render();