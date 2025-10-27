const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];

// Goal:When you click the button 'generate password' the input fields show the 13 digit password from the character


// Grab the generate password btn
let passwordEl = document.getElementById("password-btn")
// Grap the input fields
let passwordOne = document.getElementById("password-one")
let passwordTwo = document.getElementById("password-two")



// Random character function
function getRandomCharacters() {
  let password = ""

  for (let i=0; i < 14; i++) {
    let ranChar = Math.floor(Math.random() * characters.length)
    password += characters[ranChar]
  }

  passwordOne.value = password
  
}

function getRandomCharactersTwo() {
  let password = ""

  for (let i=0; i < 14; i++) {
    let ranChar = Math.floor(Math.random() * characters.length)
    password += characters[ranChar]
  }

  passwordTwo.value = password
  
}




