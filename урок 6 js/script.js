const button_open_window = document.querySelector(".modal_open");
const button_modal_submit = document.querySelector(".modal_submit");
const button_close_window = document.querySelector(".modal_close");
const input_name = document.querySelector(".name");
const input_surname = document.querySelector(".surname");
const modal = document.querySelector(".modal");
const body = document.querySelector("body");
const container = document.querySelector(".container");
const submit = document.querySelector(".modal_submit");
let user_name;
let user_surname;

function close_window() {
    body.classList.remove("dark");
    modal.classList.remove("active");
    input_name.value = "";
    input_surname.value = "";
}

let closest = container.closest(".class");
submit.addEventListener("click", (event)=> {
    event.preventDefault();
    user_name = input_name.value.trim();
    user_surname = input_surname.value.trim();
    if (!user_name || !user_surname) {
        const answer = confirm("Не все поля заполнены! Хотите продолжить?");
        if (!answer) {
            close_window();
        }
    }
    else {
        close_window();
    }
});

button_close_window.addEventListener("click", close_window);
button_open_window.addEventListener("click", () => {
    body.classList.add("dark");
    modal.classList.add("active");
});

container.addEventListener("click", (event) => {
    let target = event.target.closest(".modal");
    if (!target) {
        close_window();
    }
});
