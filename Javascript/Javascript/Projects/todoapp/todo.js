
 let todoList=[
    {
        item:'buy milk',
        dueDate:'10/01/2025'
    },
    {
        item:'buy milk',
        dueDate:'10/01/2025'
    }
];
todoList=JSON.parse(localStorage.getItem('todoList'));
displayItems();


function addTodo(){
    let inputElement=document.querySelector('.todo-input');
    let todoItem=inputElement.value;
    let dateElement=document.querySelector('.todo-date');
    let dateItem=dateElement.value;

    if(todoItem && dateItem !==undefined){
        todoList.push( 
            {
            item:todoItem,
            dueDate:dateItem
            }
        );
        localStorage.setItem('todoList',JSON.stringify(todoList));
    }else{
        console.warn('give item and date both');
    }
    
    
    inputElement.value='';
    dateElement.value='';
    displayItems();
}

function displayItems(){
    let containerElement=document.querySelector('.todo-container');
   
    
    let newHtml='';
    for(let i=0;i<todoList.length;i++){
        let item=todoList[i].item;
        let dueDate=todoList[i].dueDate;
        newHtml+=` 
        
            <span>${item}</span>
            <span>${dueDate}</span>
            <button onclick="
            deleteItems(${i});
            displayItems(); "  >delete</button>
        
        `;
    }
    containerElement.innerHTML=newHtml;
    
}
function deleteItems(index){
    todoList.splice(index,1);
    localStorage.setItem('todoList',JSON.stringify(todoList));
    displayItems();
}
function resetContainer(){
    localStorage.clear();
    todoList=[];
    displayItems();
}
