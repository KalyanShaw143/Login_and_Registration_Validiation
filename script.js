const registerForm = document.getElementById("register-form");
const loginForm = document.getElementById("login-form");
const toLogin = document.getElementById("to-login");
const toRegister = document.getElementById("to-register");
const message = document.getElementById("message");


toLogin.addEventListener("click", () => {
  registerForm.style.display = "none";
  loginForm.style.display = "block";
  document.getElementById("form-title").innerText = "Login";
  message.innerText = "";
});


toRegister.addEventListener("click", () => {
  loginForm.style.display = "none";
  registerForm.style.display = "block";
  document.getElementById("form-title").innerText = "Register";
  message.innerText = "";
});


registerForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const username = document.getElementById("reg-username").value.trim();
    const email = document.getElementById("reg-email").value.trim();
    const password = document.getElementById("reg-password").value.trim();

    if(!username || !email || !password){
        message.innerText = "All fields are required!!!";
        return;
    }

    const userData = {
        username, email, password
    };

    console.log(userData);

    localStorage.setItem("user",JSON.stringify(userData));
    const saveData = localStorage.getItem(userData);

    message.style.color = "green";
    message.innerText = "Registration successful!!! You can now log in.";

});


loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("login-email").value.trim();
    const password = document.getElementById("login-password").value.trim();

    const userData = JSON.parse(localStorage.getItem("user"));

    if(!userData){
        message.innerText = "No user register!!!! Please register first !!!";
        return;
    }

    if(email === userData.email && password === userData.password){
        message.style.color = "green";
        message.innerText = "Welcom!! Your are logged in !!";

        alert("Your are Logged In Successfully !!!");
    }else{
        message.innerText = "Invalid User !!!";
    }
});
