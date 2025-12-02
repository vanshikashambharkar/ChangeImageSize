let image = document.getElementById("image");
let pixelValue = document.getElementById("pixelValue");
let alertMsg = document.getElementById("alertMsg");

let size = 100;
image.style.width = size + "px";
image.style.height = size + "px";
pixelValue.textContent = `Size: ${size}px`;


function onInscrement() {

    if (size < 340) {
       size = size + 15;                        
        image.style.width = size + "px";
        image.style.height = size + "px";
        pixelValue.textContent = `Size: ${size}px`;
        alertMsg.textContent = "";
        

    } 
    else {
        alertMsg.textContent = "Alert: The image has reached 340px. You cannot increase further!";
        alertMsg.style.color = "red";
    }
}

function onDecrement() {
    if (size > 100) {
        size = size - 15;                         
        image.style.width = size + "px";
        image.style.height = size + "px";
        pixelValue.textContent = `Size: ${size}px`;
        alertMsg.textContent = "";
        

    } else {
       alertMsg.textContent = "Alert: The image has reached 100px. You cannot decrease further!";
       alertMsg.style.color = "red";
    }
}

