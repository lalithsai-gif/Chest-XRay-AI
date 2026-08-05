from PIL import Image
from predict import predict
import os

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
Image_PATH = os.path.join(BASE_DIR, "sample.png")
image=Image.open(Image_PATH)
result=predict(image)
print(result)