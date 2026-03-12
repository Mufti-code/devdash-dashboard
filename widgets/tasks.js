let tasks = JSON.parse(localStorage.getItem("tasks") || "[]")

function renderTasks(){

const list = document.getElementById("taskList")

list.innerHTML = ""

tasks.forEach((task,i)=>{

const li = document.createElement("li")

li.innerHTML = `
${task}
<button onclick="deleteTask(${i})">❌</button>
`

list.appendChild(li)

})

}

function addTask(){

const input = document.getElementById("taskInput")

if(!input.value) return

tasks.push(input.value)

localStorage.setItem("tasks",JSON.stringify(tasks))

input.value = ""

renderTasks()

}

function deleteTask(i){

tasks.splice(i,1)

localStorage.setItem("tasks",JSON.stringify(tasks))

renderTasks()

}

renderTasks()