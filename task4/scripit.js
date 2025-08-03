function addTask(){
    const taskInput=document.getElementById("taskInput");
    const taskTime=document.getElementById("taskTime");
    const taskList=document.getElementById("taskList");
    if(taskInput.value==="")return;
    const li=document.createElement("li");
    li.innerHTML = `<span>${taskInput.value} - ${taskTime.value}</span>
  <button onclick="completeTask(this)">✓</button>
  <button onclick="editTask(this)">✎</button>
  <button onclick="deleteTask(this)">🗑</button>`;

    taskList.appendChild(li);
    taskInput.value="";
    taskTime.value="";
}
function completeTask(button){
    button.parentElement.classList.toggle("completed");
}
function deleteTask(button){
    button.parentElement.remove();
}
function editTask(button){
    const li=button.parentElement;
    const text=li.querySelector("span").innerText;
    const [taskText]=text.split(" - ");
    const newTask=prompt("Edit Task",taskText);
    if (newTask !==null && newTask.trim() !== ""){
        li.querySelector("span").innerText =newTask+" - "+new Date().toLocaleString();
    }
}