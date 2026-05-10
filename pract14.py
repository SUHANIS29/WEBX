from flask import Flask,request
app=Flask(__name__)


@app.route("/", methods=["GET","POST"])
def home():
    if request.method=="POST":
        city=request.form["c"];
        return "Weather in  " +str(city)+" is Sunny"
    return '''
    <form method="post" >
    <h2>WEATHER APP</h2>
    <input name= "c" placeholder="CITY" >
    <button> Submit</button>
    </form>
'''
app.run()