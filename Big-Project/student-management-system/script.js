let students = [];

function addStudent(){

    let name = document.getElementById("name").value;
    let age = document.getElementById("age").value;
    let city = document.getElementById("city").value;

    if(name === "" || age === "" || city === ""){
        alert("Fill all fields !");
        return;
    }

    let student = {
        name: name,
        age: age,
        city: city
    };

    students.push(student);

    displayStudents();

    document.getElementById("name").value = "";
    document.getElementById("age").value = "";
    document.getElementById("city").value = "";
}

function displayStudents(){

    let table = document.getElementById("studentTable");

    table.innerHTML = "";

    students.forEach((s, index) => {

        table.innerHTML += `
            <tr>
                <td>${s.name}</td>
                <td>${s.age}</td>
                <td>${s.city}</td>
                <td>
                    <button onclick="deleteStudent(${index})">Delete</button>
                </td>
            </tr>
        `;
    });
}

function deleteStudent(index){
    students.splice(index, 1);
    displayStudents();
}

function searchStudent(){

    let value = document.getElementById("search").value.toLowerCase();

    let rows = document.querySelectorAll("tbody tr");

    rows.forEach(row => {

        let name = row.children[0].innerText.toLowerCase();

        if(name.includes(value)){
            row.style.display = "";
        }else{
            row.style.display = "none";
        }
    });
}