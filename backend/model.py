from config import *
import torch
import torch.nn as nn
from torchvision.models import densenet121

model=densenet121(weights=None)

model.classifier=nn.Linear(model.classifier.in_features,Num_Classes)
model.load_state_dict(torch.load(MODEL_PATH,map_location=device))

model.to(device)
model.eval()

#print(model)
