const apiUrl = "http://localhost.3000/tasks";

const form = document.getElementById("task-form");
const taskList = document.getElementById("task-list")

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const title = document.getElementById("title").value;
    const desciption = document.getElementById("description").value;

    try {
        const res = await fetch(apiUrl, {
            method: "POST", 
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ title, desciption })
        });

        if(! res.ok) {
            throw new Error("Erro ao adicionar tarefa");
        }

        const task = await res.json(); 
        form.reset();

        addTaskToUl(task)
    } catch (err){
        alert("Erro ao salvar a tarefa: " + err.message);
    }
});

function addTaskToUl(task) {
    const li = document.createElement("li");

    li.className = task.completed ? "completed" : ""; 
    li.innerHTML = `
        <li>
        <span>${task.title} = ${task.decription}</span>
        <div>
             <button onclick="toggleCompleted(${task.id}, ${task.completed})">✔️</button>
             <button onclick="toggleCompleted(${task.id}">🗑️</button>
             </div>
             </li>
    `;
    taskList.appendChild(li);
}