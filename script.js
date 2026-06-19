const todoList = document.querySelector('.todo-list');
const input = document.querySelector('#input');
const inputHole = document.querySelector('.input-wrapper .hole')
const clear = document.querySelector('.clear');
const backgroundLeft = document.querySelector('#backgroundLeft');
const backgroundRight = document.querySelector('#backgroundRight');
const backgroundName = document.querySelector('#backgroundName');
const listStyleLeft = document.querySelector('#listStyleLeft');
const listStyleRight = document.querySelector('#listStyleRight');
const listStyleName = document.querySelector('#listStyleName');
const closeSettings = document.querySelector('#closeSettings');
const showSettings = document.querySelector('.settings-icon');
let backgroundCount = 0;
let listStyleCount = 0;

const listStyles = [
    {
        name: "Disc",
        style: "disc"
    },
    {
        name: "Circle",
        style: "circle"
    },
    {
        name: "Square",
        style: "Square"
    },
    {
        name: "Number",
        style: "decimal"
    }
]

const backgrounds = [
    {
        name: "School",
        url: "https://t3.ftcdn.net/jpg/02/76/57/36/360_F_276573662_eyJfKogbNx2VokZpJluOH2WOSRAx5yJa.jpg"
    },
    {
        name: "Space",
        url: "https://cdn.mos.cms.futurecdn.net/HuGGeENt6kGyixe3hT9tnY.jpg"
    },
    {
        name: "Beach",
        url: "https://pics.freeartbackgrounds.com/fullhd/Beach_Background-885.jpg"
    }
]

clear.addEventListener("click", () => {
    localStorage.clear();
    todoList.innerHTML = "";
    document.querySelector('.input-wrapper li').value = 1;
});

loadTodo();

input.addEventListener("keyup", function(event) {
    event.preventDefault();
    if (event.keyCode === 13) {
        const todoInput = event.target.value;
        addTodo(todoInput);
        saveTodo(todoInput);
        event.target.value = '';
    }
});


function addTodo(todoInput) {
    todoList.innerHTML += `
        <li><span class="todo">${todoInput}</span><div class="hole"></div><span class="delete">delete</span></li>
    `
    updateInputNumber();
    const deleteSpan = document.querySelectorAll('.delete');
    const allTodos = document.querySelectorAll('.todo-list li');

    allTodos.forEach(todo => {
        todo.addEventListener('click', () => {
            todo.classList.toggle('done');
        });
    });

    deleteSpan.forEach(todo => {
        todo.addEventListener("click", (e) => {
            const li = e.target.parentElement;
            e.target.parentElement.remove();
            deleteTodo(li.firstChild.textContent);
            console.log(li.firstChild.textContent)
        })
    });
}


function loadTodo() {
    let todos = JSON.parse(localStorage.getItem('todos')) || [];
    todos.forEach(todo => addTodo(todo));
}

function saveTodo(todoInput) {
    let todos = JSON.parse(localStorage.getItem('todos')) || [];
    todos.push(todoInput);
    localStorage.setItem('todos', JSON.stringify(todos));
}

function deleteTodo(todoInput) {
    updateInputNumber();
    let todos = JSON.parse(localStorage.getItem('todos')) || [];
    todos = todos.filter(todo => todo !== todoInput);
    localStorage.setItem('todos', JSON.stringify(todos));
}

backgroundRight.addEventListener("click", () => {
    backgroundCount++;

    if (backgroundCount >= backgrounds.length) {
        backgroundCount = 0;
    }

    renderBackground();
});

backgroundLeft.addEventListener("click", () => {
    backgroundCount--;

    if (backgroundCount < 0) {
        backgroundCount = backgrounds.length - 1;
    }

    renderBackground();
});

function renderBackground() {
    document.body.style.setProperty(
        "--bg-image",
        `url("${backgrounds[backgroundCount].url}")`
    );

    backgroundName.textContent = backgrounds[backgroundCount].name;
}

closeSettings.addEventListener("click", () => {
    document.querySelector('.settings-wrapper').classList.toggle('close');
    document.querySelector('.blur').classList.toggle('close');
})

showSettings.addEventListener("click", () => {
    document.querySelector('.settings-wrapper').classList.toggle('close');
    document.querySelector('.blur').classList.toggle('close');
})

listStyleRight.addEventListener("click", () => {
    listStyleCount++;

    if (listStyleCount >= listStyles.length) {
        listStyleCount = 0;
    }

    changeListStyle();
});

listStyleLeft.addEventListener("click", () => {
    listStyleCount--;

    if (listStyleCount < 0) {
        listStyleCount = listStyles.length - 1;
    }

    changeListStyle();
});


function changeListStyle() {
    listStyleName.textContent = listStyles[listStyleCount].name;
    document.querySelector('.todo-list').style.listStyle = `${listStyles[listStyleCount].style}`
    document.querySelector('.input-wrapper li').style.listStyle = `${listStyles[listStyleCount].style}`
    if (listStyles[listStyleCount].name === "Number") {
        console.log("Its numbers!")
        document.querySelector('.input-wrapper li').value = checkNumber();
    }
}

function checkNumber() {
    const todos = document.querySelectorAll('li');
    return todos.length;
}

function updateInputNumber() {
    if (listStyles[listStyleCount].name === "Number") {
        document.querySelector('.input-wrapper li').value =
            checkNumber();
    }
}