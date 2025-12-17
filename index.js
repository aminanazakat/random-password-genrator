let passwordEL1 = document.getElementById("password1");
let passwordEL2 = document.getElementById("password2");
let passLength = document.getElementById("length");


const characters =["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P",
    "Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j",
    "k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", 
    "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")",
    "_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?","/"
];

function generatePassword() {
  let passwordLength = passLength.value;

  passwordEL1.value = "";
  passwordEL2.value = "";

  for (let i = 0; i < passwordLength; i++) {
    let randomIndex1 = Math.floor(Math.random() * characters.length);
    console.log(randomIndex1);
    let randomIndex2 = Math.floor(Math.random() * characters.length);

    passwordEL1.value += characters[randomIndex1];
    passwordEL2.value += characters[randomIndex2];
  }
}
generatePassword();



 