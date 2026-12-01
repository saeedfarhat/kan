let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const save = () => localStorage.setItem("tasks", JSON.stringify(tasks));

function render() {
    document.querySelectorAll(".col").forEach(col => {
        const list = col.querySelector(".list");
        list.innerHTML = "";
        tasks
            .filter(t => t.status === col.dataset.status)
            .forEach(t => {
                const card = document.createElement("div");
                card.className = "card";
                card.draggable = true;
                card.innerHTML = `<span></span><button>✕</button>`;
                card.querySelector("span").textContent = t.text;
                card.querySelector("button").onclick = () => {
                    tasks = tasks.filter(x => x.id !== t.id);
                    save();
                    render();
                };
                card.ondragstart = e => e.dataTransfer.setData("id", t.id);
                list.appendChild(card);
            });
    });
}

document.getElementById("form").onsubmit = e => {
    e.preventDefault();
    const input = document.getElementById("input");
    tasks.push({ id: Date.now(), text: input.value.trim(), status: "todo" });
    input.value = "";
    save();
    render();
};

document.querySelectorAll(".col").forEach(col => {
    col.ondragover = e => {
        e.preventDefault();
        col.classList.add("over");
    };
    col.ondragleave = () => col.classList.remove("over");
    col.ondrop = e => {
        e.preventDefault();
        col.classList.remove("over");
        const id = Number(e.dataTransfer.getData("id"));
        const task = tasks.find(t => t.id === id);
        if (task) {
            task.status = col.dataset.status;
            save();
            render();
        }
    };
});

const themeBtn = document.getElementById("theme");
if (localStorage.getItem("dark") === "1") document.body.classList.add("dark");
themeBtn.onclick = () => {
    document.body.classList.toggle("dark");
    localStorage.setItem("dark", document.body.classList.contains("dark") ? "1" : "0");
};

render();