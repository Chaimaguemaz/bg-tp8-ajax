# Importer Flask et render_template (voir slide 9)
from flask import Flask, render_template
# Ne pas oublier : import json (voir slide 12)
import json

# Créer l'application Flask (voir slide 9)
app = Flask(__name__)

# Les données PERSONS : liste de dictionnaires (voir slide 12)
persons = [
    {"id": 1, "nom": "JOHN",   "prenom": "DOE",     "points": 15},
    {"id": 2, "nom": "BOB",    "prenom": "CARLTON", "points": 9},
    {"id": 3, "nom": "RAYANE", "prenom": "SMITH",   "points": 13}
]

# Route "/" : retourne la template index.html (voir slide 9)
@app.route('/')
def index():
    return render_template('index.html')

# Route "/getData" : retourne du JSON au lieu d'une template (voir slide 12)
@app.route('/getData')
def doGetData():
    # json.dumps transforme le tableau de dictionnaires en JSON (voir slide 12)
    persons_JSON = json.dumps(persons)

    # Retourner le tableau en JSON (voir slide 12)
    return persons_JSON

# Lancer le serveur sur le port 5000 (voir slide 6)
if __name__ == "__main__":
    app.run(debug=True, port=5000)