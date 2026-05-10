from flask import *
app=Flask(__name__)
@app.route('/',methods=["GET","POST"])
def home():
  if request.method=="POST":
    name=request.form["name"]
    study=request.form["study"]
    return "details are"+ name+" "+study
  return'''
    <form method="post">
    <input name="name" placeholder="enter name">
    <input name="study" placeholder="enter study">
    <button>Submit</button>

    </form>

  '''
app.run(debug=True)

