from backend.database import engine, Base
from backend.models import Action, Decision, Policy

def init_db():
    Base.metadata.create_all(bind=engine)
    print("Database tables created successfully")

if __name__ == "__main__":
    init_db()
