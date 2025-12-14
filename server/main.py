from fastapi import FastAPI, UploadFile, Form
from fastapi.middleware.cors import CORSMiddleware
from langchain_groq import ChatGroq
from langchain_core.prompts import ChatPromptTemplate
from langchain_community.document_loaders import PyPDFLoader, Docx2txtLoader
from dotenv import load_dotenv
import os
import tempfile
import json
import re

load_dotenv()

app = FastAPI()

origins = [
    "http://localhost:3000", 
    "https://mcq-generator-vsql.vercel.app", 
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
    groq_api_key=os.getenv("GROQ_API_KEY"),
    model_name=os.getenv("GROQ_MODEL_NAME"),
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

# Helper function to extract questions section
def extract_json(text: str):
    """
    Extracts the first JSON array from LLM output
    """
    match = re.search(r"\[\s*{.*}\s*\]", text, re.DOTALL)
    if not match:
        raise ValueError("No JSON array found in LLM response")

    return json.loads(match.group())

## Works only for .txt files
@app.post("/generate-mcq")
async def generate_mcq(
    file: UploadFile,
    num_questions: int = Form(...),
    difficulty: str = Form(...)
):
    try:
        text = (await file.read()).decode("utf-8")

        chain = prompt | model

        response = chain.invoke({
            "content": text,
            "num_questions": num_questions,
            "difficulty": difficulty
        })

        mcqs = extract_json(response.content)

        return {
            "mcqs": mcqs
        }
    
    except Exception as e:
        return {"error": str(e)}


# @app.post("/generate-mcq")
# async def generate_mcq(
#     file: UploadFile,
#     num_questions: int = Form(...),
#     difficulty: str = Form(...)
# ):
#     try:
#         file_ext = file.filename.split(".")[-1].lower()

#         # Save file temporarily
#         with tempfile.NamedTemporaryFile(delete=False, suffix=f".{file_ext}") as tmp:
#             tmp.write(await file.read())
#             temp_path = tmp.name

#         # Extract text based on file type
#         if file_ext == "pdf":
#             loader = PyPDFLoader(temp_path)
#             docs = loader.load()
#             text = " ".join([d.page_content for d in docs])

#         elif file_ext == "docx":
#             loader = Docx2txtLoader(temp_path)
#             docs = loader.load()
#             text = docs[0].page_content

#         elif file_ext == "txt":
#             with open(temp_path, "r", encoding="utf-8", errors="ignore") as f:
#                 text = f.read()

#         else:
#             return {"error": "Unsupported file format"}

#         chain = prompt | model

#         response = chain.invoke({
#             "content": text,
#             "num_questions": num_questions,
#             "difficulty": difficulty
#         })
#         print(response)
#         return {"mcqs": response.content}

#     except Exception as e:
#         return {"error": str(e)}
