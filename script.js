
// ==========================================
// STUVERA - AUTHENTIFICATION
// ==========================================

console.log("STUVERA is running!");


// ==========================================
// RÉCUPÉRATION DES ÉLÉMENTS HTML
// ==========================================

const authPage = document.getElementById("auth-page");
const dashboard = document.getElementById("dashboard");
const authHome = document.getElementById("auth-home");

const formInscription = document.getElementById("form-inscription");
const formConnexion = document.getElementById("form-connexion");

const dashboardHome = document.getElementById("dashboard-home");
const studentsContent = document.getElementById("students-content");

const studentForm = document.getElementById("student-form");
const addStudentButton = document.getElementById("add-student");
const cancelStudentButton = document.getElementById("cancel-student");
const studentSubmit = document.getElementById("student-submit");
const studentsList = document.getElementById("students-list");

const studentNiveau = document.getElementById("student-niveau");

const rechercheInput = document.getElementById("recherche-etudiant");

const filtreSpecialite = document.getElementById("filtre-specialite");
const filtreAnnee = document.getElementById("filtre-annee");
const resetFiltres = document.getElementById("reset-filtres");

const triNom = document.getElementById("tri-nom");

let termeRecherche = "";


// ==========================================
// COMPTES ENREGISTRÉS
// ==========================================

let utilisateurs =
    JSON.parse(localStorage.getItem("stuvera_users")) || [];


// ==========================================
// LISTE DES ÉTUDIANTS
// ==========================================

let etudiants =
    JSON.parse(localStorage.getItem("stuvera_students")) || [];


// -1 signifie qu'on ajoute un étudiant.
// Un autre nombre représente l'index à modifier.

let indexModification = -1;


// ==========================================
// NAVIGATION ENTRE LES FORMULAIRES
// ==========================================

document.getElementById("show-inscription")
    .addEventListener("click", function() {

        authHome.hidden = true;
        formConnexion.hidden = true;
        formInscription.hidden = false;

    });


document.getElementById("show-connexion")
    .addEventListener("click", function() {

        authHome.hidden = true;
        formInscription.hidden = true;
        formConnexion.hidden = false;

    });


document.getElementById("go-connexion")
    .addEventListener("click", function(event) {

        event.preventDefault();

        formInscription.hidden = true;
        formConnexion.hidden = false;

    });


document.getElementById("go-inscription")
    .addEventListener("click", function(event) {

        event.preventDefault();

        formConnexion.hidden = true;
        formInscription.hidden = false;

    });


// ==========================================
// RETOUR À L'ACCUEIL
// ==========================================

function retourAccueil(event) {

    event.preventDefault();

    formInscription.hidden = true;
    formConnexion.hidden = true;
    authHome.hidden = false;

}

document.getElementById("back-home")
    .addEventListener("click", retourAccueil);

document.getElementById("back-home-2")
    .addEventListener("click", retourAccueil);


// ==========================================
// INSCRIPTION
// ==========================================

formInscription.addEventListener("submit", function(event) {

    event.preventDefault();

    const nom =
        document.getElementById("nom").value.trim();

    const prenom =
        document.getElementById("prenom").value.trim();

    const email =
        document.getElementById("email-inscription")
            .value.trim().toLowerCase();

    const password =
        document.getElementById("password-inscription").value;

    const confirmation =
        document.getElementById("confirmation").value;


    // VÉRIFIER LE MOT DE PASSE

    if (password.length < 6) {

        alert("Le mot de passe doit contenir au moins 6 caractères.");

        return;

    }


    // VÉRIFIER LA CONFIRMATION

    if (password !== confirmation) {

        alert("Les mots de passe ne correspondent pas !");

        return;

    }


    // VÉRIFIER SI LE COMPTE EXISTE

    const utilisateurExiste = utilisateurs.find(function(user) {

        return user.email === email;

    });


    if (utilisateurExiste) {

        alert("Cette adresse e-mail possède déjà un compte.");

        return;

    }


    // CRÉER UN NOUVEL UTILISATEUR

    const nouvelUtilisateur = {

        nom: nom,
        prenom: prenom,
        email: email,
        password: password

    };


    utilisateurs.push(nouvelUtilisateur);


    // SAUVEGARDER LE COMPTE

    localStorage.setItem(
        "stuvera_users",
        JSON.stringify(utilisateurs)
    );


    alert("Compte créé avec succès !");

    formInscription.reset();

    formInscription.hidden = true;
    formConnexion.hidden = false;

    document.getElementById("email").value = email;

});


