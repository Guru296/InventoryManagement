from sqlalchemy import Column, Integer, String, Float, ForeignKey, DateTime
from sqlalchemy.orm import relationship
from datetime import datetime
from .database import Base

# ─── Products Table ───────────────────────────────────────
class Product(Base):
    __tablename__ = "products"

    id       = Column(Integer, primary_key=True, index=True)
    name     = Column(String, nullable=False)
    sku      = Column(String, unique=True, nullable=False)  # must be unique
    price    = Column(Float, nullable=False)
    quantity = Column(Integer, nullable=False, default=0)   # cannot be negative
    image_url= Column(String, nullable=True)

    # One product can appear in many order items
    order_items = relationship("OrderItem", back_populates="product")


# ─── Customers Table ──────────────────────────────────────
class Customer(Base):
    __tablename__ = "customers"

    id    = Column(Integer, primary_key=True, index=True)
    name  = Column(String, nullable=False)
    email = Column(String, unique=True, nullable=False)     # must be unique
    phone = Column(String, nullable=False)

    # One customer can have many orders
    orders = relationship("Order", back_populates="customer")


# ─── Orders Table ─────────────────────────────────────────
class Order(Base):
    __tablename__ = "orders"

    id = Column(Integer, primary_key=True, index=True)
    customer_id = Column(
        Integer,
        ForeignKey("customers.id"),
        nullable=False
    )
    total_amount = Column(Float, default=0.0)
    created_at = Column(
        DateTime,
        default=datetime.utcnow
    )

    customer = relationship(
        "Customer",
        back_populates="orders"
    )

    order_items = relationship(
        "OrderItem",
        back_populates="order",
        cascade="all, delete-orphan"
    )

# ─── OrderItems Table (links Orders to Products) ──────────
class OrderItem(Base):
    __tablename__ = "order_items"

    id         = Column(Integer, primary_key=True, index=True)
    order_id   = Column(Integer, ForeignKey("orders.id"), nullable=False)
    product_id = Column(Integer, ForeignKey("products.id"), nullable=False)
    quantity   = Column(Integer, nullable=False)
    unit_price = Column(Float, nullable=False)              # price at time of order

    order   = relationship("Order", back_populates="order_items")
    product = relationship("Product", back_populates="order_items")