let todoList=[
    {
        item:'Subhamoy',
        dueDate:'4/01/2023'
    },
    {
        item:'Pratim',
        dueDate:'5/03/2024'
    }
];
displayItem();
function addTodo(){
    let inputElement=document.querySelector(".todo-input");
    let dateElement = document.querySelector(".todo-date");
    todoItem = inputElement.value;
    todoDate = dateElement.value;
    todoList.push({item:todoItem,dueDate:todoDate});
    inputElement.value='';
    dateElement.value='';
    displayItem();
}

function displayItem(){
    let ContainerElement= document.querySelector(".todo-container");

    let newHtml='';

    for(let i=0;i<todoList.length;i++){
        let item=todoList[i].item;
        let dueDate=todoList[i].dueDate;
        newHtml += `
            <span>${item}</span>
            <span>${dueDate}</span>
            <button onclick="todoList.splice(${i},1); displayItem(); ">Delete</button>
        `;
    }

    ContainerElement.innerHTML = newHtml;
}