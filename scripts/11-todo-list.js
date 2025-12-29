// const todoList = [] //empty array for the 1st version of todo list.
// const todoList = ['make cake','wash cloths']; //this todo list is just an array of strings. this time each todo also gonna have a due date. so how do we group the name and due date together? we can do that using an object. so here just instead of a string we're gonna create an object. 
const todoList = [{
    name: 'bake cake',
    dueDate: '2025-12-22'
},{
    name: 'do workout',
    dueDate: '2025-12-29'
}]; // here we have created a property named name and it's value is 'make dinner' also we have created a property named dueDate and it's value we have assigned as a string.
// now that each todo is an object , we need to update the rest of our code.

renderTodoList();

function renderTodoList(){
    //to combine the HTML together wae're gonna use accumulator pattern.
    let todoListHTML = '';

    for(let i = 0; i< todoList.length; i++){ //from here1 to
        //const todo = todoList[i]; //so here inside the loop each todo is no longer a string. it's an object. so let's just change this variable name to todoObejct to make it more clear. 
        const todoObject = todoList[i]; //so let's just change this variable name to todoObejct to make it more clear. 
        //and now we need to get name and it's due date out of this object. 

        //const name = todoObject.name; //so here the variable name is same as the property name. we actually have a shortcut for this.
        //const dueDate = todoObject.dueDate;
        const {name, dueDate} = todoObject; // so this is called destructuring. this takes the name property out of the object and puts it in the variable also called the name. also we can put here dueDate property too in the same variable. cool right!

        const html =`
            <div>${name}</div> 
            <div>${dueDate}</div>
            <button onclick ="
                todoList.splice(${i}, 1);
                renderTodoList();
            " class="delete-todo-button">Delete</button> 
        `;//here we have created a div instead of a para to create column. here the name div will go in the first column , dueDate div will go in the 2nd column and the button will go in the third column.
        //to style this Delete button we have created a class named delete-todo-button
        
        /*
        const html = `
        <p>
            ${name} ${dueDate}
            <button onclick ="
                todoList.splice(${i}, 1);
                renderTodoList();
            ">Delete</button> 
        </p>
        `;
        */ // remeber template string that string created using backticks have a feature called multiline strings. // this is perfect for writing HTML code. 
        //and finally we updated the todo list. we need to display on the webpage. to display the list we can use this function : function redertodolist();
        //so now instead of inserting todo that is this : ${todo} which no longer exists, we're gonna insert the name and dueDate. 

        // before we continue , we're gonna review a shortcut we can use with objects called Destructuring.

        todoListHTML += html;
    } //here --> this technique is called Generating the HTML
    //console.log(todoListHTML);//it will display this on the console:<p>make cake</p><p>wash cloths</p> . so now that we have all the html elements we can put it on the webpage using the DOM. 

    document.querySelector('.js-todo-list') //so this will get the div element and put it inside our js.
        .innerHTML = todoListHTML; //now every HTML element has a property called .innerHTML which controls HTML inside the element ie here div is the case. and now to put this todolistHTML into this div element we are gonna make the .innerHTML = todolistHTML.
}
function addTodo(){
    const inputElement = document.querySelector('.js-name-input');
    const name = inputElement.value;
    //console.log(name);//this will display whatever we type in the input section. for eg. make dinner . so it will display make dinner in the console. but now we want the values to be stored in an array so for that we will use a method named .push() 

    const dateInputElement = document.querySelector('.js-due-date-input'); // so here we have used DOM . this will get the date selector element and put into our js.
    const dueDate = dateInputElement.value; // so this will  

    todoList.push({
        //name:name,
        //dueDate: dueDate,
        name,
        dueDate
    }); 
    //console.log(todoList);// it will display: (2) ['make', 'break']

    inputElement.value = '';//it will automatically reset the text box.

    renderTodoList();
}

// steps:
// 1. create array to store todos
// 2. when we click "Add"
// 3. get text from textbox. // we can use document.querySelector() for this purpose. so to use this we are gonna put a class in the input element. to get the text out we are gonna use a property of an inputElement called .value
// 4. add it to array
// 5. console.log() the array
// now one more feature we have to add in our todo list is the input area should reset after we add a value.//so for that remember the value property represents the text in the text box, so to change the text in the text box we can simply change the value property.

//2nd version of todo list
// steps:
// 1. loop through the array
// 2. create some HTML code for each todo
// 3. put the HTML on web page.

//main idea of js:
//1.save the data --> in this case we save the data as : const todoList = ['make dinner', 'wash dishes'];
//2. generate the HTML
//3. make it interactive

// now let's create the final version of todo list. 
// here we will start by creating the Delete button. so remember here we are generating the HTML for the todo list. 
//so last step in the process is to make the website interactive.
// so next lets do something with our Delete button when we click that it do something. so to do that we use onclick = "..." attribute. 
//<p>
    //${todo}
        //<button onclick ="
            
        //">Delete</button>
//</p> //so this works exactly like this code which we do in HTML . u can see the code below: 
// //<button onclick="
//    addTodo();
//">Add</button> 
// the only difference now is here we're generating the HTML using js.so when we click on this Delete button we want to remove this todo.so earliere in the lesson we learnt how to delete an element from an array using a method called .splice() 
//
//NOW lets create the date selector in our HTML. 
// so lets go to our HTML and make an input button. 
// we write a type="..." attribute. this attribute determines what kind of input it is. if the type is text which is a default value then it's gonna be a text box. so now if we select the type as date , it's gonna create a date selector. woohooo :D
//now let's go back into our js code. 

//finally let's add css to our project