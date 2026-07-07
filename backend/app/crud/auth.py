from sqlalchemy.orm import Session
from app.models.user import User
from app.utils.security import hash_password, verify_password
from app.utils.otp import generate_otp


def get_user_by_username(db: Session, user_name: str):
    return db.query(User).filter(User.user_name == user_name).first()


def create_user(db: Session, data):
    otp = generate_otp()

    user = User(
        email=data.email,
        full_name=data.full_name,
        user_name=data.user_name,
        password=hash_password(data.password),
        email_otp=otp,
        is_email_verified=False,
    )

    db.add(user)
    db.commit()
    db.refresh(user)

    return user


def authenticate_user(db: Session, user_name: str, password: str):
    user = get_user_by_username(db, user_name)

    if not user:
        return None

    if not verify_password(password, user.password):
        return None

    return user


def verify_otp(db: Session, user_name: str, otp: str):
    user = get_user_by_username(db, user_name)

    if not user:
        return False

    if user.email_otp != otp:
        return False

    user.is_email_verified = True
    user.email_otp = None

    db.commit()

    return True