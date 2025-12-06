const characters = [
    "A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z",
    "a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z",
    "0","1","2","3","4","5","6","7","8","9",
    "~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?","/"
];

function randomChar() {
    return characters[Math.floor(Math.random() * characters.length)];
}

function generatePassword(len) {
    let pwd = "";
    for (let i = 0; i < len; i++) {
        pwd += randomChar();
    }
    return pwd;
}

function generatePasswords() {
    let length = Number(document.getElementById("lengthInput").value);

    if (length < 4 || length > 30 || isNaN(length)) {
        alert("Enter a password length between 4 and 30!");
        return;
    }

    document.getElementById("pass1").textContent = generatePassword(length);
    document.getElementById("pass2").textContent = generatePassword(length);
}

function copyPassword(id) {
    let text = document.getElementById(id).textContent;

    if (!text) {
        alert("Generate a password first!");
        return;
    }

    navigator.clipboard.writeText(text);
    alert("Copied: " + text);
}