// ==========================================
// CONNEXION
// ==========================================

formConnexion.addEventListener("submit", function(event) {

    event.preventDefault();

    const email =
        document.getElementById("email")
            .value.trim().toLowerCase();

    const password =
        document.getElementById("mot-de-passe").value;


    utilisateurs =
        JSON.parse(localStorage.getItem("stuvera_users")) || [];


    // RECHERCHER L'UTILISATEUR

    const utilisateur = utilisateurs.find(function(user) {

        return user.email === email &&
               user.password === password;

    });


    if (utilisateur) {

        alert("Connexion réussie !");


        // ENREGISTRER LA SESSION

        localStorage.setItem(
            "stuvera_session",
            JSON.stringify({

                nom: utilisateur.nom,
                prenom: utilisateur.prenom,
                email: utilisateur.email

            })
        );


        afficherDashboard(utilisateur);

    } else {

        alert("E-mail ou mot de passe incorrect !");

    }

});


// ==========================================
// AFFICHER LE DASHBOARD
// ==========================================

function afficherDashboard(utilisateur) {

    authPage.hidden = true;
    dashboard.hidden = false;

    document.getElementById("welcome-user").textContent =
        "Bienvenue " + utilisateur.prenom +
        " " + utilisateur.nom + " !";

    afficherAccueil();

}


// ==========================================
// NAVIGATION DASHBOARD / ÉTUDIANTS
// ==========================================

function afficherEtudiants() {

    dashboardHome.hidden = true;
    studentsContent.hidden = false;

    afficherEtudiantsTableau();

}


function afficherAccueil() {

    studentsContent.hidden = true;
    dashboardHome.hidden = false;

}


// BOUTON GÉRER LES ÉTUDIANTS

document.getElementById("manage-students")
    .addEventListener("click", function() {

        afficherEtudiants();

    });


// LIEN ÉTUDIANTS

document.getElementById("students-link")
    .addEventListener("click", function(event) {

        event.preventDefault();

        afficherEtudiants();

    });


// LIEN TABLEAU DE BORD

document.getElementById("dashboard-link")
    .addEventListener("click", function(event) {

        event.preventDefault();

        afficherAccueil();

    });


// ==========================================
// DÉCONNEXION
// ==========================================

document.getElementById("logout")
    .addEventListener("click", function() {

        localStorage.removeItem("stuvera_session");

        dashboard.hidden = true;
        authPage.hidden = false;

        authHome.hidden = false;
        formConnexion.hidden = true;
        formInscription.hidden = true;

        studentForm.hidden = true;
        studentForm.reset();

        indexModification = -1;

        studentSubmit.textContent = "Enregistrer";

        formConnexion.reset();

    });


// ==========================================
// DARK MODE
// ==========================================

document.getElementById("dark-mode")
    .addEventListener("click", function() {

        document.body.classList.toggle("dark");

        if (document.body.classList.contains("dark")) {

            this.textContent = "☀️ Mode clair";

            localStorage.setItem("stuvera_theme", "dark");

        } else {

            this.textContent = "🌙 Mode sombre";

            localStorage.setItem("stuvera_theme", "light");

        }

    });


// ==========================================
// OUVRIR LE FORMULAIRE D'AJOUT
// ==========================================

