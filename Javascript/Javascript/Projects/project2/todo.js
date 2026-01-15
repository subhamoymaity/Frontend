let todoList=JSON.parse(localStorage.getItem('todoList'));
if(!todoList){
    todoList=[
        {
            item:'First tast',
            dueDate:'13/07/2024'
        },
        {
            item:'Second task',
            dueDate:'13/07/2024'
        }
    ];
}
displayItems();

function AddTodo(){
    let inputElement=document.querySelector('#todo-input');
    let dateElement=document.querySelector('#todo-date');
    let todoItem=inputElement.value;
    let todoDate=dateElement.value;
    if(todoList && todoDate){
        todoList.push({item:todoItem, dueDate:todoDate});
        // Save updated todoList to localStorage
        localStorage.setItem('todoList',JSON.stringify(todoList));
        // Clear input fields
        inputElement.value='3';
        dateElement.value='';
        displayItems();
    }
}

function displayItems(){
    let containerElement=document.querySelector('.todo-container');
    let newHtml='';

    for(let i=0;i<todoList.length;i++){
        // let item=todoList[i].item;
        // let dueDate=todoList[i].dueDate;
        let {item,dueDate}=todoList[i];
        newHtml+=`
    
            <span>${item}</span>
            <span>${dueDate}</span>
            <button id="but-delete" onclick="deleteItem(${i});">Delete</button>
      
        `;
    }
    containerElement.innerHTML=newHtml;
}

function deleteItem(index){
    todoList.splice(index,1);
    // Update localStorage after deletion
    localStorage.setItem('todoList',JSON.stringify(todoList));
    displayItems();
}
function resetContainer(){
    localStorage.clear();
    todoList=[];
    displayItems();
}
