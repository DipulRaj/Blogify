// ===================== Create Post Client Side Validation ===============================

const form = document.getElementById("form");

if (form) {
  form.addEventListener("submit", function (event) {
    const titleItem = document.getElementById("title");
    const categoryItem = document.getElementById("category");
    const imageItem = document.getElementById("image");
    const contentItem = document.getElementById("content");

    const title = titleItem.value.trim();
    const category = categoryItem.value.trim();
    const image = imageItem.value.trim();
    const content = contentItem.value.trim();

    let isValid = true;

    if (title.length < 10) {
      setError(titleItem, "Title must be at least 10 characters");
      isValid = false;
    } else {
      setSuccess(titleItem);
    }

    if (category === "") {
      setError(categoryItem, "Please select a category");
      isValid = false;
    } else {
      setSuccess(categoryItem);
    }

    // if (image === "") {
    //   setError(imageItem, "Image URL can't be empty");
    //   isValid = false;
    // } else {
    //   setSuccess(imageItem);
    // }

    if (content.length < 50) {
      setError(contentItem, "Content must be at least 50 characters");
      isValid = false;
    } else {
      setSuccess(contentItem);
    }

    if (!isValid) {
      event.preventDefault();
      return;
    }
  });
}


// ===================== Registration Form Client Side Validation ===============================

const registerForm = document.getElementById("registerForm");
if (registerForm) {
  registerForm.addEventListener("submit", function (event) {
    const formName = document.getElementById("name");
    const formUsername = document.getElementById("username");
    const formEmail = document.getElementById("email");
    const formPassword = document.getElementById("password");
    const formConPass = document.getElementById("conPass");

    const name = formName.value.trim();
    const username = formUsername.value.trim();
    const email = formEmail.value.trim();
    const password = formPassword.value;
    const conPass = formConPass.value;

    const nameRegex = /^[A-Za-z\s]+$/;
    const usernameRegex = /^(?=.*[A-Za-z])[A-Za-z0-9_]{3,20}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    isUserValid = true;

    if(name.length < 3 || name.length > 50 ||  !nameRegex.test(name)){
      setError(formName, "Name must be 3-50 letters only");
      isUserValid = false;
    }else{
      setSuccess(formName);
    }

    if(username.length < 3 || username.length > 20 || !usernameRegex.test(username)){
      setError(formUsername, "Username must be 3-20 characters only");
      isUserValid = false;
    }else{
      setSuccess(formUsername);
    }

    if(!emailRegex.test(email)){
      setError(formEmail, "Please enter a valid email address");
      isUserValid = false;
    }else{
      setSuccess(formEmail);
    }

    if(password.length < 6 || password.length > 30){
      setError(formPassword, "Password must be 6-30 characters only");
      isUserValid = false;
    }else{
      setSuccess(formPassword);
    }

    if(password.length < 6 || password !== conPass){
      setError(formConPass, "Password doesn't match");
      isUserValid = false;
    }else{
      setSuccess(formConPass);
    }

    if(!isUserValid){
      event.preventDefault();
      return;
    }

  });
}


// ===================== Login Form Client Side Validation ===============================

const loginForm = document.getElementById("loginForm");
if(loginForm){
  loginForm.addEventListener("submit", function(event){

    const formEmail = document.getElementById("email");
    const formPassword = document.getElementById("password");


    const email = formEmail.value.trim();
    const password = formPassword.value;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    isUserValid = true;

    if(!emailRegex.test(email)){
      setError(formEmail, "Please enter a valid email address");
      isUserValid = false;
    }else{
      setSuccess(formEmail);
    }

    if(password.length < 1){
      setError(formPassword, "Password required");
      isUserValid= false;
    }else{
      setSuccess(formPassword);
    }

    if(!isUserValid){
      event.preventDefault();
      return;
    }
    
  })
}


// ===================== Function For Client Side Validation ===============================

function setError(inputEle, msg) {
  const parentElement = inputEle.parentElement;
  parentElement.classList.add("error");
  parentElement.classList.remove("success");

  const small = parentElement.querySelector(".small");
  small.innerText = msg;
}

function setSuccess(inputEle) {
  const parentElement = inputEle.parentElement;
  parentElement.classList.remove("error");
  parentElement.classList.add("success");
}


const dashboardUserIcon = document.getElementById("dashboard-user-icon");

if(dashboardUserIcon){
  dashboardUserIcon.addEventListener("click", ()=>{
    const userDashboardContainer = document.getElementById("user-dashboard-container");

    if(userDashboardContainer.style.display === "none"){
      userDashboardContainer.style.display = "block";
    }else{
      userDashboardContainer.style.display = "none"
    }
  });
}