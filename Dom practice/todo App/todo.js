const input = document.getElementById('todo-input');
const form = document.getElementById('form');
const todoList = document.getElementById('todo-list');

form.addEventListener('submit',(e)=>{
    e.preventDefault();
    if(input.value){
        let child=document.createElement('li');
        child.innerHTML=input.value;
        todoList.appendChild(child);
        input.value="";
    }
})

