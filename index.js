let question = [
    {
        question : 'what is the fullform of HTML?',
        options : ['Hyper Language',"Hyper text markup  language","Language","None of the above"],
        correctOption : ['Hyper text markup  language']
    },
    {
        question : 'what is the fullform of CSS?',
        options : ["Cascadin Style Sheet",'Hyper Language',"Language","None of the above"],
        correctOption : ['Cascadin Style Sheet']
    },
    {
        question : 'what is the fullform of JS?',
        options : ['Hyper Language',"Language","Java Script","None of the above"],
        correctOption : ['Java Script']
    },
    {
        question : 'what is the fullform of SQL?',
        options : ["Structured Query Language",'Hyper Language',"Language","None of the above"],
        correctOption : ['Structured Query Language']
    }
]

let instructions = document.getElementById('instructionsContainer');
let questions = document.getElementById('questionsContainer');
let results = document.getElementById('resultsContainer');
let startBtn = document.getElementById('startBtn');
let quest = document.getElementById('quest');
let btns = document.getElementsByClassName('btn');
let result = document.getElementById('results')
let marks = 0;
let count = 0;
let is_clicked = false;

instructions.style.display = 'block';
questions.style.display = 'none';
results.style.display = 'none';

startBtn.onclick = function(){
    if(count == question.length){
        instructions.style.display = 'none';
        questions.style.display = 'none';
        results.style.display = 'block';
        startBtn.textContent = 'Reset';
        result.textContent = 'Marks: '+marks;
        return 
    }
    instructions.style.display = 'none';
    questions.style.display = 'block';
    results.style.display = 'none'; 
    startBtn.textContent = 'Next';

    quest.textContent = question[count].question;
    for(let i=0;i<=3;i++){
        btns[i].textContent = question[count].options[i];
        btns[i].style.backgroundColor = 'white'
    }
    count+=1
    is_clicked = false
}

for(let i=0;i<=3;i++){
    btns[i].onclick = function(){
        if(is_clicked){
            return
        }
        is_clicked = true;
        if(btns[i].textContent == question[count-1].correctOption){
            btns[i].style.backgroundColor = 'green';
            marks+=2;
        }else{
        btns[i].style.backgroundColor = 'red'
        marks-=1;

        for(let i=0;i<=3;i++){
            if(btns[i].textContent == question[count-1].correctOption){
                btns[i].style.backgroundColor = 'green'
            }
        }

        }
    }
    
}
