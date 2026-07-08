updateCount();

function addTask(){

    let input=document.getElementById("taskInput");

    let task=input.value.trim();

    if(task===""){

        alert("Please enter a task.");

        return;

    }

    let li=document.createElement("li");

    li.innerHTML=`
        <input type="checkbox" onchange="toggleTask(this)">
        <span>${task}</span>
        <button class="deleteBtn" onclick="deleteTask(this)">🗑</button>
    `;

    document.getElementById("todoList").appendChild(li);

    input.value="";

    updateCount();

}

function toggleTask(box){

    let text=box.nextElementSibling;

    if(box.checked){

        text.classList.add("completed");

    }

    else{

        text.classList.remove("completed");

    }

    updateCount();

}

function deleteTask(button){

    button.parentElement.remove();

    updateCount();

}

function clearAll(){

    let answer=confirm("Delete all tasks?");

    if(answer){

        document.getElementById("todoList").innerHTML="";

        updateCount();

    }

}

function updateCount(){

    let total=document.querySelectorAll("#todoList li");

    let completed=document.querySelectorAll("#todoList input:checked");

    document.getElementById("total").innerText=total.length;

    document.getElementById("completed").innerText=completed.length;

}

document.getElementById("taskInput").addEventListener("keypress",function(event){

    if(event.key==="Enter"){

        addTask();

    }

});