// const myBox = document.getElementById(`myBox`);
// const myBtn = document.getElementById(`myBtn`);

// myBtn.addEventListener(`click`, event => {
//     myBox.style.backgroundColor = `tomato`;
//     myBox.textContent = `OUCH !🤕`
// });

// myBtn.addEventListener(`mouseover`, event => {
//     myBox.style.backgroundColor = `yellow`;
//     myBox.textContent = `DON'T DO IT🤨`
// })


// myBtn.addEventListener(`mouseout`, event => {
//     myBox.style.backgroundColor = `lightgreen`;
//     myBox.textContent = `punch me😊!`
// });

const myTask = document.getElementById(`myTask`);
const hitBtn = document.getElementById(`hitBtn`);


hitBtn.addEventListener(`click`, event => {
    myTask.style.backgroundColor = `green`;
    myTask.textContent = `shit!😑`
})


hitBtn.addEventListener(`mouseover`, event =>{
    myTask.style.backgroundColor = `blue`;
    myTask.textContent = `ah 😑!`
})

hitBtn.addEventListener(`mouseout`, event => {
    myTask.style.backgroundColor = `lightgreen`;
    myTask.textContent = `push me!`;
})