import torch
from PIL import Image
from utils import *
from config import *
from model import model
from torchvision import transforms

transforms=transforms.compose([
    transforms.Resize((Img_Size,Img_Size)),
    transforms.Grayscale(num_out_channels=3),
    transforms.ToTensor(),
    transforms.Normalize(
        mean=[0.485,0.456,0.406],
        std=[0.229,0.224,0.225]
    )
])

def predict(image):
    start=start_timer()
    img=Image.convert("RGB")
    img=transforms(img)
    img=img.unsqueze(0)
    img=img.to(device)

    with torch.no_grad():
        outputs=model(img)
        probabilities=torch.sigmoid(outputs)[0]
    probabilities=probabilities.cpu().numpy()
    predictions=[]
    for disease,confidence in zip(Diseases,probabilities):
        predictions.append({"disease":disease,"confidence":round(float(confidence*100),2),"detected":confidence>=Threshold})
    predictions=sorted(predictions,key=lambda x:x['confidence'],reverse=True)
    inference_time=stop_timer(start)

    result={
        "predictions":predictions,
        "model":{"name":MODEL_NAME,"dataset":DATASET,"roc_auc":ROC_AUC,"Image size":f"{Img_Size}x{Img_Size}"},
        "performance":{"Inference Time in ms":inference_time}
    }
    return result