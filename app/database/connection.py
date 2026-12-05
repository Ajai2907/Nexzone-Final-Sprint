
from importlib import import_module

_sqlalchemy = import_module("sqlalchemy")
create_engine = _sqlalchemy.create_engine
_orm = import_module("sqlalchemy.orm")
declarative_base = _orm.declarative_base
sessionmaker = _orm.sessionmaker

DATABASE_URL = "sqlite:///./sentinel.db"

engine = create_engine(
    DATABASE_URL,
    connect_args={"check_same_thread": False}
)

SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine
)

Base = declarative_base()


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
