from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from dotenv import load_dotenv
import os

# Read the .env file
load_dotenv()

# Get the database URL from .env
DATABASE_URL = os.getenv("DATABASE_URL")

# Create the connection engine (like opening a phone line to the DB)
engine = create_engine(DATABASE_URL)

# Each request gets its own session (like a conversation with the DB)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# Base class that all our table models will inherit from
Base = declarative_base()

# This function gives each API request its own DB session
# and closes it automatically when done
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()