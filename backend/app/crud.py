from sqlalchemy.orm import Session
from fastapi import HTTPException
from . import models, schemas
from fastapi import HTTPException


# Products

def get_products(db: Session):
    return db.query(models.Product).all()

def get_product(db: Session, product_id: int):
    product = db.query(models.Product).filter(models.Product.id == product_id).first()
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    return product

def create_product(db: Session, product: schemas.ProductCreate):
    existing = db.query(models.Product).filter(models.Product.sku == product.sku).first()
    if existing:
        raise HTTPException(status_code=400, detail="SKU already exists")
    if product.quantity < 0:
        raise HTTPException(status_code=400, detail="Quantity cannot be negative")
    db_product = models.Product(**product.model_dump())
    db.add(db_product)
    db.commit()
    db.refresh(db_product)
    return db_product

def update_product(db: Session, product_id: int, updates: schemas.ProductUpdate):
    product = get_product(db, product_id)
    update_data = updates.model_dump(exclude_unset=True)
    if "quantity" in update_data and update_data["quantity"] < 0:
        raise HTTPException(status_code=400, detail="Quantity cannot be negative")
    for key, value in update_data.items():
        setattr(product, key, value)
    db.commit()
    db.refresh(product)
    return product

def delete_product(db: Session, product_id: int):
    product = get_product(db, product_id)

    if product.order_items:
        raise HTTPException(
            status_code=400,
            detail="Cannot delete product because it is used in existing orders"
        )

    db.delete(product)
    db.commit()

    return {"message": "Product deleted successfully"}

# Customers

def get_customers(db: Session):
    return db.query(models.Customer).all()

def get_customer(db: Session, customer_id: int):
    customer = db.query(models.Customer).filter(models.Customer.id == customer_id).first()
    if not customer:
        raise HTTPException(status_code=404, detail="Customer not found")
    return customer

def create_customer(db: Session, customer: schemas.CustomerCreate):
    existing = db.query(models.Customer).filter(models.Customer.email == customer.email).first()
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")
    db_customer = models.Customer(**customer.model_dump())
    db.add(db_customer)
    db.commit()
    db.refresh(db_customer)
    return db_customer

def update_customer(db: Session, customer_id: int, customer_data):
    customer = get_customer(db, customer_id)

    if customer_data.name is not None:
        customer.name = customer_data.name

    if customer_data.email is not None:
        customer.email = customer_data.email

    if customer_data.phone is not None:
        customer.phone = customer_data.phone

    db.commit()
    db.refresh(customer)

    return customer

def delete_customer(db: Session, customer_id: int):
    customer = get_customer(db, customer_id)

    if customer.orders:
        raise HTTPException(
            status_code=400,
            detail="Cannot delete customer because they have existing orders"
        )

    db.delete(customer)
    db.commit()

    return {"message": "Customer deleted successfully"}

# Orders

def serialize_order(order):
    return {
        "id": order.id,
        "customer_id": order.customer_id,
        "customer_name": order.customer.name,
        "total_amount": order.total_amount,
        "created_at": order.created_at,
        "order_items": [
            {
                "product_id": item.product_id,
                "product_name": item.product.name,
                "quantity": item.quantity,
                "unit_price": item.unit_price,
            }
            for item in order.order_items
        ],
    }


def get_orders(db: Session):
    orders = (
        db.query(models.Order)
        .order_by(models.Order.created_at.desc())
        .all()
    )

    return [
    serialize_order(order)
    for order in orders
]

def get_order(db: Session, order_id: int):
    order = (
        db.query(models.Order)
        .filter(models.Order.id == order_id)
        .first()
    )

    if not order:
        raise HTTPException(
            status_code=404,
            detail="Order not found"
        )

    return order

def get_order_details(
    db: Session,
    order_id: int
):
    order = get_order(db, order_id)

    return serialize_order(order)

def create_order(db: Session, order: schemas.OrderCreate):
    get_customer(db, order.customer_id)
    total = 0.0
    order_items = []
    for item in order.items:
        product = get_product(db, item.product_id)
        if product.quantity < item.quantity:
            raise HTTPException(
                status_code=400,
                detail=f"Insufficient stock for '{product.name}'. Available: {product.quantity}"
            )
        product.quantity -= item.quantity
        item_total = product.price * item.quantity
        total += item_total
        order_items.append(models.OrderItem(
            product_id=item.product_id,
            quantity=item.quantity,
            unit_price=product.price
        ))
    db_order = models.Order(
        customer_id=order.customer_id,
        total_amount=round(total, 2)
    )
    db.add(db_order)
    db.flush()
    for oi in order_items:
        oi.order_id = db_order.id
        db.add(oi)
    db.commit()
    db.refresh(db_order)
    return serialize_order(db_order)

def delete_order(db: Session, order_id: int):
    order = get_order(db, order_id)

    for item in order.order_items:
        product = get_product(
            db,
            item.product_id
        )

        product.quantity += item.quantity

    db.delete(order)
    db.commit()

    return {
        "message":
        "Order deleted successfully"
    }