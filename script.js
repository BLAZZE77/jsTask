const userInput     = document.getElementById('userInput');
const deadlineInput = document.getElementById('deadlineInput');
const message       = document.getElementById('message');
const btn           = document.getElementById('button');
const taskList      = document.getElementById('taskList');
const doneList      = document.getElementById('doneList');

btn.addEventListener('click', function() {
    const value = userInput.value.trim();
    const deadlineValue = deadlineInput.value; 

    if (value.trim() === "") {
        message.textContent = "Impossible, le nom est vide.";
        return;
    }

    if (deadlineValue === "") {
        message.textContent = "Impossible, la date est vide.";
        return;
    }

    for (let li of taskList.children) {
        const taskNameInList = li.querySelector('.taskName');
        if (taskNameInList && taskNameInList.textContent === value) {
            message.textContent = "Déjà existant !";
            return;
        }
    }

    message.textContent = "";

    const li = document.createElement('li');
    li.style.listStyle = "none";
    li.style.display = "flex";
    li.style.justifyContent = "space-between";
    li.style.alignItems = "center";
    li.style.gap = "10px";

    const textBox = document.createElement('div');
    textBox.style.display = "flex";
    textBox.style.flexDirection = "column";
    textBox.style.gap = "2px";

    const taskName = document.createElement('div');
    taskName.className = "taskName";
    taskName.textContent = value;


    const [year, month, day] = deadlineValue.split('-');
    const deadlineDate = new Date(year, month - 1, day);

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    deadlineDate.setHours(0, 0, 0, 0);



    const dateDiv = document.createElement('div');
    dateDiv.textContent = formattedDate;
    dateDiv.style.fontSize = "0.9rem";

    if (deadlineDate < today) {
        dateDiv.style.color = "red";       
    } else if (deadlineDate.getTime() === today.getTime()) {
        dateDiv.style.color = "orange";    
    } else {
        dateDiv.style.color = "green";     
    }

    textBox.appendChild(taskName);
    textBox.appendChild(dateDiv);

    const btnBox = document.createElement('div');
    btnBox.style.display = "flex";
    btnBox.style.gap = "5px";

    const doneBtn = document.createElement('button');
    doneBtn.textContent = "Terminé";
    doneBtn.style.background = "green";
    doneBtn.style.color = "white";

    doneBtn.addEventListener('click', function () {
        if (doneBtn.textContent === "Terminé") {
            doneList.appendChild(li);
            doneBtn.textContent = "En cours";
            doneBtn.style.background = "orange";
        } else {
            taskList.appendChild(li);
            doneBtn.textContent = "Terminé";
            doneBtn.style.background = "green";
        }
    });

    const editBtn = document.createElement('button');
    editBtn.textContent = "Modifier";
    editBtn.style.background = "blue";
    editBtn.style.color = "white";

    editBtn.addEventListener('click', function () {
        if (editBtn.textContent === "Modifier") {
            const input = document.createElement('input');
            input.type = "text";
            input.value = taskName.textContent;

            taskName.style.display = "none";
            textBox.insertBefore(input, taskName);

            editBtn.textContent = "Valider";
            input.focus();
        } else {
            const input = textBox.querySelector('input');
            taskName.textContent = input.value;

            taskName.style.display = "";
            input.remove();

            editBtn.textContent = "Modifier";
        }
    });

    const delBtn = document.createElement('button');
    delBtn.textContent = "Supprimer";
    delBtn.style.background = "red";
    delBtn.style.color = "white";

    delBtn.addEventListener('click', function () {
        li.remove();
    });

    btnBox.appendChild(doneBtn);
    btnBox.appendChild(editBtn);
    btnBox.appendChild(delBtn);

    li.appendChild(textBox);
    li.appendChild(btnBox);

    taskList.appendChild(li);

    userInput.value = "";
    deadlineInput.value = "";
});