addStudentButton.addEventListener("click", function() {

    indexModification = -1;

    studentForm.reset();

    studentSubmit.textContent = "Enregistrer";

    studentForm.hidden = false;

    studentForm.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

});


// ==========================================
// ANNULER L'AJOUT OU LA MODIFICATION
// ==========================================

cancelStudentButton.addEventListener("click", function() {

    studentForm.reset();

    studentForm.hidden = true;

    indexModification = -1;

    studentSubmit.textContent = "Enregistrer";

});


// ==========================================
// GÉNÉRATION AUTOMATIQUE DU MATRICULE
// ==========================================

function genererMatricule(annee, cin) {

    const anneeCourte = annee.toString().slice(-2);

    return anneeCourte + cin;

}


// ==========================================
// AJOUTER OU MODIFIER UN ÉTUDIANT
// ==========================================

studentForm.addEventListener("submit", function(event) {

    event.preventDefault();


    // RÉCUPÉRER LES INFORMATIONS

    const nom =
        document.getElementById("student-nom").value.trim();

    const prenom =
        document.getElementById("student-prenom").value.trim();

    const email =
        document.getElementById("student-email")
            .value.trim().toLowerCase();

    const specialite =
        document.getElementById("student-specialite").value.trim();

    const niveau = studentNiveau.value;

    const annee =
        document.getElementById("student-annee").value;

    const cin =
        document.getElementById("student-cin").value.trim();


    // VÉRIFIER SI LE CIN EXISTE DÉJÀ

    const cinExiste = etudiants.some(function(etudiant, index) {

        return etudiant.cin === cin &&
               index !== indexModification;

    });


    if (cinExiste) {

        alert("Ce CIN existe déjà !");

        return;

    }


    // ==========================================
    // CAS 1 : MODIFICATION
    // ==========================================

    if (indexModification !== -1) {

        // GARDER LE MATRICULE EXISTANT

        const matriculeExistant =
            etudiants[indexModification].matricule;


        // MODIFIER LES INFORMATIONS

        etudiants[indexModification] = {

            matricule: matriculeExistant,
            nom: nom,
            prenom: prenom,
            email: email,
            specialite: specialite,
            niveau: niveau,
            annee: annee,
            cin: cin

        };


        alert("Étudiant modifié avec succès !");

    }


    // ==========================================
    // CAS 2 : AJOUT
    // ==========================================

    else {

        const nouvelEtudiant = {

            matricule: genererMatricule(annee, cin),
            nom: nom,
            prenom: prenom,
            email: email,
            specialite: specialite,
            niveau: niveau,
            annee: annee,
            cin: cin

        };


        etudiants.push(nouvelEtudiant);

        alert("Étudiant enregistré avec succès !");

    }


    // ==========================================
    // SAUVEGARDER DANS LOCALSTORAGE
    // ==========================================

    localStorage.setItem(
        "stuvera_students",
        JSON.stringify(etudiants)
    );


    // ==========================================
    // RÉINITIALISER LE FORMULAIRE
    // ==========================================

    studentForm.reset();

    studentForm.hidden = true;

    indexModification = -1;

    studentSubmit.textContent = "Enregistrer";


    // ACTUALISER LE TABLEAU

    afficherEtudiantsTableau();

});


// ==========================================
// MODIFIER UN ÉTUDIANT
// ==========================================

function modifierEtudiant(index) {

    if (index < 0 || index >= etudiants.length) {

        return;

    }


    const etudiant = etudiants[index];

    indexModification = index;


    // REMPLIR LE FORMULAIRE

    document.getElementById("student-nom").value =
        etudiant.nom;

    document.getElementById("student-prenom").value =
        etudiant.prenom;

    document.getElementById("student-email").value =
        etudiant.email;

    document.getElementById("student-specialite").value =
        etudiant.specialite;

    document.getElementById("student-niveau").value =
        etudiant.niveau || "";

    document.getElementById("student-annee").value =
        etudiant.annee;

    document.getElementById("student-cin").value =
        etudiant.cin;


    studentSubmit.textContent =
        "Enregistrer les modifications";


    studentForm.hidden = false;

    studentForm.scrollIntoView({

        behavior: "smooth",
        block: "start"

    });

}


