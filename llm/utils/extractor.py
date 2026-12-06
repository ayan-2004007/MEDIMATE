import os 
from dotenv import load_dotenv
import re
import requests
import json
from utils.normalizer import normalize_symptoms

load_dotenv()
API_URL = os.getenv("MIS_API_URL")
API_KEY = os.getenv("MIS_API_KEY_1")
PROMPT = os.getenv("PROMPT")

HEADERS = {
    "Authorization": f"Bearer {API_KEY}",
    "Content-Type": "application/json"
}

def extract_symptoms(user_prompt):
    messages = [
        {
            "role": "system",
            "content": PROMPT
        },
        {
            "role": "user",
            "content": f'Text: "{user_prompt}"\n\nOutput (JSON only):'
        }
    ]

    payload = {
        "model": "openai/gpt-oss-120b",
        "messages": messages,
        "temperature": 0.2,
        "max_tokens": 1024,
        "reasoning_effort": "low"
    }

    response = requests.post(API_URL, headers=HEADERS, json=payload,timeout=8)
    
    if response.status_code != 200:
        raise Exception(f"Mistral API error: {response.status_code} - {response.text}")
    
    model_output = response.json()["choices"][0]["message"]["content"].strip()
    
    match = re.search(r'\[\s*".+?"\s*(?:,\s*".+?")*\s*\]', model_output, re.DOTALL)
    if not match :
        raise ValueError(f"o valid JSON array found in model output: {model_output}")
    json_array_str=match.group(0)
    try:
        symptoms=json.loads(json_array_str)
        if not isinstance(symptoms,list):
            raise ValueError("Extracted symptoms are not a list")
    except Exception as e:
        raise ValueError(f"Failed to parse symptoms JSON: {json_array_str}") from e
    
    normalized_list=[]
    for symptom in symptoms:
        normalized,cui=normalize_symptoms(symptom)
        normalized_list.append({
            "original": symptom,
            "normalized":normalized,
            "cui":cui
        })
    return {
        "extracted_symptoms":symptoms,
        "normalized_symptoms":normalized_list,
        "input":user_prompt
    }
