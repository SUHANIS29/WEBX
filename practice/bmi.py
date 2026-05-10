from flask import *
app= Flask(__name__)
@app.route('/' ,methods=["GET","POST"])

def home():
  if request.method=="POST":
    h=float(request.form["h"])
    w=float(request.form["w"])
    return "BMI="+str(w/(h*h))
  return'''
  <form method="post">
<input name="h" placeholder="enter height">
<input name="w" placeholder="enter weight">
<button>submit</button>
  '''
app.run()
