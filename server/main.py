from fastapi import FastAPI, UploadFile, Form
from fastapi.middleware.cors import CORSMiddleware
from langchain_groq import ChatGroq
from langchain_core.prompts import ChatPromptTemplate
from dotenv import load_dotenv
import os

load_dotenv()

app = FastAPI()

origins = [
    "http://localhost:3000",  # your frontend URL
    "http://127.0.0.1:3000",  # optional, for safety
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,      # or ["*"] for dev
    allow_credentials=True,     # needed if frontend sends cookies/auth
    allow_methods=["*"],        # allow POST, GET, OPTIONS etc.
    allow_headers=["*"],        # allow all headers
)

# ✅ Load Groq LLM
model = ChatGroq(
    api_key=os.getenv("GROQ_API_KEY"),
    model=os.getenv("GROQ_MODEL_NAME"),
    temperature=0.7
)

# ✅ Prompt Template
prompt = ChatPromptTemplate.from_template("""
You are an expert MCQ generator.

Based on the following content, generate {num_questions} multiple-choice questions.
Difficulty level: {difficulty}

STRICT RULES:
- Output must be valid JSON only
- Each question must have exactly 4 options
- Clearly specify the correct answer
- Keep explanations short and clear

Content:
{content}

JSON format:
[
  {{
    "question": "",
    "options": ["", "", "", ""],
    "answer": "",
    "explanation": ""
  }}
]
""")


@app.post("/generate-mcq")
async def generate_mcq(
    file: UploadFile,
    num_questions: int = Form(...),
    difficulty: str = Form(...)
):
    try:
        content = await file.read()
        text = content.decode(errors="ignore")

        chain = prompt | model

        response = chain.invoke({
            "content": text,
            "num_questions": num_questions,
            "difficulty": difficulty
        })

        print(response)

        return {"mcqs": response.content}

    except Exception as e:
        return {"error": str(e)}



# @app.post("/generate-mcq")
# async def generate_mcq(
#     file: UploadFile,
#     num_questions: int = Form(...),
#     difficulty: str = Form(...)
# ):
#     text = (await file.read()).decode("utf-8")

#     chain = prompt | model

#     response = chain.invoke({
#         "content": text,
#         "num_questions": num_questions,
#         "difficulty": difficulty
#     })

#     return {
#         "mcqs": response.content
#     }
