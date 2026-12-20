const left = document.getElementById("left");
const right = document.getElementById("right");
const racecar = document.getElementById("racecar");
const hey = document.getElementById("hey");
const airplane = document.getElementById("airplane");
//const test =  document.getElementById("test");
/*left.addEventListener("click", () =>{
     test.style.backgroundColor= "red";
})*/
/*left.addEventListener("click", () => {
    let currentMargin;
    currentMargin = parseFloat(getComputedStyle(racecar).marginLeft);
    if(currentMargin == -230){
        currentMargin == -230
    }
    else{
    racecar.style.marginLeft = (currentMargin - 10) + "px";
    console.log(racecar.style.marginLeft);
    }
});


right.addEventListener("click", () => {
    currentMargin = parseFloat(getComputedStyle(racecar).marginLeft);
    if(currentMargin == 230){
currentMargin == 230
    }
    else{
    racecar.style.marginLeft = (currentMargin + 10) + "px";
    console.log(racecar.style.marginLeft);
    }
});*/

let movement;

left.addEventListener("mousedown", () => {
currentMargin = parseFloat(getComputedStyle(racecar && airplane).marginLeft);
movement = setInterval(()=> {
    currentMargin = parseFloat(getComputedStyle(racecar && airplane).marginLeft) || 0;
    
    if(currentMargin ==-230){
        currentMargin=-230;
    }
    else{
    [racecar,airplane].forEach(item =>{item.style.marginLeft = (currentMargin - 10) + "px";
})
}
}, 50);
}
    
);
document.addEventListener("mouseup", () => {
    clearInterval(movement);
});

right.addEventListener("mousedown", () => {
    currentMargin = parseFloat(getComputedStyle(racecar && airplane).marginLeft);
    
movement = setInterval(()=> {
    currentMargin = parseFloat(getComputedStyle(racecar && airplane).marginLeft) || 0;
    if(currentMargin == 230){
currentMargin = 230
    }
    else{
     [racecar,airplane].forEach(item =>{item.style.marginLeft = (currentMargin + 10) + "px";
})
}
}, 50);
    }
);
document.addEventListener("mouseup", () => {
    clearInterval(movement);
});

 movement;

hey.addEventListener("click", ()=> {
    racecar.replaceWith(airplane);
})

document.addEventListener("keydown", function(moveLeftorright) {
    if(moveLeftorright.key === "ArrowLeft") {
        currentMargin = parseFloat(getComputedStyle(racecar && airplane).marginLeft);
movement = setInterval(()=> {
    currentMargin = parseFloat(getComputedStyle(racecar && airplane).marginLeft) || 0;
    
    if(currentMargin ==-230){
        currentMargin=-230;
    }
    else{
    [racecar,airplane].forEach(item =>{item.style.marginLeft = (currentMargin - 10) + "px";
})
}
}, 50)
    };
    if(moveLeftorright.key === "ArrowRight") {
    currentMargin = parseFloat(getComputedStyle(racecar && airplane).marginLeft);
    
movement = setInterval(()=> {
    currentMargin = parseFloat(getComputedStyle(racecar && airplane).marginLeft) || 0;
    if(currentMargin == 230){
currentMargin = 230
    }
    else{
     [racecar,airplane].forEach(item =>{item.style.marginLeft = (currentMargin + 10) + "px";
})
}
}, 50);
    }
});