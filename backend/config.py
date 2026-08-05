import torch
import os

if torch.cuda.is_available():
    device="cuda"
else:
    device="cpu"

MODEL_NAME="DENSE121"
BASE_DIR=os.path.dirname(os.path.abspath(__file__))
MODEL_PATH=os.path.join(BASE_DIR,"best_densenet121.pth")

DATASET="NIH Dataset"

Img_Size=224
Num_Classes=14

Threshold=0.5

ROC_AUC=0.827

Diseases=[
    "Atelectasis",
    "Cardiomegaly",
    "Effusion",
    "Infiltration",
    "Mass",
    "Nodule",
    "Pneumonia",
    "Pneumothorax",
    "Consolidation",
    "Edema",
    "Emphysema",
    "Fibrosis",
    "Pleural_Thickening",
    "Hernia"
]