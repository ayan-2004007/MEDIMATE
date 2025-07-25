import requests
import os
import re

UMLS_API_KEY=os.getenv("UMLS_API_KEY")

def preprocess_symptom(symptom):
    symptom=symptom.lower().strip()
    symptom = re.sub(r"\b(persistent|occasional|frequent|chronic|acute|mild|severe|sharp|dull|localized)\b", "", symptom)
    symptom = re.sub(r"\s+", " ", symptom).strip()
    return symptom

def get_umls_tgt():
    url = "https://utslogin.nlm.nih.gov/cas/v1/api-key"
    data ={"apikey":UMLS_API_KEY}
    headers={
        'Content-type':"application/x-www-form-urlencoded"
    }
    response=requests.post(url,data=data,headers=headers)
    if response.status_code==201:
        return response.headers["location"]
    else:
        print("UMLS TGT error: ",response.text)
        return None


def get_umls_service_ticket(tgt):
    data={"service":'http://umlsks.nlm.nih.gov'}
    response=requests.post(tgt,data=data)
    if response.ok:
        return response.text
    else:
        print("UMLS service ticket error : ",response.text)
        return None

def normalize_symptoms(symptom,ticket):
    cleaned=preprocess_symptom(symptom)
    url = "https://uts-ws.nlm.nih.gov/rest/search/current"
    params={
        "string":cleaned,
        "searchType":"approximate",
        "ticket":ticket,
        "pageSize":1
    }
    try:
        response=requests.get(url,params=params)
        data=response.json()["result"]["results"]
        if not data:
            return symptom , "N/A"
        return data[0]["name"],data[0]["ui"]
    except Exception as e :
        print("UMLS normalization error:", e)
        return symptom,"N/A"