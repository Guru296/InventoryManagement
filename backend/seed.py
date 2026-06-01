import os
from app.database import engine, SessionLocal, Base
from app.models import Product, Customer, Order, OrderItem
import random
from datetime import datetime, timedelta

def seed_db():
    print("Dropping all tables...")
    Base.metadata.drop_all(bind=engine)
    
    print("Creating all tables...")
    Base.metadata.create_all(bind=engine)
    
    db = SessionLocal()
    
    print("Seeding Customers...")
    customers_data = [
        {"name": "Aarav Sharma", "email": "aarav.sharma@example.in", "phone": "+91 98765 43210"},
        {"name": "Priya Patel", "email": "priya.patel@example.in", "phone": "+91 91234 56789"},
        {"name": "Rohan Desai", "email": "r.desai@example.in", "phone": "+91 99887 76655"},
        {"name": "Ananya Singh", "email": "ananya.s@example.in", "phone": "+91 98989 12345"},
        {"name": "Vikram Malhotra", "email": "vikram.m@example.in", "phone": "+91 90000 11111"},
    ]
    db_customers = []
    for c in customers_data:
        customer = Customer(**c)
        db.add(customer)
        db_customers.append(customer)
    
    db.commit()
    for c in db_customers:
        db.refresh(c)
        
    print("Seeding Products...")
    products_data = [
        {"name": "Ergonomic Office Chair", "sku": "FURN-CHR-001", "price": 299.99, "quantity": 42, "image_url": "/images/ergonomic_chair_1780327092140.png"},
        {"name": "Mechanical Keyboard", "sku": "TECH-KEY-002", "price": 149.50, "quantity": 18, "image_url": "/images/mechanical_keyboard_1780327107643.png"},
        {"name": "Noise Cancelling Headphones", "sku": "TECH-AUD-003", "price": 249.00, "quantity": 5, "image_url": "/images/noise_cancelling_headphones_1780327122832.png"},
        {"name": "27-inch 4K Monitor", "sku": "TECH-MON-004", "price": 399.99, "quantity": 12, "image_url": "/images/4k_monitor_1780327146837.png"},
        {"name": "Wireless Ergonomic Mouse", "sku": "TECH-MOU-005", "price": 79.99, "quantity": 30, "image_url": "/images/wireless_mouse_1780327167911.png"},
        {"name": "Adjustable Standing Desk", "sku": "FURN-DSK-006", "price": 499.00, "quantity": 8, "image_url": "/images/standing_desk_1780327182753.png"},
    ]
    db_products = []
    for p in products_data:
        product = Product(**p)
        db.add(product)
        db_products.append(product)
    
    db.commit()
    for p in db_products:
        db.refresh(p)
        
    print("Seeding Orders...")
    for i in range(10):
        customer = random.choice(db_customers)
        # Select 1 to 3 random products
        num_items = random.randint(1, 3)
        selected_products = random.sample(db_products, num_items)
        
        total_amount = 0
        order = Order(
            customer_id=customer.id, 
            total_amount=0,
            created_at=datetime.utcnow() - timedelta(days=random.randint(0, 10), hours=random.randint(0, 23))
        )
        db.add(order)
        db.commit()
        db.refresh(order)
        
        for p in selected_products:
            qty = random.randint(1, 2)
            unit_price = p.price
            total_amount += qty * unit_price
            order_item = OrderItem(
                order_id=order.id,
                product_id=p.id,
                quantity=qty,
                unit_price=unit_price
            )
            db.add(order_item)
            
        order.total_amount = round(total_amount, 2)
        db.commit()

    print("Seed complete!")

if __name__ == "__main__":
    seed_db()
