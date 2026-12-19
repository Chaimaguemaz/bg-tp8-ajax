# Importer Flask et render_template (voir slide 6)
from flask import Flask, render_template

# Créer l'application Flask (voir slide 6)
app = Flask(__name__)

# Les données PERSONS : liste de dictionnaires (voir slide 6)
persons = [
    {"id": 1, "nom": "JOHN",   "prenom": "DOE",     "points": 15},
    {"id": 2, "nom": "BOB",    "prenom": "CARLTON", "points": 9},
    {"id": 3, "nom": "RAYANE", "prenom": "SMITH",   "points": 13}
]

# Route "/" : affiche le texte et le bouton (voir slide 6)
@app.route('/')
def index():
    return render_template('index.html')

# Route "/getData" : retourne la page avec les données de PERSONS (voir slide 6)
@app.route('/getData')
def doGetData():
    return render_template('data.html', data=persons)

# Lancer le serveur sur le port 5000 (voir slide 6)
if __name__ == "__main__":
    app.run(debug=True, port=5000)