from flask import *

app = Flask(__name__)

@app.route("/", methods=["GET","POST"])
def home():

    if request.method=="POST":

        x = request.form["x"]

        if x=="' OR '1'='1":
            return "SQL Injection"

        return x     # XSS demo

    return '''
    <form method="post">

    <input name="x" placeholder="Enter">

    <button>Submit</button>

    </form>
    '''

app.run()

# ' OR '1'='1
# <script>alert("XSS")</script>