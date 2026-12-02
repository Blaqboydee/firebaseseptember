// Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
  import {getAuth} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
  import {getDatabase} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-database.js";

  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  const firebaseConfig = {
    apiKey: "AIzaSyA_hBix4MmdG1-9kst0QzcsboGatEVFDt0",
    authDomain: "septembercohort-856be.firebaseapp.com",
    projectId: "septembercohort-856be",
    storageBucket: "septembercohort-856be.firebasestorage.app",
    messagingSenderId: "992885079993",
    databaseURL:"https://septembercohort-856be-default-rtdb.firebaseio.com/",
    appId: "1:992885079993:web:064036fab789f853a10068"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  export const auth = getAuth(app);
  export const db = getDatabase(app);

  console.log(app);
  
