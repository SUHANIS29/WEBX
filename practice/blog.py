# Design BMI calculator Using flask
from flask import Flask
app= Flask(__name__)
@app.route('/')
def home():
  return'''
  <h1>This is my blog<h1>
  '''

app.run()


