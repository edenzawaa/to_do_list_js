window.insertTodo = () => {
    if(todoInput.value != '') {
        todos.push(todoInput.value);
        todoInput.value = '';
        renderTodos();
        console.log(todos);    
    };
}

window.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        insertTodo();
    }
});

const todos = [];
const todoListElement = document.getElementById('todos');
const todoInput = document.getElementById('new-todo-input');

const renderTodos = () => {

    todoListElement.innerHTML = '';
    todos.forEach(todo => {
        const div = document.createElement('div');
        div.className = 'todo-item';
        todoListElement.appendChild(div);
        const checkBox = document.createElement('input');
        checkBox.type = 'checkbox';
        div.appendChild(checkBox);
        const li = document.createElement('li');
        li.textContent = todo;
        div.appendChild(li);

        const deleteButton = document.createElement('li');
        deleteButton.textContent = 'x';
        deleteButton.addEventListener('click', () => {
            const index = todos.indexOf(todo);
            removeTodo(index);
        });
        deleteButton.className = 'delete-button';
        div.appendChild(deleteButton);
    })
}
const removeTodo = (index) => {
    todos.splice(index, 1);
    renderTodos();
}