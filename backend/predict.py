import torch
from PIL import Image
from utils import *
from config import *
from model import model
from torchvision import transforms

transforms=transforms.Compose([
    transforms.Resize((Img_Size,Img_Size)),
    transforms.ToTensor(),
    transforms.Normalize(
        mean=[0.485,0.456,0.406],
        std=[0.229,0.224,0.225]
    )
])

def predict(image):
    start=start_timer()
    img=image.convert("RGB")
    img=transforms(img)
    img=img.unsqueeze(0)
    img=img.to(device)

    with torch.no_grad():
        outputs=model(img)
        probabilities=torch.sigmoid(outputs)[0]
    probabilities=probabilities.cpu().numpy()
    predictions=[]
    for disease,confidence in zip(Diseases,probabilities):
        predictions.append({"disease":disease,"confidence":round(float(confidence*100),2),"detected":bool(confidence>=Threshold)})
    predictions=sorted(predictions,key=lambda x:x['confidence'],reverse=True)
    detected=[p for p in predictions if p["detected"]]
    if detected:
        predictions=detected
    else:
        predictions=predictions[:3]
    inference_time=stop_timer(start)

    result={
        "predictions":predictions,
        "model":{"name":MODEL_NAME,"dataset":DATASET,"roc_auc":ROC_AUC,"Image size":f"{Img_Size}x{Img_Size}"},
        "performance":{"Inference Time in ms":inference_time}
    }
    return result
