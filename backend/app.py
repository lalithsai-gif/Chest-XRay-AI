from fastapi import FastAPI,UploadFile,File
from fastapi.middleware.cors import CORSMiddleware
from PIL import Image
from predict import predict
import logging

logging.basicConfig(level=logging.INFO,format="%(asctime)s | %(levelname)s | %(message)s")

logger=logging.getLogger(__name__)

app=FastAPI(title="Chest Disease Prediction",description="AI Powered Multi-label Classification prediction by xrays",version="1.0.0")

app.add_middleware(CORSMiddleware,allow_origins=["*"],allow_credentials=True,allow_methods=["*"],allow_headers=["*"])

@app.get("/")
def home():
    return {"message":"Project ChestXray","status":"running"}

@app.get("/health")
def health():
    return {"message":"Healthy Status",
            "Status":"Running Model"}

@app.post("/predict")
async def prediction(file:UploadFile=File(...)):
    try:
        logger.info(f"prediction Request:{file.filename}")
        image=Image.open(file.file)
        result=predict(image)
        logger.info("Prediction Success")
        return result
    except Exception as e:
        logger.error(str(e))
        return {"error":str(e)}
        
