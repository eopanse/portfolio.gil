const myRole = 'Munachi Sixtus';
const myName = document.getElementById("username")
myName.textContent += myRole === "" ? "Guest" : myRole;

// const myButton =document.getElementById("clickme")
// myButton.addEventListener('click', event =>{
//     event.target.style.backgroundColor = "red"
//     event.target.textContent = "you've contacted me!"
// })