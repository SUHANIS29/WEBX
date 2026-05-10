from flask import Flask
app= Flask(__name__)


@app.route("/")
def home():
    return'''
<h3>BLOG</h3>
<p>kjfhghkgf</p><br>
<p>hkjgjfkgj</p>




'''
app.run()