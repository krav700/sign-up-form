
const emailInput = document.querySelector('input[type="email"');
const emailSpan = document.querySelector(".emailSpan");

const passwordInput = document.querySelector('#password');
const confPassInput = document.querySelector('#conf-password');

const passList = document.querySelector("ul");

//Regex
const capitalRegEx = /[A-Z]/;
const smallRegEx = /[a-z]/;
const numberRegEx = /[0-9]/;
const symbolRegEx = /[!?#,.\\()[\]\/-]/;


passwordInput.addEventListener("keyup", () => {
    if (passwordInput.value.length >= 8) {
        passList.firstElementChild.style.color = "yellowgreen";
    }
    if (passwordInput.value.length < 8) {
        passList.firstElementChild.style.color = "var(--text-color)";
    }

    if (passwordInput.value.match(capitalRegEx)) {
        passList.children[1].style.color = "yellowgreen";
    }
    if (!(passwordInput.value.match(capitalRegEx))) {
        passList.children[1].style.color = "var(--text-color)";
    }

    if (passwordInput.value.match(smallRegEx)) {
        passList.children[2].style.color = "yellowgreen";
    }
    if (!(passwordInput.value.match(smallRegEx))) {
        passList.children[2].style.color = "var(--text-color)";
    }

    if (passwordInput.value.match(numberRegEx)) {
        passList.children[3].style.color = "yellowgreen";
    }
    if (!(passwordInput.value.match(numberRegEx))) {
        passList.children[3].style.color = "var(--text-color)";
    }

    if (passwordInput.value.match(symbolRegEx)) {
        passList.children[4].style.color = "yellowgreen";
    }
    if (!(passwordInput.value.match(symbolRegEx))) {
        passList.children[4].style.color = "var(--text-color)";
    }
});

confPassInput.addEventListener("keyup", () => {
    if (confPassInput.value == passwordInput.value) {
        passList.lastElementChild.style.color = "yellowgreen";
    }

    if (!(confPassInput.value == passwordInput.value)) {
        passList.lastElementChild.style.color = "var(--text-color)";
    }
});

emailInput.addEventListener("blur", () => {
    if (emailInput.matches(":invalid")) {
        emailSpan.style.visibility = "visible";
        if (emailInput.value == "") {
            emailSpan.style.visibility = "hidden";
        }
    }

    if (emailInput.matches(":valid")) {
        emailSpan.style.visibility = "hidden";
    }
});

