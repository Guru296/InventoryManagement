from pydantic import BaseModel, EmailStr
from typing import List, Optional
from datetime import datetime


# ─── Product Schemas ──────────────────────────────────────
class ProductCreate(BaseModel):
    name: str
    sku: str
    price: float
    quantity: int
    image_url: Optional[str] = None

class ProductUpdate(BaseModel):
    name: Optional[str] = None
    price: Optional[float] = None
    quantity: Optional[int] = None
    image_url: Optional[str] = None

class ProductOut(BaseModel):
    id: int
    name: str
    sku: str
    price: float
    quantity: int
    image_url: Optional[str] = None

    class Config:
        from_attributes = True


# ─── Customer Schemas ─────────────────────────────────────
class CustomerCreate(BaseModel):
    name: str
    email: EmailStr        # validates email format automatically
    phone: str

class CustomerOut(BaseModel):
    id: int
    name: str
    email: str
    phone: str

    class Config:
        from_attributes = True

class CustomerUpdate(BaseModel):
    name: Optional[str] = None
    email: Optional[EmailStr] = None
    phone: Optional[str] = None

# ─── Order Schemas ────────────────────────────────────────
class OrderItemCreate(BaseModel):
    product_id: int
    quantity: int

class OrderItemOut(BaseModel):
    product_id: int
    quantity: int
    unit_price: float

    class Config:
        from_attributes = True

class OrderItemDetails(BaseModel):
    product_id: int
    product_name: str
    quantity: int
    unit_price: float

    class Config:
        from_attributes = True

class OrderCreate(BaseModel):
    customer_id: int
    items: List[OrderItemCreate]   # list of products + quantities

class OrderOut(BaseModel):
    id: int
    customer_id: int
    customer_name: str
    total_amount: float
    created_at: datetime
    order_items: List[OrderItemDetails] = []

    class Config:
        from_attributes = True