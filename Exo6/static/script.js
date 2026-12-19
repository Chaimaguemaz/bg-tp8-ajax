// Objet XMLHttpRequest utilisé par getPersons et doAfficherPersons (voir slides 49 et 50)
let httpRequest;
// Tableau JS des personnes (voir TP4, reconstitué)
let persons = [];
// Nombre de lignes du tableau HTML (voir slide 55)
let lignes = 0;
// Somme des points (voir slide 55)
let total_points = 0;

// Appel de init() (voir slide 58)
init();

// Fonction init : elle appelle getPersons() (voir slide 58)
function init() {
    getPersons();
}

// Fonction actualiser() : getPersons récupère les données du serveur (voir slide 48)
function actualiser() {
    getPersons();
}

// Requête AJAX GET sur /api/persons (voir slide 49)
function getPersons() {
    httpRequest = new XMLHttpRequest();
    httpRequest.open('GET', '/api/persons');
    httpRequest.onreadystatechange = doAfficherPersons;
    httpRequest.send();
}

// Ce que je fais quand la réponse arrive (voir slides 50 et 55)
function doAfficherPersons() {
    // Récupérer l'élément tableau (voir slide 55)
    const table = document.getElementsByTagName("table")[0];
    // Récupérer les lignes sans l'entête (voir slide 55)
    const rows = table.getElementsByClassName("row");
    // Supprimer les lignes : la collection est vivante, on supprime donc toujours la 1ère (voir slide 55)
    while (rows.length > 0) {
        rows[0].remove();
    }

    // Réinitialiser les compteurs (voir slide 55)
    lignes = 0;
    total_points = 0;

    // Etape 1 : vérifier que la requête est satisfaite entièrement (voir slide 50)
    if (httpRequest.readyState === XMLHttpRequest.DONE) {

        // Etape 2 : traiter la réponse (voir slide 50)
        if (httpRequest.status === 200) {
            // Etape 3 : extraire le contenu de la réponse JSON (voir slide 50)
            const reponse = httpRequest.responseText;

            // Etape 4 : parser le JSON en tableau JS (voir slide 50)
            persons = JSON.parse(reponse);

            // Etape 5 : parcourir le tableau et mettre à jour le DOM (voir slide 50)
            for (const person of persons) {
                // doInsert reçoit maintenant 4 paramètres, dont id (voir slides 50 et 52)
                doInsert(person.id, person.nom, person.prenom, person.points);
            }
        } else {
            // Données non reçues (voir slide 50)
            alert('Petit soucis');
        }
    }
}

// doInsert avec le nouveau paramètre id (voir slide 52)
function doInsert(id, nom, prenom, points) {
    lignes++;

    // num = lignes;   ligne mise en commentaire, elle ne sert plus (voir slide 52)

    total_points = total_points + points;

    // On passe le id à doInsertRowTable (voir slide 52)
    doInsertRowTable(id, nom, prenom, points);
    update_summary();
}

// Dessiner une ligne dans le tableau HTML, avec une 6ème colonne Edit (voir slide 74)
function doInsertRowTable(id, nom, prenom, points) {
    const table = document.getElementsByTagName("table")[0];

    // Ligne avec la classe "row" pour pouvoir la retrouver (voir slide 55)
    const row = document.createElement("tr");
    row.setAttribute("class", "row");

    const col1 = document.createElement("td");
    const col2 = document.createElement("td");
    const col3 = document.createElement("td");
    const col4 = document.createElement("td");
    const col5 = document.createElement("td");
    // Rajout de la 6ème colonne (voir slide 74)
    const col6 = document.createElement("td");

    col1.innerText = id;
    col2.innerText = nom;
    col3.innerText = prenom;
    col4.innerText = points;

    // Case à cocher de la colonne Select (voir TP4, reconstitué)
    const checkbox = document.createElement("input");
    checkbox.setAttribute("type", "checkbox");
    col5.append(checkbox);

    // Créer le bouton Edit (voir slide 74)
    const btnEdit = document.createElement("button");
    // Remplir son texte (voir slide 74)
    btnEdit.innerText = "Edit";
    // Lui associer un événement onclick qui appelle editRow(btnEdit) (voir slide 74)
    btnEdit.onclick = function () {
        editRow(btnEdit);
    };
    col6.append(btnEdit);

    col1.setAttribute("class", "col_number");
    col2.setAttribute("class", "col_text");
    col3.setAttribute("class", "col_text");
    col4.setAttribute("class", "col_number");
    col5.setAttribute("class", "col_chkbox");
    // Classe de la colonne Edit (voir slide 74)
    col6.setAttribute("class", "col_edit");

    row.append(col1);
    row.append(col2);
    row.append(col3);
    row.append(col4);
    row.append(col5);
    // Ajouter la 6ème colonne à la ligne (voir slide 74)
    row.append(col6);

    table.append(row);
}

// Mettre à jour le résumé (voir TP4, reconstitué)
function update_summary() {
    document.getElementById("p1").innerText = lignes + " ligne(s)";
    document.getElementById("p3").innerText = "Totale point(s)= " + total_points;
}

