
let form = document.getElementById("feedback-form");
let feedbackDisplay = document.getElementById("feedback-display");

let nameInput = document.getElementById("name");
let emailInput = document.getElementById("email");
let commentsInput = document.getElementById("comments");

let nameTip = document.getElementById("name-tip");
let emailTip = document.getElementById("email-tip");
let charCount = document.getElementById("char-count");

commentsInput.addEventListener("input", () => { 
    charCount.textContent = "Characters: " + 
    commentsInput.value.length; 
});

//tooltips using mouseover & mouseout
form.addEventListener("mouseover", (event) => {
    if (event.target.id === "name") {
        nameTip.textContent = "Enter your name";
    } 
    if (event.target.id === "email") {
        emailTip.textContent = "Enter your email";
    }
    
});

form.addEventListener("mouseout", (event) => {
    if (event.target.id === "name")  {
        nameTip.textContent = "";
    }
    if (event.target.id === "email") {
        emailTip.textContent = "";
    }
})

form.addEventListener("click", (event) => {
    event.stopPropagation();

});
//form submission
form.addEventListener("submit", (e) => {
    e.preventDefault(); 

    if (nameInput.value === "" || emailInput.value === "" || commentsInput.value === "") {
        alert("please fill in all fields");
    }

    else {
        let entry = document.createElement("div");
        entry.textContent = "Name: " + nameInput.value + " | Email: " + emailInput.value + " | Comments: " + commentsInput.value;
        feedbackDisplay.appendChild(entry);

        nameInput.value = "";
        emailInput.value = "";
        commentsInput.value = "";
        charCount.textContent = "Characters: 0";
    }
});