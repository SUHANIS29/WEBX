from flask import Flask,request
app= Flask(__name__)


@app.route("/", methods=["GET","POST"])
def home():
    if request.method=="POST":
        n=request.form["n"];
        return "thankyou for your feedback " +str(n);
    return '''
    <form method="post">
    <input name = "n" placeholder="NAME">
    <input name = "t" placeholder="teacher name">
    <input name = "f" placeholder="feedback">
    <button>Submit Feedback</button>
    </form>
'''
app.run()