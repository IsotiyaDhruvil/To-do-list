let inp = document.querySelector("input");
let btn = document.querySelector("button");
let ul = document.querySelector("ul");

btn.addEventListener("click", function () {
    let inpval = inp.value.trim();

    if(inpval === "") {
        alert("Please enter a task");
        return;
    }

    let li = document.createElement("li");
    li.innerHTML =`<input type="checkbox" class="complet"><span>${inpval}</span> <button class="close">X</button>`;
    ul.appendChild(li);
    inp.value = ""; 
    
    let close = li.querySelector(".close");
    close.addEventListener("click", function () {
        li.remove();
    });

    let complete = li.querySelector(".complet");
    complete.addEventListener("click", function () {
       li.classList.toggle("completed");
    });
});

inp.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        btn.click();
    }
});