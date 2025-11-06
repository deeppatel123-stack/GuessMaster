randomNumber = Math.round(Math.random() * 100 + 1);
console.log(randomNumber);

userInput = document.querySelector('.userInput');
btn = document.querySelector('#btn');
remainGuess = document.querySelector('.guess');
prevGuess = document.querySelector('.prevGuess');
info = document.querySelector('.info');

playGame = true
numGuess = 10
prevGuessArray = []

remainGuess.innerHTML = `${numGuess}`
btn.addEventListener('click',(e) => {
    if(playGame) {    
        e.preventDefault();
        guess = userInput.value
        console.log(guess);
        validateGuess(guess)
        userInput.value = ''
    }
})

function validateGuess(guess) {
    if(isNaN(guess)){
        message = document.querySelector('.message')
        message.innerHTML = '<span>Enter valid Number</span>'
    } else if (guess>100 || guess<1) {
        message = document.querySelector('.message')
        message.innerHTML = '<span> Enter Number between 1 and 100</span>'
    } else {
        if(guess > randomNumber) {
            message = document.querySelector('.message')
            message.innerHTML = '<span>Value is TOO high</span>'
            prevGuessArray.push(guess)
            checkGuess(guess)
        } else if(guess < randomNumber) {
            message = document.querySelector('.message')
            message.innerHTML = '<span>Value is TOO Low</span>'
            prevGuessArray.push(guess)
            checkGuess(guess)
        } else {
            message = document.querySelector('.message')
            message.innerHTML = '<span>CONGO!!! You Guess the Correct Answer🎉</span>'
            prevGuessArray.push(guess)
            checkGuess(guess)
        }
    }
}

function checkGuess(guess) {
    if(numGuess == 0) {
        prevGuess.innerHTML += ``
        remainGuess.style.color = 'red'
        playGame = false
        message = document.querySelector('.message')
        message.innerHTML = `<span>Game Over!! The correct number was ${randomNumber}.</span>`
        card = document.querySelector('.card')
        form = document.createElement('form')
        form.innerHTML = `<input type="submit" value="Start New Game" id="btn">`
        form.addEventListener('submit',(e) => {
            e.preventDefault()
            window.location.reload()
        })  
        card.appendChild(form)
    } else if(guess == randomNumber) {
        prevGuess.innerHTML += ``
        playGame = false
        
        card = document.querySelector('.card')
        form = document.createElement('form')
        form.innerHTML = `<input type="submit" value="Start New Game" id="btn">`
        form.addEventListener('submit',(e) => {
            e.preventDefault()
            window.location.reload()
        })  
        card.appendChild(form)
    } else {
        prevGuess.innerHTML += `${guess} `
        remainGuess.innerHTML = `${--numGuess}`
    }
}