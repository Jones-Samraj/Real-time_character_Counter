var textArea = document.getElementById("textArea")
var totalCharacter = document.getElementById("totalCharacter")
var remainingCharacter = document.getElementById("remainingCharacter")
textArea.addEventListener("keyup",()=>{count()})
count()
function count(){
    totalCharacter.textContent = textArea.value.length
    remainingCharacter.textContent = 50-textArea.value.length
}