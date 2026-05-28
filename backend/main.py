from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from models import Product_model
from database import SessionLocal, engine
from database_model import Product, Base

app = FastAPI()

Base.metadata.create_all(bind=engine)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Add Product
@app.post("/products")
def add_product(client_product: Product_model):

    db = SessionLocal()

    new_product = Product(
        name=client_product.name,
        description=client_product.description,
        price=client_product.price,
        quantity=client_product.quantity
    )

    db.add(new_product)
    db.commit()
    db.refresh(new_product)

    db.close()

    return {
        "message": "product added successfully",
        "id": new_product.id
    }

@app.get("/products")
def get_all_products():

    db = SessionLocal()

    all_products = db.query(Product).all()

    db.close()

    return {
        "message": "fetched all products",
        "data": all_products
    }

# Update Product
@app.put("/products/{id}")
def update_product(id: int, updated_product: Product_model):

    db = SessionLocal()

    product = db.query(Product).filter(Product.id == id).first()

    if product is None:
        db.close()
        return {"message": "Product not found"}

    product.name = updated_product.name
    product.description = updated_product.description
    product.price = updated_product.price
    product.quantity = updated_product.quantity

    db.commit()

    db.close()

    return {
        "message": "successfully updated"
    }

# Delete Product
@app.delete("/products/{id}")
def delete_product(id: int):

    db = SessionLocal()

    product_to_delete = db.query(Product).filter(Product.id == id).first()

    if product_to_delete is None:
        db.close()
        return {"message": "Product not found"}

    db.delete(product_to_delete)

    db.commit()

    db.close()

    return {
        "message": "record deleted"
    }