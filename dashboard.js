import { auth } from "./firebase.js";
import {onAuthStateChanged} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";


onAuthStateChanged(auth, (user) => {
    console.log(user);
    
    if (!user) {
        window.location.href = "index.html"
        return
    }

    document.querySelector("#welcomeMessage").textContent =`Welcome, ${user.email}`
    
})