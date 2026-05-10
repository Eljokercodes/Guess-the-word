let inputs = document.querySelector('.tries');
let currentWords = 6 ;
let currentInputs = 6;
let currentTry = 1 ;
let msg ; 
let currentHint = 2; 
let butt ; 
const words = [
    "planet",
    "silver",
    "market",
    "friend",
    "golden",
    "secret",
    "button",
    "travel",
    "window",
    "flower",
    "castle",
    "rocket",
    "forest",
    "island",
    "pencil",
    "orange",
    "doctor",
    "school",
    "charge",
    "bridge"
];
let randomWord = Math.floor(Math.random() * words.length);
let guessWord = words[randomWord]

window.onload = function (){
    theGame()
}


function theGame(){
    for(let i=1 ; i<=currentInputs ; i++){
        let theDiv = document.createElement('div');
        theDiv.classList.add('try');
        theDiv.classList.add(`Try-${i}`)
        let span = document.createElement('span');
        span.innerHTML=`Try ${i}`;
        theDiv.appendChild(span);
        if(i != 1 ){
            theDiv.classList.add('disabled');
        }
        for(let j=1 ; j<=currentWords;j++){
            let theInput = document.createElement('input');
            theInput.type = 'text';
            theInput.maxLength = '1';
            theInput.id = `Try${i}-letter${j}`;
            theDiv.appendChild(theInput);
        }
        inputs.appendChild(theDiv);
    }
    let Div = document.createElement('div');
    Div.className = 'btn';
    let button = document.createElement('button');
    button.className = 'check';
    button.innerHTML = 'Check Word';
    butt = document.createElement('button');
    butt.className = 'hint';
    butt.innerHTML = `<span>${currentHint}</span> Hints`;
    Div.appendChild(button);
    Div.appendChild(butt);
    inputs.appendChild(Div);
    msg = document.createElement('div');
    msg.className = 'msg';
    let br = document.createElement('br');
    let spann = document.createElement('span');
    spann.className = 'the-word';
    msg.appendChild(br);
    msg.appendChild(spann);
    inputs.appendChild(msg);
    inputs.children[0].children[1].focus();
    let disabledInputs= document.querySelectorAll('.disabled input');
    disabledInputs.forEach((input)=> input.disabled =true);


    let allTries = document.querySelectorAll('input');
    
    allTries.forEach((input ,index) =>{
        input.addEventListener('input' , function(e){
            this.value = this.value.toUpperCase();
            if(this.value !==''){
            let nextInput = allTries[index + 1];
            if(nextInput){nextInput.focus()}
        }
        
        })
        input.addEventListener('keydown' , function(e){
            if(e.key ==='ArrowRight'){
                let nextInput = allTries[index + 1];
            if(nextInput){nextInput.focus()}
            }else if(e.key ==='ArrowLeft'){
                let prevInput = allTries[index - 1];
            if(prevInput){prevInput.focus()}
            }
        })
    })
    button.onclick = function(){
        checkTheWord()
    }
    butt.onclick = function(){
    theHint()
}
    
    
}
console.log(guessWord)

function checkTheWord(){
    let succes = true
    for(let j=1 ; j<=currentWords ; j++ ){
        let theInputField = document.querySelector(`#Try${currentTry}-letter${j}`);
        let letter = theInputField.value.toLowerCase();
        if(guessWord[j - 1] ===letter){
            theInputField.classList.add('yes-the-game')
        }else if (guessWord.includes(letter) && letter !=='' ){
            theInputField.classList.add('no-the-game');
            succes = false
        }else{
            theInputField.classList.add('not-the-game');
            succes = false
        }
        

    }
    if(succes){
    msg.innerHTML = `You Win The word is<br> <span class="the-word">${guessWord.toUpperCase()}</span>`;
    
    }else{
        
        let currentInputs = document.querySelectorAll(`.Try-${currentTry} input`);
        currentInputs.forEach((input)=>{input.disabled = true});
        let theTry = document.querySelector(`.Try-${currentTry}`);
        theTry.classList.remove('disabled')
        currentTry++;
        let disabledInputs = document.querySelectorAll(`.Try-${currentTry} input`);
        disabledInputs.forEach((input)=> input.disabled = false);
        let nextTry = document.querySelector(`.Try-${currentTry}`);
        if (nextTry){
            nextTry.classList.remove('disabled');
            nextTry.children[1].focus()
        }else{
            msg.innerHTML = `You Lost The word is<br> <span class="the-word">${guessWord.toUpperCase()}</span>`;
        }
    }
    
}



function theHint(){
    currentHint--;

    butt.innerHTML = `<span>${currentHint}</span> Hints`;

    if(currentHint === 0){
        butt.disabled = true;
    }

    let enabledInputs = document.querySelectorAll('input:not([disabled])');

    let emptyInputs = Array.from(enabledInputs).filter(
        (input) => input.value === ''
    );

    if(emptyInputs.length > 0){

        let randomIndex = Math.floor(Math.random() * emptyInputs.length);

        let hintInput = emptyInputs[randomIndex];

        
        let position = parseInt(
            hintInput.id.split('letter')[1]
        ) - 1;

        hintInput.value = guessWord[position].toUpperCase();
    }
}