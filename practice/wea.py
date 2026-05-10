# waether app
from flask import *
app=Flask(__name__)
@app.route('/',methods=["POST","GET"])
def home():
  if request.method=="POST":
    city=request.form["city"]
    return "wether is sunny in "+city

  return'''
  <form method=post>
<input name="city" placeholder="sunny">
<button>submit</button>

  </form>
  '''
app.run()