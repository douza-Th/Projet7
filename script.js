
let isLogin = true;

   function toggleForm() {
    isLogin = !isLogin;
    document.getElementById("formTitle").innerText = isLogin ? "connexion" : "Inscription";
    document.querySelector("button").innerText = isLogin ? "Se connecter" : "S'inscrire";
    document.querySelector(".switch").innerText = isLogin ? "Pas de compte ?" : "Inscrivez-vous"
    document.getElementById("confirmPassword").style.display = isLogin ? "none" : "block";
    document.getElementById("errorBox").innerText = " ";

   }

   function handleAction(){
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const errorBox = document.getElementById("errorBox");

    errorBox.innerText = " ";

    if (username === " " || password === " "){
        errorBox.innerText = "veuillez remplir tous les champs.";
        return;
    }

    if (!isLogin && password.length < 6){
        errorBox.innerText = "le mot de passe doit contenir au moins 6 caractères.";
        return;
    }

    if (!isLogin && password !== confirmPassword){
        errorBox.innerText = "Les mots de passe ne correspondent pas.";
        return;
    }
    if (isLogin){
        const savedUser = localStorage.getItem("user");
        const savedPass = localStorage.getItem("pass");

        if (username === savedUser && password === savedPass){
            alert("connexion réussie !");
        }else{
            errorBox.innerText = "Nom d'utilisateur ou mot de passe incorrect.";
        }

    }else {
        if (localStorage.getItem("user") === username){
            errorBox.innerText = "ce nom d'utilisateur est déja utilisé.";
            return;
        }
        localStorage.setItem("user", username);
        localStorage.setItem("pass", password);
        alert("Inscription réussie ! Vous pouvez maintenant vous connecter.");
        toggleForm();
    }
   }