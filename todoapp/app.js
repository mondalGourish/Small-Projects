// let todo = [];
// let req = prompt("Please enter your request:");
// //console.log(req);
// while(true){
//     if(req=="quit"){
//         console.log("Quitting app");
//         break;
//     }
//     if(req=="list"){
//         console.log("-------------");
//         for(let i=0; i<todo.length; i++){
//             console.log(i, todo[i]);
//         }
//         console.log("-------------");
//     }else if(req=="add"){
//         let newTask = prompt("Enter new task:");
//         todo.push(newTask);
//         console.log("Task added");
//     }else if(req == "delete"){
//         let idx = prompt("Enter the task index to delete:");
//         todo.splice(idx,1);
//         console.log("task deleted");
//     }else{
//         console.log("Wrong request.");
//     }
//     req = prompt("Please enter your request:");

// }

let btn = document.querySelector("button");
let ul = document.querySelector("ul");
let inp = document.querySelector("input");

btn.addEventListener('click', function(){
    let item = document.createElement("li");
    item.innerText = inp.value;


    let delBtn = document.createElement("button");
    delBtn.innerText = "delete";
    delBtn.classList.add("delete");

    item.appendChild(delBtn);
    ul.appendChild(item);
    inp.value="";
});

//delete each item upon the click on the delete button of the respective item
ul.addEventListener('click', function(event){
    if(event.target.nodeName == "BUTTON"){
        let listItem = event.target.parentElement;
        listItem.remove();
        console.log("deleted");
    }
});