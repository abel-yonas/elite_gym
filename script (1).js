const form = document.getElementById("loginForm");
const message = document.getElementById("message");

form.addEventListener("submit", function(e){

  e.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if(email === "admin@gmail.com" && password === "12345"){
    message.style.color = "lightgreen";
    message.innerHTML = "Login Successful!";
  }
  else{
    message.style.color = "red";
    message.innerHTML = "Invalid Email or Password";
  }

});