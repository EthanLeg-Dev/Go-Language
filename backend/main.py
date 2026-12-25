from fastapi import FastAPI, Form, HTTPException, Response
from fastapi.middleware.cors import CORSMiddleware
from languages import get_languages, language_exists, add_language, delete_language
from sqlalchemy.exc import IntegrityError

#* Setup API and CORS

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_methods=["*"],
    allow_headers=["*"]
)

#* Requests endpoints

@app.get("/languages")
def read_languages():
    return get_languages()

@app.post("/languages", status_code=201)
def create_language(
    languagename: str = Form(..., min_length=1, max_length=80),
    languagecode: str = Form(..., min_length=2, max_length=2, pattern=r"^[a-z]{2}$")
):
    name = languagename.strip()
    code = languagecode.strip().lower()

    if not name or not code:
        raise HTTPException(
            status_code=422, # unprocessable content
            detail="Invalid language"
        )

    if language_exists(code):
        raise HTTPException(
            status_code=409, # conflict
            detail="Language already exists"
        )

    try:
        return add_language(name, code)
    except IntegrityError as error:
        if error.orig.args[0] == 1062: # 1062 : duplicate data
            raise HTTPException(
                status_code=409, # conflict
                detail="Language already exists"
            ) from error
        raise

@app.delete("/languages/{language_id}", status_code=204) # 204 : no content
def remote_language(language_id: int):
    deleted = delete_language(language_id)

    if not deleted:
        raise HTTPException(
            status_code=404, # not found
            detail="Language not found"
        )

    return Response(status_code=204)