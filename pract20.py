from flask import *

app = Flask(__name__)

@app.route("/")
def home():

    n = request.args.get("n","")

    return f'''
    <h2>Login</h2>

    <form>
        <input value="{n}" placeholder="Name">
        <button>Submit</button>
    </form>
    '''

app.run()
# 127.0.0.1:5000/?n=Suhani