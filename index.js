let employees = new Map()
let nameInput = document.getElementById("nam");
let idInput = document.getElementById("idd");
let btn = document.getElementById("btn");
let mailInput = document.getElementById("mail");
let container = document.querySelector("#container");
let employeeCount = document.getElementById("employeeCount");
let deleteBtn = document.getElementById("deleteBtn");

//////////////////// Save Data
function saveData() {
    localStorage.setItem(
        "employees",
        JSON.stringify([...employees])
    );
}

let saved = localStorage.getItem("employees");
if (saved) {
    employees = new Map(JSON.parse(saved));
    
}
renderEmployees();

function renderEmployees() {
    container.innerHTML = "";
    for (let [id, data] of employees) {
        container.innerHTML += `
            <div class="employee">
                <div class="employee-info">
                    <span class="employee-id">ID: ${id}</span>
                    <span class="employee-name">${data.name}</span>
                    <span class="employee-email">${data.email}</span>
                </div>
            </div>`;
    }
    if (employeeCount) {
        const count = employees.size;
        employeeCount.textContent = `${count} employee${count === 1 ? "" : "s"}`;
    }
}

function clearInputs() {
    nameInput.value = "";
    idInput.value = "";
    mailInput.value = "";
}

/////////////////////     Add Employee
btn.onclick = function () {
    let id = Number(idInput.value);
   
    let name = nameInput.value.trim();
let email = mailInput.value.trim();

 if (!idInput.value || isNaN(id)) {
        alert("Please enter a valid Employee ID.");
        return;
    }

    if (name === "" || email === "") {
        alert("Please fill all fields");
        return;
    }

    if (employees.has(id)) {
    alert("This ID already exists");
    return;
}

    employees.set(id, {
        name: name,
        email: email
    });

    renderEmployees();
    saveData();
    clearInputs();
}

///////////////////////////    All Delete
let btnn = document.getElementById("btnn");

btnn.onclick = function () {
    employees.clear();
    renderEmployees();
    saveData();
}

////////////////////////// Update Button
let updateBtn = document.getElementById("updateBtn");

updateBtn.onclick = function () {
    let id = Number(idInput.value);

    let name = nameInput.value.trim();
let email = mailInput.value.trim();

    if (!idInput.value || isNaN(id)) {
        alert("Please enter a valid Employee ID.");
        return;
    }

    if (name === "" || email === "") {
        alert("Please fill all fields");
        return;
    }

    if (!employees.has(id)) {
        alert("This ID does not exist. Please add the employee first.");
        return;
    }

    employees.set(id, {
        name: name,
        email: email
    });

    renderEmployees();
    saveData();
    clearInputs();
}

if (deleteBtn) {
    deleteBtn.onclick = function () {
        if (!idInput.value || isNaN(Number(idInput.value))) {
            alert("Please enter a valid Employee ID.");
            return;
        }

        let id = Number(idInput.value);

        if (!employees.has(id)) {
            alert("This ID does not exist");
            return;
        }

        employees.delete(id);
        renderEmployees();
        saveData();
        clearInputs();
    };
}