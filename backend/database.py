import os
from pathlib import Path
from dotenv import load_dotenv
from sqlalchemy import create_engine, text

ROOT_DIR = Path(__file__).resolve().parent.parent
load_dotenv(ROOT_DIR / ".env")

engine = create_engine(
    os.environ["DATABASE_URL"],
    pool_pre_ping=True
)

if __name__ == "__main__":
    with engine.connect() as connection:
        result = connection.execute(
            text("SELECT VERSION()")
        )

        print(result.scalar())