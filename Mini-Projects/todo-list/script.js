let addBtn = document.getElementById("addBtn");
let taskInput = document.getElementById("taskInput");
let taskList = document.getElementById("taskList");

addBtn.onclick = function(){

    let taskText = taskInput.value;

    if(taskText === ""){
        alert("Write a task !");
        return;
    }

    
    let li = document.createElement("li");
    li.innerHTML = taskText;

    let deleteBtn = document.createElement("button");
    deleteBtn.innerHTML = "Delete";

    deleteBtn.onclick = function(){
        li.remove();
    };

    li.appendChild(deleteBtn);
    taskList.appendChild(li);

    taskInput.value = "";
};