
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let editIndex = -1;

function addTask() {
    let input = document.getElementById("taskinput");
    let time = document.getElementById("taskTime");

    let task = input.value.trim();

    // Task validation
    if (task === "") {
        alert("Please enter a task");
        return;
    }

   // Date validation
if (time.value) {
    let selectedDate = new Date(time.value);
    let currentDate = new Date();

    let maxDate = new Date();
    maxDate.setMonth(maxDate.getMonth() + 1);

    if (isNaN(selectedDate.getTime())) {
        alert("Please enter a valid date and time");
        return;
    }

    if (selectedDate <= currentDate) {
        alert("Please select a future date and time");
        return;
    }

    if (selectedDate > maxDate) {
        alert("You can select a date only within the next one month");
        return;
    }
}

    // Add or update task
    if (editIndex === -1) {
        tasks.push({
            text: task,
            time: time.value,
            completed: false
        });
    } else {
        tasks[editIndex].text = task;
        tasks[editIndex].time = time.value;

        editIndex = -1;
        document.getElementById("addBtn").textContent = "Add Task";
    }

    input.value = "";
    time.value = "";
    time.type = "text";

    displayTasks();
}

function displayTasks() {
    let list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach((task, index) => {
        let li = document.createElement("li");

        let details = document.createElement("div");

        let name = document.createElement("span");
        name.textContent = task.text;

        if (task.completed) {
            name.classList.add("completed");
        }

        // Complete task
        name.onclick = function () {
            task.completed = !task.completed;
            displayTasks();
        };

        details.appendChild(name);

        let date = document.createElement("small");

        date.textContent = task.time
            ? "Due: " + new Date(task.time).toLocaleString()
            : "No time selected";

        details.appendChild(document.createElement("br"));
        details.appendChild(date);

        // Edit button
        let editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.className = "edit";

        editBtn.onclick = function () {
            document.getElementById("taskinput").value = task.text;

            let timeInput = document.getElementById("taskTime");
            timeInput.type = "datetime-local";
            timeInput.value = task.time;

            document.getElementById("addBtn").textContent = "Update Task";

            editIndex = index;
        };

        // Delete button
        let deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete";

        deleteBtn.onclick = function () {
            tasks.splice(index, 1);

            if (editIndex === index) {
                editIndex = -1;
                document.getElementById("addBtn").textContent = "Add Task";
                document.getElementById("taskinput").value = "";

                let timeInput = document.getElementById("taskTime");
                timeInput.value = "";
                timeInput.type = "text";

            } else if (editIndex > index) {
                editIndex--;
            }

            displayTasks();
        };

        let buttons = document.createElement("div");
        buttons.appendChild(editBtn);
        buttons.appendChild(deleteBtn);

        li.appendChild(details);
        li.appendChild(buttons);

        list.appendChild(li);
    });

    updateCount();

    // Save tasks in localStorage
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateCount() {
    let completed = tasks.filter(task => task.completed).length;
    let pending = tasks.length - completed;

    document.getElementById("taskCount").textContent =
        "Pending: " + pending + " | Completed: " + completed;
}

// Display saved tasks when page loads
displayTasks();
