from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.dependencies import get_db
from app.schemas.auth import RegisterSchema, LoginSchema, OTPVerifySchema
from app.crud.auth import (
    create_user,
    authenticate_user,
    verify_otp,
    get_user_by_username
)
from app.utils.jwt import create_access_token

router = APIRouter(prefix="/auth", tags=["Auth"])


@router.post("/register")
def register(user: RegisterSchema, db: Session = Depends(get_db)):
    existing = get_user_by_username(db, user.user_name)

    if existing:
        raise HTTPException(status_code=400, detail="User already exists")

    new_user = create_user(db, user)

    return {
        "message": "User created successfully",
        "otp": new_user.email_otp  # (for testing only — later send email)
    }



@router.post("/login")
def login(
    form_data: LoginSchema,
    db: Session = Depends(get_db)
):
    user = authenticate_user(
        db,
        form_data.user_name,
        form_data.password
    )

    if not user:
        raise HTTPException(status_code=401, detail="Invalid credentials")

    token = create_access_token(
        {"sub": user.user_name}
    )

    return {
        "access_token": token,
        "token_type": "bearer"
    }

@router.post("/verify-otp")
def otp_verify(data: OTPVerifySchema, db: Session = Depends(get_db)):

    success = verify_otp(db, data.user_name, data.otp)

    if not success:
        raise HTTPException(status_code=400, detail="Invalid OTP")

    return {"message": "Email verified successfully"}

from app.dependencies import get_current_user


@router.get("/me")
def get_me(current_user = Depends(get_current_user)):
    return {
        "id": current_user.id,
        "email": current_user.email,
        "user_name": current_user.user_name,
        "full_name": current_user.full_name,
        "profile": current_user.profile,
        "is_email_verified": current_user.is_email_verified
    }