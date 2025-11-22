let inputs = document.getElementById("inp");
let text = document.querySelector(".text");
let add = document.querySelector(".add");

add.addEventListener("click" , () => {
    if(inputs.value == ""){
        alert("Please Enter a Task")
    }
    else{
        let newelement = document.createElement("ul");
        newelement.innerHTML = inputs.value + ' <span class="del">🗑️</span>';
        text.appendChild(newelement);
        inputs.value="";
        let del = newelement.querySelector('.del');
        del.addEventListener("click" , () => {
            newelement.remove()
        })
        
    }
})








// const but = document.querySelector('.but'); 
// const search = document.querySelector('.search');
// const searchh = document.querySelector('.searchh');
// const helo = document.querySelector('.helo');
//  let tax = searchh.innertext  ;
// but.addEventListener('click', () => {
//     document.getElementById('list').style.display = 'unset';
//     tax = search.innertext;
//     document.getElementById('helo').innertext = tax;
//     helo.value = 'by' ;



//      {
//         const task = document.createElement('li');
//         task.innerText = search.value;
//     }

// });


