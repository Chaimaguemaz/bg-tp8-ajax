// Objet XMLHttpRequest (voir slide 15)
let httpRequest;
// Tableau JS des personnes (voir slide 16)
let persons;
// Élément TABLE (voir slide 16)
let table;

// Fonction exécutée au clic sur le bouton (voir slides 11 et 15)
function getData() {
    // La logique AJAX (voir slide 15)
    // Etape 1 : j'instancie l'objet XMLHttpRequest (voir slide 15)
    httpRequest = new XMLHttpRequest();

    // Etape 2 : je paramètre ma requête HTTP, méthode GET, route /getData (voir slide 15)
    httpRequest.open('GET', '/getData');

    // Etape 3 : quoi faire une fois que la réponse arrive (voir slide 15)
    httpRequest.onreadystatechange = doAfficherData;

    // Etape 4 : envoyer la requête (voir slide 15)
    httpRequest.send();
}

// Ce que je fais quand la réponse arrive (voir slide 16)
function doAfficherData() {
    // Etape 1 : vérifier que la requête est satisfaite entièrement (voir slide 16)
    if (httpRequest.readyState === XMLHttpRequest.DONE) {

        // Etape 2 : traiter la réponse (voir slide 16)
        if (httpRequest.status === 200) {
            // Etape 3 : extraire le contenu de la réponse JSON (voir slide 16)
            let reponse = httpRequest.responseText;

            // Etape 4 : parser le JSON en tableau JS nommé persons (voir slide 16)
            persons = JSON.parse(reponse);

            // Etape 5 : créer un élément TABLE (voir slide 16)
            table = createTable();

            // Etape 6 : une ligne tr par personne (voir slide 16)
            for (const person of persons) {
                insertRow(person, table);
            }
            document.body.append(table);
        } else {
            // Données non reçues (voir slide 16)
            alert('Petit soucis');
        }
    }
}

// Créer la table avec son entête (voir slide 17)
function createTable() {
    // Si le tableau existe déjà, le supprimer (voir slide 17)
    if (typeof table !== 'undefined') {
        table.remove();
    }

    // Création d'un tableau (voir slide 17)
    table = document.createElement("table");
    table.setAttribute("border", 1);

    // Création d'une ligne (voir slide 17)
    let row = document.createElement("tr");

    // Création des entêtes (voir slide 17)
    let th_id     = document.createElement("th");
    let th_nom    = document.createElement("th");
    let th_prenom = document.createElement("th");
    let th_points = document.createElement("th");

    th_id.innerText     = "Id";
    th_nom.innerText    = "Nom";
    th_prenom.innerText = "Prénom";
    th_points.innerText = "Points";

    row.append(th_id);
    row.append(th_nom);
    row.append(th_prenom);
    row.append(th_points);
    table.append(row);

    return table;
}

// Insérer une ligne (une personne) dans le tableau (voir slide 18)
function insertRow(person, table) {
    // Création d'une ligne (voir slide 18)
    let row = document.createElement("tr");

    // Création des colonnes (voir slide 18)
    let td_id     = document.createElement("td");
    let td_nom    = document.createElement("td");
    let td_prenom = document.createElement("td");
    let td_points = document.createElement("td");

    td_id.innerText     = person["id"];
    td_nom.innerText    = person["nom"];
    td_prenom.innerText = person["prenom"];
    td_points.innerText = person["points"];

    row.append(td_id);
    row.append(td_nom);
    row.append(td_prenom);
    row.append(td_points);

    table.append(row);
}
