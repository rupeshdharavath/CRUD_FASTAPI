from pydantic import BaseModel

class Product_model(BaseModel):
    name: str
    description: str
    price: float
    quantity: int