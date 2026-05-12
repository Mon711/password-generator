const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];

function generatePasswords() {
    const pswdLen  = document.getElementById("length-input").value;

    let password1 = "";
    let password2 = "";

    for (let i = 0; i < pswdLen; i++) {
        const randIndex1 = Math.floor(Math.random() * characters.length);
        const randIndex2 = Math.floor(Math.random() * characters.length);

        password1 += characters[randIndex1];
        password2 += characters[randIndex2];
    }

    document.getElementById("password-one").textContent = password1;
    document.getElementById("password-two").textContent = password2;
}


