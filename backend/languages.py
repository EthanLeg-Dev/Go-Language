from database import engine
from sqlalchemy import text

def language_exists(code: str) -> bool:
    query = text("""
        SELECT EXISTS (
            SELECT 1
            FROM languages
            WHERE code = :code
        )
    """)

    with engine.connect() as connection:
        result = connection.execute(
            query,
            {"code": code}
        )

        return bool(result.scalar()) 

def add_language(name: str, code: str):
    query = text("""
        INSERT INTO languages (name, code)
        VALUES (:name, :code)
    """)

    with engine.begin() as connection:
        result = connection.execute(
            query,
            {"name": name, "code": code}
        )

        return {
            "id": result.lastrowid,
            "name": name,
            "code": code
        }

def get_languages():
    query = text("""
        SELECT id, name, code
        FROM languages
        ORDER BY id
    """)

    with engine.connect() as connection:
        result = connection.execute(query)
        rows = result.mappings().all()

        return [dict(row) for row in rows]

def get_language_by_code(code: str):
    query = text("""
        SELECT id, name, code
        FROM languages
        WHERE code = :code
    """)

    with engine.connect() as connection :
        result = connection.execute(
            query, 
            {"code": code}
        )

        row = result.mappings().first()

        return dict(row) if row is not None else None

def delete_language(language_id: int) -> bool:
    query = text("""
        DELETE FROM languages
        WHERE id = :id
    """)

    with engine.begin() as connection:
        result = connection.execute(
            query,
            {"id": language_id}
        )
        
        return result.rowcount > 0