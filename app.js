document.getElementById("registerForm").addEventListener("submit", function(e){

e.preventDefault();

let name = document.getElementById("name").value;
let email = document.getElementById("email").value;
let mobile = document.getElementById("mobile").value;
let password = document.getElementById("password").value;
let confirmPassword = document.getElementById("confirmPassword").value;
let dob = document.getElementById("dob").value;
let address = document.getElementById("address").value;

let genderInput = document.querySelector('input[name="gender"]:checked');
let gender = genderInput ? genderInput.value : "";

let terms = document.getElementById("terms").checked;

if(password !== confirmPassword){
alert("Passwords do not match");
return;
}

if(!terms){
alert("Accept terms");
return;
}

let userData = {
name,
email,
mobile,
password,
gender,
dob,
address
};

localStorage.setItem("userData", JSON.stringify(userData));

alert("Registration successful");

window.location.href="login.html";

});