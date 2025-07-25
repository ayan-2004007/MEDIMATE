from flask import Flask, request, jsonify
from flask_cors import CORS
from dotenv import load_dotenv
import os

from utils.extractor import extract_symptoms

load_dotenv()
app = Flask(__name__)
CORS(app)

@app.route("/extract-symptoms", methods=["POST"])
def extract_symptoms_route():
    data = request.get_json()
    if not data or "prompt" not in data:
        return jsonify({"Error": "Missing 'prompt' in request body"}), 400
    try:
        prompt = data["prompt"]
        result=extract_symptoms(prompt)
        # print("Symptoms extracted and normalized : ",result)
        return jsonify(result)
    except Exception as e :
        return jsonify({"error":str(e)}),500


if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))
    app.run(host="0.0.0.0", port=port,debug=True)