// Ajouter une personne : AJAX POST (voir slides 62 et 63)
function doNewData() {
    const elt_nom = document.getElementById("form_nom");
    const elt_prenom = document.getElementById("form_prenom");
    const elt_points = document.getElementById("form_points");

    const nom = elt_nom.value;
    const prenom = elt_prenom.value;
    const points = parseInt(elt_points.value);

    if (nom == "" || prenom == "" || Number.isNaN(points))
        alert("Formulaire incomplet !");
    else {
        // Requête AJAX POST pour insérer dans la BD (voir slide 63)
        const httpRequest = new XMLHttpRequest();
        httpRequest.open("POST", "/api/persons");
        // Préciser le type de contenu envoyé : un formulaire (voir slide 63)
        httpRequest.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");

        // Fonction anonyme attachée à onreadystatechange (voir slide 63)
        httpRequest.onreadystatechange = function () {
            if (httpRequest.readyState === 4 && httpRequest.status === 201) {
                const resp = JSON.parse(httpRequest.response);
                // Récupérer l'id de la ligne créée, retourné par le serveur (voir slide 63)
                const id = resp[0]["id"];
                doInsert(id, nom, prenom, points);
                persons.push({ id, nom, prenom, points });
            }
        };

        // Données du formulaire à envoyer (voir slide 63)
        const data = "valNom=" + nom
                   + "&valPrenom=" + prenom
                   + "&valPoints=" + points;

        httpRequest.send(data);

        elt_nom.value = "";
        elt_prenom.value = "";
        elt_points.value = "";
    }
}

// Bouton Console Tableau : afficher le tableau dans la console (voir slide 66 et TP4, reconstitué)
function consoleTableau() {
    console.log(persons);
}

// Bouton Supprimer : supprimer les lignes cochées (voir slides 69 et 70)
function deleteRow() {
    if (confirm('Voulez-vous vraiment supprimer les lignes ?')) {
        const table = document.getElementsByTagName("table")[0];
        const rows = table.getElementsByClassName("row");
        let i = 0;
        while (i < rows.length) {
            // La case à cocher est en childNodes[4] : lastChild est maintenant le bouton Edit (voir slides 70 et 74)
            if (rows[i].childNodes[4].firstChild.checked) {
                total_points = total_points - parseInt(rows[i].childNodes[3].innerText);

                // Récupérer la valeur de la première colonne (id) (voir slide 70)
                const id = parseInt(rows[i].firstChild.innerText);
                // La logique AJAX est dans deletePerson(id) (voir slide 70)
                deletePerson(id);

                rows[i].remove();
                persons.splice(i, 1);
                i--;
                lignes--;
            }
            i++;
        }
        alert("Ligne(s) supprimée(s) avec succès !");
        update_summary();
    }
}

// Requête AJAX DELETE sur /api/persons/<id> (voir slide 70)
function deletePerson(id) {
    const xhr = new XMLHttpRequest();
    xhr.open('DELETE', '/api/persons/' + id);
    xhr.send();
}

// Clic sur le bouton Edit d'une ligne (voir slide 77)
function editRow(btnEdit) {
    // Afficher le formulaire d'édition (voir slide 77)
    document.getElementById("form_edit_container").hidden = false;
    // Cacher le formulaire d'ajout (voir slide 77)
    document.getElementById("form_container").hidden = true;

    // Récupérer la ligne tr en remontant les parents de btnEdit (voir slide 77)
    const tr = btnEdit.parentNode.parentNode;

    // Récupérer les colonnes en navigant dans les childNodes (voir slide 77)
    const td_id = tr.childNodes[0];
    const td_nom = tr.childNodes[1];
    const td_prenom = tr.childNodes[2];
    const td_points = tr.childNodes[3];

    // Récupérer les champs du formulaire d'édition (voir slide 77)
    const elt_id = document.getElementById("form_edit_id");
    const elt_nom = document.getElementById("form_edit_nom");
    const elt_prenom = document.getElementById("form_edit_prenom");
    const elt_points = document.getElementById("form_edit_points");

    // Remplir le formulaire d'édition avec les valeurs de la ligne (voir slide 77)
    elt_id.value = td_id.innerText;
    elt_nom.value = td_nom.innerText;
    elt_prenom.value = td_prenom.innerText;
    elt_points.value = td_points.innerText;
}

// Bouton Annuler : revenir à l'état initial (voir slide 80)
function annulerEdit() {
    document.getElementById("form_edit_container").hidden = true;
    document.getElementById("form_container").hidden = false;
}

// Bouton Edit du formulaire : envoyer la modification au serveur (voir slide 83)
function doEditData() {
    // Récupérer les champs du formulaire d'édition (voir slide 83)
    const elt_id = document.getElementById("form_edit_id");
    const elt_nom = document.getElementById("form_edit_nom");
    const elt_prenom = document.getElementById("form_edit_prenom");
    const elt_points = document.getElementById("form_edit_points");

    // Récupérer leurs valeurs (voir slide 83)
    const id = elt_id.value;
    const nom = elt_nom.value;
    const prenom = elt_prenom.value;
    const points = parseInt(elt_points.value);

    if (nom == "" || prenom == "" || Number.isNaN(points))
        alert("Formulaire incomplet !");
    else {
        // Envoyer la requête PUT avec les valeurs récupérées, suivant AJAX (voir slide 83)
        const xhr = new XMLHttpRequest();
        xhr.open("PUT", "/api/persons/" + id);
        xhr.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");

        // Une fois la requête exécutée, appeler actualiser() pour recharger les données (voir slide 83)
        xhr.onreadystatechange = function () {
            if (xhr.readyState === 4 && xhr.status === 200) {
                actualiser();
            }
        };

        const data = "valNom=" + nom
                   + "&valPrenom=" + prenom
                   + "&valPoints=" + points;

        xhr.send(data);

        elt_nom.value = "";
        elt_prenom.value = "";
        elt_points.value = "";

        // Masquer à nouveau le formulaire d'édition (voir slide 83)
        document.getElementById("form_edit_container").hidden = true;
        document.getElementById("form_container").hidden = false;
    }
}
