const myButton =document.getElementById("clickme")
  myButton.addEventListener('click', event =>{
     event.target.style.backgroundColor = "red"
    event.target.textContent = "you've contacted me!"