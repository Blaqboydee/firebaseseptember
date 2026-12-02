import { auth } from "./firebase.js";

import {createUserWithEmailAndPassword} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

const emailInput = document.querySelector("#email");
const passwordinput = document.querySelector("#password");
const message = document.querySelector("#message");


document.querySelector("#signupBtn").addEventListener("click", async () => {
    try {
        await createUserWithEmailAndPassword(auth, emailInput.value, passwordinput.value);
    } catch (error) {
        message.textContent = error.code;
    }
})


console.log(emailInput, passwordinput, message);
