import json
import re
import os

MAPPING_FILE = os.path.join(os.path.dirname(__file__), "../mapping_data_previous.json")
with open(MAPPING_FILE,'r') as f:
    MAPPING_DATA=json.load(f)

def preprocess_symptoms(symptom):
    symptom=symptom.lower().strip()
    symptom=re.sub(r"\b(persistent|occasional|frequent|chronic|acute|mild|severe|sharp|dull|localized)\b", "", symptom)
    symptom= re.sub(r"\s+", " ", symptom).strip()
    return symptom

def normalize_symptoms(symptom):
    # cleaned=preprocess_symptoms(symptom)
    for entry in MAPPING_DATA :
        for variant in entry["variants"]:
            if symptom==variant.lower().strip():
                return entry["normalized"],"N/A"
    return symptom,"N/A"