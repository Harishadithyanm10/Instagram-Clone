from pydantic import BaseModel, EmailStr


class RegisterSchema(BaseModel):
    email: EmailStr
    full_name: str
    user_name: str
    password: str


class LoginSchema(BaseModel):
    user_name: str
    password: str


class OTPVerifySchema(BaseModel):
    user_name: str
    otp: str


class TokenSchema(BaseModel):
    access_token: str
    token_type: str = "bearer"