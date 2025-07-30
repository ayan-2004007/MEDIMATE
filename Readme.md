# MEDIMATE 
## AI - Powered Healthcare Chatbot
MEDIMATE is an AI-powered medical chatbot designed to analyze user-described symptoms and predict possible diseases using natural language input. It leverages advanced LLMs (Large Language Models), symptom normalization, and a custom-built knowledge base to deliver accurate and human-like health insights. The system offers seamless interaction through a user-friendly interface and voice support.

![Screen shot 1](./Data/Screenshots/ss1.png)
![Screen shot 2](./Data/Screenshots/ss2.png)


## Features
- Interactive chatbot with voice and text support
- Symptom extraction using LLM (Mistral AI)
- Intelligent disease prediction using scoring logic
- Generated human-like medical responses 
- Delivers results in both voice and text formats



## Teck Stack
### Frontend :
- React JS
- Tailwind CSS
- Text to Speech APIs

### Backend :
- Node JS
- Express JS
- Flask 
- Mistral LLM API

### Database :
- MongoDB Atlas

### Others :
- REST APIs
- Postman
- Git / Github for version control
- GSAP
- Hugging Face
- Spline

### Hosting :
- Netlify
- Render
<hr>

## System Architecture 
![architechture](./Data/Screenshots/ss3.png)


## Intallation
```
git clone https://github.com/ayan-2004007/MEDIMATE.git
cd MEDIMATE
```
```
cd Frontend
npm install
```
```
cd..
cd Backend
npm install
```
```
cd..
cd llm
pip install -r requirements.txt
```
## ⚠️**IMPORTANT**  
You must configure all the `.env` files as given in `.env.example`.


## Usage
```
cd llm
.\nlp_env\Scripts\activate
python app.py
```
```
cd..
cd Backend
npm run start
```
```
cd..
cd Frontend
npm run dev -- --host
```

## Developers Contact
###  Ayan Chakraborty
- Mail : ayanchakraborty2004@gmail.com
- [portfolio](https://ayanhere.netlify.app)
### Shivanshu Das
- Mail : shivanshudas456@gmail.com

