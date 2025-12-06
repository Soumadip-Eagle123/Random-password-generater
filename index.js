const characters = [
    "A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z",
    "a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z",
    "0","1","2","3","4","5","6","7","8","9",
    "~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?","/"
];

let pass1 = document.getElementById("pass1");
let pass2 = document.getElementById("pass2");
let lengthInput = document.getElementById("lengthInput");

function randomChar() {
    return characters[Math.floor(Math.random() * characters.length)];
}

function generatePassword(length) {
    let pwd = "";
    for (let i = 0; i < length; i++) {
        pwd += randomChar();
    }
    return pwd;
}

function generatePasswords() {
    let length = Number(lengthInput.value);

    if (length < 4 || length > 30 || isNaN(length)) {
        alert("Enter a length between 4 and 30!");
        return;
    }

    pass1.textContent = generatePassword(length);
    pass2.textContent = generatePassword(length);
}





