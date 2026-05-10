from flask import *
app=Flask(__name__)
@app.route('/',methods=["GET","POST"])

def home():
  if request.method=="POST":
    name=request.form["name"]
    return "thanks for feedback"+name
  return'''
    <form method="post">
    <input name="name" placeholder="enter name">
    <input name="feedback" placeholder="feedback">
<button>submit</button>

    </form>

'''


app.run()