// ==========================================
// SUPPRIMER UN ÉTUDIANT
// ==========================================

function supprimerEtudiant(index) {

    const confirmation = confirm(
        "Voulez-vous vraiment supprimer cet étudiant ?"
    );


    if (confirmation) {

        etudiants.splice(index, 1);


        // SAUVEGARDER LES MODIFICATIONS

        localStorage.setItem(
            "stuvera_students",
            JSON.stringify(etudiants)
        );


        afficherEtudiantsTableau();

        alert("Étudiant supprimé avec succès !");

    }

}


// ==========================================
// TRI DES ÉTUDIANTS PAR NOM
// ==========================================

triNom.addEventListener("change", function() {

    afficherEtudiantsTableau();

});


// ==========================================
// RECHERCHE DES ÉTUDIANTS
// ==========================================

rechercheInput.addEventListener("input", function() {

    termeRecherche = this.value
        .trim()
        .toLowerCase();

    afficherEtudiantsTableau();

});


// ==========================================
// AFFICHER LES ÉTUDIANTS DANS LE TABLEAU
// ==========================================

function afficherEtudiantsTableau() {

    studentsList.innerHTML = "";


    // ==========================================
    // ACTUALISER LES OPTIONS DES FILTRES
    // ==========================================

    const specialiteActuelle = filtreSpecialite.value;
    const anneeActuelle = filtreAnnee.value;


    // FILTRE SPÉCIALITÉ

    filtreSpecialite.innerHTML =
        '<option value="">Toutes les spécialités</option>';

    const specialites = [...new Set(

        etudiants.map(function(etudiant) {

            return etudiant.specialite;

        })

    )].sort(function(a, b) {

        return a.localeCompare(b, "fr");

    });


    specialites.forEach(function(specialite) {

        const option = document.createElement("option");

        option.value = specialite;
        option.textContent = specialite;

        filtreSpecialite.appendChild(option);

    });


    filtreSpecialite.value =
        specialites.includes(specialiteActuelle)
            ? specialiteActuelle
            : "";


    // FILTRE ANNÉE

    filtreAnnee.innerHTML =
        '<option value="">Toutes les années</option>';

    const annees = [...new Set(

        etudiants.map(function(etudiant) {

            return String(etudiant.annee);

        })

    )].sort();


    annees.forEach(function(annee) {

        const option = document.createElement("option");

        option.value = annee;
        option.textContent = annee;

        filtreAnnee.appendChild(option);

    });


    filtreAnnee.value =
        annees.includes(anneeActuelle)
            ? anneeActuelle
            : "";


    // ==========================================
    // RECHERCHE ET FILTRAGE
    // ==========================================

    const etudiantsFiltres = etudiants

        .map(function(etudiant, index) {

            return {

                etudiant: etudiant,
                index: index

            };

        })

        .filter(function(element) {

            const etudiant = element.etudiant;


            // RECHERCHE

            const informations = [

                etudiant.nom,
                etudiant.prenom,
                etudiant.cin,
                etudiant.matricule,
                etudiant.email,
                etudiant.niveau || ""

            ];


            const correspondRecherche = informations.some(
                function(information) {

                    return String(information)
                        .toLowerCase()
                        .includes(termeRecherche);

                }
            );


            // FILTRE SPÉCIALITÉ

            const correspondSpecialite =

                filtreSpecialite.value === "" ||
                etudiant.specialite === filtreSpecialite.value;


            // FILTRE ANNÉE

            const correspondAnnee =

                filtreAnnee.value === "" ||
                String(etudiant.annee) === filtreAnnee.value;


            return correspondRecherche &&
                   correspondSpecialite &&
                   correspondAnnee;

        });


    // ==========================================
    // TRI PAR NOM
    // ==========================================

    etudiantsFiltres.sort(function(a, b) {

        const resultat = a.etudiant.nom.localeCompare(
            b.etudiant.nom,
            "fr",
            { sensitivity: "base" }
        );


        if (triNom.value === "desc") {

            return -resultat;

        }

        return resultat;

    });


    // ==========================================
    // AFFICHER LES RÉSULTATS
    // ==========================================

    if (etudiantsFiltres.length === 0) {

        const ligne = document.createElement("tr");

        const cellule = document.createElement("td");

        cellule.colSpan = 9;


        if (etudiants.length === 0) {

            cellule.textContent = "Aucun étudiant enregistré.";

        } else {

            cellule.textContent = "Aucun étudiant trouvé.";

        }


        ligne.appendChild(cellule);

        studentsList.appendChild(ligne);

    } else {

        etudiantsFiltres.forEach(function(element) {

            const etudiant = element.etudiant;

            // Index original pour modifier et supprimer
            const index = element.index;


            const ligne = document.createElement("tr");


            const informations = [

                etudiant.matricule,
                etudiant.nom,
                etudiant.prenom,
                etudiant.email,
                etudiant.specialite,
                etudiant.niveau || "",
                etudiant.annee,
                etudiant.cin

            ];


            informations.forEach(function(information) {

                const cellule = document.createElement("td");

                cellule.textContent = information;

                ligne.appendChild(cellule);

            });


            // ==========================================
            // BOUTON MODIFIER
            // ==========================================

            const celluleActions = document.createElement("td");

            const boutonModifier =
                document.createElement("button");

            boutonModifier.textContent = "Modifier";

            boutonModifier.classList.add("btn-edit");

            boutonModifier.addEventListener("click", function() {

                modifierEtudiant(index);

            });


            // ==========================================
            // BOUTON SUPPRIMER
            // ==========================================

            const boutonSupprimer =
                document.createElement("button");

            boutonSupprimer.textContent = "Supprimer";

            boutonSupprimer.classList.add("btn-delete");

            boutonSupprimer.addEventListener("click", function() {

                supprimerEtudiant(index);

            });


            celluleActions.appendChild(boutonModifier);

            celluleActions.appendChild(boutonSupprimer);

            ligne.appendChild(celluleActions);

            studentsList.appendChild(ligne);

        });

    }


    // ==========================================
    // ACTUALISER LES STATISTIQUES
    // ==========================================

    document.getElementById("total-etudiants").textContent =
        etudiants.length;

    document.getElementById("etudiants-actifs").textContent =
        etudiantsFiltres.length;

}


// ==========================================
// FILTRES DES ÉTUDIANTS
// ==========================================

filtreSpecialite.addEventListener("change", function() {

    afficherEtudiantsTableau();

});


filtreAnnee.addEventListener("change", function() {

    afficherEtudiantsTableau();

});


// ==========================================
// RÉINITIALISER LES FILTRES
// ==========================================

resetFiltres.addEventListener("click", function() {

    filtreSpecialite.value = "";

    filtreAnnee.value = "";

    rechercheInput.value = "";

    termeRecherche = "";

    afficherEtudiantsTableau();

});


// ==========================================
// CHARGER LES ÉTUDIANTS AU DÉMARRAGE
// ==========================================

afficherEtudiantsTableau();


// ==========================================
// RESTAURER LA SESSION
// ==========================================

const session = JSON.parse(
    localStorage.getItem("stuvera_session")
);


if (session) {

    afficherDashboard(session);

}


// ==========================================
// RESTAURER LE THÈME
// ==========================================

if (localStorage.getItem("stuvera_theme") === "dark") {

    document.body.classList.add("dark");

    document.getElementById("dark-mode").textContent =
        "☀️ Mode clair";

}
