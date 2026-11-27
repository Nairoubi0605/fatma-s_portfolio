// Menu mobile : afficher ou cacher les liens de navigation.
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");

if (menuButton && navigation) {
    menuButton.addEventListener("click", function () {
        navigation.classList.toggle("open");

        // Mettre à jour l'état du bouton pour l'accessibilité.
        const menuIsOpen = navigation.classList.contains("open");
        menuButton.setAttribute("aria-expanded", menuIsOpen);

        if (menuIsOpen) {
            menuButton.textContent = "✕";
        } else {
            menuButton.textContent = "☰";
        }
    });
}

// Mode sombre : le choix est sauvegardé dans le navigateur.
const themeButton = document.querySelector(".theme-toggle");

if (themeButton) {
    // Lire le thème choisi lors de la dernière visite.
    const savedTheme = localStorage.getItem("portfolio-theme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark");
        themeButton.textContent = "☀";
    }

    themeButton.addEventListener("click", function () {
        document.body.classList.toggle("dark");

        if (document.body.classList.contains("dark")) {
            localStorage.setItem("portfolio-theme", "dark");
            themeButton.textContent = "☀";
        } else {
            localStorage.setItem("portfolio-theme", "light");
            themeButton.textContent = "☾";
        }
    });
}

// Validation du formulaire de contact.
const contactForm = document.querySelector("#contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        // Récupérer les champs du formulaire.
        const fields = ["nom", "prenom", "email", "objet", "message"];
        let formIsValid = true;

        // Supprimer les anciennes erreurs.
        document.querySelectorAll(".error-message").forEach(function (error) {
            error.textContent = "";
        });
        document.querySelectorAll(".form-group input, .form-group select, .form-group textarea").forEach(function (field) {
            field.classList.remove("invalid");
        });

        fields.forEach(function (fieldName) {
            const field = document.getElementById(fieldName);
            const error = field.parentElement.querySelector(".error-message");
            let errorText = "";

            if (field.value.trim() === "") {
                errorText = "Ce champ est obligatoire.";
            } else if (fieldName === "email") {
                // Vérifier simplement le format de l'adresse email.
                const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailPattern.test(field.value.trim())) {
                    errorText = "Veuillez entrer une adresse email valide.";
                }
            } else if (fieldName === "message" && field.value.trim().length < 20) {
                errorText = "Le message doit contenir au moins 20 caractères.";
            }

            if (errorText !== "") {
                error.textContent = errorText;
                field.classList.add("invalid");
                formIsValid = false;
            }
        });

        // Afficher la confirmation et vider le formulaire si tout est correct.
        const successMessage = document.querySelector("#form-success");

        if (formIsValid) {
            successMessage.textContent = "Votre formulaire est valide. Merci pour votre message !";
            contactForm.reset();
        } else {
            successMessage.textContent = "";
        }
    });
}
