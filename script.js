let player = document.querySelector('.player')
let heading = document.querySelector('.heading')

let firstPlayerInput = document.querySelector('.firstPlayerInput')
let firstPlayerBtn = document.querySelector('.firstPlayerBtn')

let secondPlayerInput = document.querySelector('.secondPlayerInput')
let secondPlayerBtn = document.querySelector('.secondPlayerBtn')

let thirdPlayerInput = document.querySelector('.thirdPlayerInput')
let thirdPlayerBtn = document.querySelector('.thirdPlayerBtn')

let errors = document.querySelector('.errors')

firstPlayerBtn.addEventListener('click', () => {
    if (!firstPlayerInput.value || firstPlayerInput.value > 10 || isNaN(firstPlayerInput.value - 0)) {
        errors.innerHTML = "The input should be a valid number and in between 1-10"
    } else {
        errors.innerHTML = "";
        player.innerHTML = "Player 2";
        heading.innerHTML = "Guess the Number, You have 3 chances"
        firstPlayerInput.style = "display: none"
        firstPlayerBtn.style = "display: none"
        secondPlayerInput.style = "display: block"
        secondPlayerBtn.style = "display: block"

    }
});

let guessCounter = 3;
let arr1 = [];

secondPlayerBtn.addEventListener('click', () => {
    if (!secondPlayerInput.value || secondPlayerInput.value > 10 || isNaN(secondPlayerInput.value - 0)) {
        errors.innerHTML = "The input should be a valid number and in between 1-10"
    } else {
        if(firstPlayerInput.value == secondPlayerInput.value){
            arr1.push(1)
        }
        else{
            arr1.push(0)
        }
        --guessCounter;
        if (guessCounter > 0) {
            errors.innerHTML = "";
            heading.innerHTML = `Guess the Number, You have ${guessCounter} more chances`

        }
        else{

            player.innerHTML = "Player 3";
            heading.innerHTML = "Guess the Number, You have 3 chances"
            secondPlayerInput.style = "display: none"
            secondPlayerBtn.style = "display: none"
            thirdPlayerInput.style = "display: block"
            thirdPlayerBtn.style = "display: block"
        }
    }
});

let guessCounter2 = 3;
let arr2 = [];

thirdPlayerBtn.addEventListener('click',()=>{
    if (!thirdPlayerInput.value || thirdPlayerInput.value > 10 || isNaN(thirdPlayerInput.value - 0)) {
        errors.innerHTML = "The input should be a valid number and in between 1-10"
    }
    else{
        if(firstPlayerInput.value == thirdPlayerInput.value){
            arr2.push(1)
        }
        else{
            arr2.push(0)
        }
       --guessCounter2;
       if(guessCounter2 > 0){
         errors.innerHTML = "";
         heading.innerHTML = `Guess the Number, You have ${guessCounter2} more chances`
       }
       else{
        if(arr1.includes(1) && !arr2.includes(1)){
            player.innerHTML = "";
            heading.innerHTML = `Second player has won the match, the number was ${firstPlayerInput.value}`
            thirdPlayerInput.style = "display: none"
            thirdPlayerBtn.style = "display: none"
        }
        else if(arr2.includes(1) && !arr1.includes(1)){
            player.innerHTML = "";
            heading.innerHTML = `Third player has won the match, the number was ${firstPlayerInput.value}`
            thirdPlayerInput.style = "display: none"
            thirdPlayerBtn.style = "display: none"
        }
        else if(arr1.includes(1) && arr2.includes(1)){
            player.innerHTML = "";
            heading.innerHTML = `Both Second and Third player has won the match, the number was ${firstPlayerInput.value}`
            thirdPlayerInput.style = "display: none"
            thirdPlayerBtn.style = "display: none"            
        }
        else{
            player.innerHTML = "";
            heading.innerHTML = `First player has won the match, the number was ${firstPlayerInput.value}`
            thirdPlayerInput.style = "display: none"
            thirdPlayerBtn.style = "display: none"
        }
       }
    }
})