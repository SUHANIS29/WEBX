from flask import *

app = Flask(__name__)

@app.route("/", methods=["GET","POST"])
def home():

    if request.method=="POST":
        w = float(request.form["w"])
        h = float(request.form["h"])
        return "BMI = " + str(w/(h*h))

    return '''
    <form method="post">
        <input name="w" placeholder="Weight">
        <input name="h" placeholder="Height">
        <button>Find</button>
    </form>
    '''

app.run()