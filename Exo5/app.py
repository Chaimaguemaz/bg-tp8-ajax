# Importer les modules nécessaires (voir slide 24)
from flask import Flask, request, jsonify, make_response, render_template
from flaskext.mysql import MySQL

# Créer l'application Flask (voir slide 23)
app = Flask(__name__)

# Connexion MySQL : créer le connecteur comme dans le TP précédent (voir slide 24)
# (à adapter avec vos paramètres)
mysql = MySQL()
app.config['MYSQL_DATABASE_HOST'] = 'localhost'
app.config['MYSQL_DATABASE_PORT'] = 3306
app.config['MYSQL_DATABASE_USER'] = 'root'
app.config['MYSQL_DATABASE_PASSWORD'] = '123Rimas'
app.config['MYSQL_DATABASE_DB'] = 'db_persons'
mysql.init_app(app)


# Route "/" : retourne la template index.html (voir slide 45)
@app.route('/')
def index():
    return render_template('index.html')


# Endpoint de CONSULTATION : GET /api/persons, statut 200 (voir slides 22, 23 et 24)
@app.route('/api/persons', methods=["GET"])
def selectPersons():
    # Connexion à la BD (voir slide 24)
    conn = mysql.connect()
    cursor = conn.cursor()

    # Requête SQL SELECT (voir slide 24)
    cursor.execute("SELECT id, nom, prenom, points from PERSON")

    # Préparer le fichier JSON (voir slide 24)
    data = cursor.fetchall()
    row_headers = [x[0] for x in cursor.description]

    cursor.close()

    json_data = []
    for result in data:
        json_data.append(dict(zip(row_headers, result)))

    # Envoi des données sous format JSON (voir slide 24)
    return make_response(jsonify(json_data), 200)


# Endpoint d'INSERTION : POST /api/persons, statut 201 (voir slides 22, 23 et 25)
@app.route('/api/persons', methods=["POST"])
def insertPerson():
    # Récupération des données du formulaire (voir slide 25)
    nom = request.form["valNom"]
    prenom = request.form["valPrenom"]
    points = request.form["valPoints"]

    # Connexion à la BD (voir slide 25)
    conn = mysql.connect()
    cursor = conn.cursor()

    # Récupérer le max ID (voir slide 25)
    cursor.execute("SELECT IFNULL(max(id), 0) from PERSON")
    max_ID = cursor.fetchall()[0][0]
    new_ID = str(max_ID + 1)

    # Requête SQL INSERT (voir slide 25)
    req = "INSERT INTO person VALUES(" + new_ID + ", '" + nom + "', '" + prenom + "','" + points + "')"

    cursor.execute(req)
    # On confirme notre requête (voir slide 25)
    conn.commit()
    cursor.close()

    # Retourner le ID de la personne créée (voir slide 25)
    json_data = [{'id': int(new_ID)}]

    return make_response(jsonify(json_data), 201)


# Endpoint de MISE A JOUR : PUT /api/persons/<id>, statut 200 (voir slides 22, 23 et 26)
@app.route('/api/persons/<string:id>', methods=["PUT"])
def updatePerson(id):
    # Récupération des données du formulaire (voir slide 26)
    nom = request.form["valNom"]
    prenom = request.form["valPrenom"]
    points = request.form["valPoints"]

    # Connexion à la BD (voir slide 26)
    conn = mysql.connect()
    cursor = conn.cursor()

    # Requête SQL UPDATE (voir slide 26)
    cursor.execute("UPDATE person set "
                   ' nom="' + nom + '"'
                   ', prenom="' + prenom + '"'
                   ', points=' + points +
                   ' where id=' + id)
    # On confirme notre requête (voir slide 26)
    conn.commit()
    cursor.close()

    return make_response("Record updated", 200)


# Endpoint de SUPPRESSION : DELETE /api/persons/<id>, statut 204 (voir slides 22, 23 et 27)
@app.route('/api/persons/<string:id>', methods=["DELETE"])
def deletePerson(id):
    # Connexion à la BD (voir slide 27)
    conn = mysql.connect()
    cursor = conn.cursor()

    # Requête SQL DELETE (voir slide 27)
    cursor.execute("DELETE FROM person where id=" + id)
    conn.commit()
    cursor.close()

    return make_response("Record deleted", 204)


# Lancer le serveur sur le port 5000 (voir slide 23)
if __name__ == "__main__":
    app.run(debug=True, port=5000)
