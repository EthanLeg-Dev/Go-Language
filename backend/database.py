import os
from pathlib import Path
from dotenv import load_dotenv
from sqlalchemy import create_engine, text

load_dotenv(Path(__file__).with_name(".env"))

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