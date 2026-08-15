# 🩺 MedVision AI — Chest X-ray Disease Detection

### Full-Stack AI-powered Chest X-ray Analysis using DenseNet121

[![Python](https://img.shields.io/badge/Python-3.10+-3776AB?logo=python\&logoColor=white)](https://www.python.org/)
[![PyTorch](https://img.shields.io/badge/PyTorch-Deep%20Learning-EE4C2C?logo=pytorch\&logoColor=white)](https://pytorch.org/)
[![DenseNet121](https://img.shields.io/badge/Model-DenseNet121-FF6F00)](https://pytorch.org/vision/stable/models/generated/torchvision.models.densenet121.html)
[![FastAPI](https://img.shields.io/badge/FastAPI-Backend-009688?logo=fastapi\&logoColor=white)](https://fastapi.tiangolo.com/)
[![Docker](https://img.shields.io/badge/Docker-Deployment-2496ED?logo=docker\&logoColor=white)](https://www.docker.com/)
[![NIH ChestX-ray14](https://img.shields.io/badge/Dataset-NIH%20ChestX--ray14-007ACC)](https://nihcc.app.box.com/v/ChestXray-NIHCC)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

---

## 🚀 Live Demo

### 🌐 Try MedVision AI

**[👉 Open MedVision AI](https://medvision-ai-wpar.onrender.com/)**

Upload a chest X-ray and get AI-powered disease predictions directly from the deployed application.

### 💻 Source Code

**[👉 GitHub Repository](https://github.com/lalithsai-gif/Chest-XRay-AI)**

---

## 📌 Overview

**MedVision AI** is a full-stack medical imaging application that uses a **DenseNet121 deep learning model** trained on the **NIH ChestX-ray14 dataset** to analyze chest X-ray images and detect thoracic abnormalities.

Unlike a simple machine learning notebook, this project implements the complete pipeline:

```text
Chest X-ray
     │
     ▼
Frontend
     │
     ▼
FastAPI REST API
     │
     ▼
Image Preprocessing
     │
     ▼
DenseNet121
     │
     ▼
Multi-label Prediction
     │
     ▼
Confidence Scores
     │
     ▼
Interactive Results
```

The project combines **Deep Learning, Computer Vision, REST API development, frontend engineering, Docker, and cloud deployment** into a single end-to-end application.

---

## ✨ Features

* 🩻 Upload chest X-ray images
* 📤 Drag-and-drop image upload
* 🖼️ Image preview before analysis
* 🧠 DenseNet121-based disease prediction
* 🔬 Multi-label chest disease classification
* 📊 Confidence scores for detected diseases
* 🚦 Automatic abnormal / no-finding status
* 🔢 Number of detected abnormalities
* ⚡ Inference-time measurement
* 📈 Interactive confidence progress bars
* 🧠 AI-generated prediction summary
* 🌓 Dark/light theme toggle
* 📱 Responsive web interface
* 🔌 FastAPI REST API
* 🐳 Dockerized backend
* ☁️ Cloud deployment using Render

---

## 🧠 Machine Learning Model

### DenseNet121

The core model is **DenseNet121**, a convolutional neural network architecture implemented using PyTorch/Torchvision.

The model is configured for the project's multi-label chest X-ray classification task and loads the trained weights from:

```text
backend/
└── best_densenet121.pth
```

The backend initializes DenseNet121 and replaces its classifier with a custom output layer corresponding to the number of disease classes used by the project.

```python
model = densenet121(weights=None)

model.classifier = nn.Linear(
    model.classifier.in_features,
    Num_Classes
)
```

The trained checkpoint is then loaded for inference.

---

## 📊 Model Performance

The deployed application reports:

| Metric     |                      Value |
| ---------- | -------------------------: |
| Model      |                DenseNet121 |
| Dataset    |           NIH ChestX-ray14 |
| ROC-AUC    |                 **0.8268** |
| Input Size |              **224 × 224** |
| Framework  |                    PyTorch |
| Task       | Multi-label Classification |

### ROC-AUC

**0.8268**

The reported ROC-AUC represents the model's evaluation performance for the implemented chest X-ray classification task.

> Model performance should not be interpreted as clinical accuracy or diagnostic reliability.

---

## 🩻 Disease Classification

The system is designed for multi-label chest X-ray disease prediction based on the NIH ChestX-ray14 dataset.

The 14 thoracic conditions are:

|  # | Disease            |
| -: | ------------------ |
|  1 | Atelectasis        |
|  2 | Cardiomegaly       |
|  3 | Consolidation      |
|  4 | Edema              |
|  5 | Effusion           |
|  6 | Emphysema          |
|  7 | Fibrosis           |
|  8 | Hernia             |
|  9 | Infiltration       |
| 10 | Mass               |
| 11 | Nodule             |
| 12 | Pleural Thickening |
| 13 | Pneumonia          |
| 14 | Pneumothorax       |

Because the task is **multi-label classification**, an X-ray can potentially have multiple abnormalities predicted at the same time.

---

# 🏗️ System Architecture

```text
                         ┌──────────────────────┐
                         │      User            │
                         │                      │
                         │ Upload Chest X-ray   │
                         └──────────┬───────────┘
                                    │
                                    ▼
                         ┌──────────────────────┐
                         │      Frontend        │
                         │                      │
                         │ HTML + CSS + JS      │
                         └──────────┬───────────┘
                                    │
                                    │ HTTP POST
                                    ▼
                         ┌──────────────────────┐
                         │      FastAPI         │
                         │      Backend         │
                         └──────────┬───────────┘
                                    │
                                    ▼
                         ┌──────────────────────┐
                         │ Image Preprocessing  │
                         └──────────┬───────────┘
                                    │
                                    ▼
                         ┌──────────────────────┐
                         │     DenseNet121      │
                         │   Trained Weights    │
                         └──────────┬───────────┘
                                    │
                                    ▼
                         ┌──────────────────────┐
                         │ Multi-label Output   │
                         │                      │
                         │ Disease + Confidence│
                         └──────────┬───────────┘
                                    │
                                    ▼
                         ┌──────────────────────┐
                         │    Frontend UI       │
                         │                      │
                         │ Results + Summary    │
                         └──────────────────────┘
```

---

# 💻 Full-Stack Architecture

## Frontend

The frontend is built using:

* HTML5
* CSS3
* Vanilla JavaScript
* Lucide Icons
* Responsive UI
* Dark/light theme

The frontend provides:

* Image upload
* Drag-and-drop functionality
* Image preview
* API communication
* Prediction rendering
* Confidence visualization
* Analysis summary
* Model information
* Theme switching

The frontend source is located in:

```text
frontend/
├── index.html
├── style.css
└── script.js
```

---

## Backend

The backend is built using **FastAPI**.

It exposes REST endpoints for:

### Health Check

```http
GET /health
```

Used to verify that the backend and model service are running.

### Prediction

```http
POST /predict
```

Accepts an uploaded chest X-ray image and returns the model prediction.

The backend flow is:

```text
Uploaded Image
      │
      ▼
FastAPI UploadFile
      │
      ▼
PIL Image
      │
      ▼
Prediction Pipeline
      │
      ▼
DenseNet121
      │
      ▼
Prediction JSON
```

The FastAPI application also includes CORS middleware so that the frontend can communicate with the backend.

---

# 🔬 Prediction Pipeline

The inference pipeline follows:

```text
1. Upload X-ray
       ↓
2. Validate / Read Image
       ↓
3. Preprocess Image
       ↓
4. Resize to 224 × 224
       ↓
5. Convert to Tensor
       ↓
6. Normalize
       ↓
7. DenseNet121 Inference
       ↓
8. Generate Disease Scores
       ↓
9. Apply Detection Threshold
       ↓
10. Sort Predictions
       ↓
11. Return JSON
       ↓
12. Render Results in Frontend
```

---

# 📊 Prediction Interface

The frontend displays an analysis summary containing:

```text
Status
Detected Abnormalities
Inference Time
Model
```

The deployed application can show:

### 🟢 No Finding

When no disease prediction crosses the configured detection threshold.

### 🔴 Abnormal

When one or more disease predictions cross the configured threshold.

Detected diseases are displayed with:

* Disease name
* Confidence percentage
* Confidence category
* Animated progress bar

---

## 🎯 Confidence Levels

The frontend categorizes predictions based on confidence:

| Confidence | Category             |
| ---------: | -------------------- |
|      ≥ 90% | Very High Confidence |
|      ≥ 70% | High Confidence      |
|      ≥ 50% | Moderate Confidence  |
|      < 50% | Lower Confidence     |

These labels represent **model confidence only** and should not be interpreted as clinical certainty.

---

# 🧠 AI Prediction Summary

After inference, the frontend generates a summary based on the detected diseases.

For example:

```text
🔴 Abnormal

The model detected one or more abnormalities
above the configured detection threshold.

Detected:
• Effusion
• Infiltration
```

If no abnormalities cross the threshold:

```text
🟢 No Finding

The model did not identify any abnormality
above the configured detection threshold.
```

---

# 🛠️ Technology Stack

## Machine Learning

| Technology   | Purpose                     |
| ------------ | --------------------------- |
| Python       | Core programming language   |
| PyTorch      | Deep learning framework     |
| Torchvision  | Computer vision models      |
| DenseNet121  | Classification architecture |
| Pillow       | Image processing            |
| NumPy        | Numerical operations        |
| Pandas       | Dataset processing          |
| Scikit-learn | Evaluation                  |

## Backend

| Technology | Purpose                        |
| ---------- | ------------------------------ |
| FastAPI    | REST API                       |
| Uvicorn    | ASGI server                    |
| Python     | Backend runtime                |
| CORS       | Frontend-backend communication |
| Docker     | Containerization               |

## Frontend

| Technology   | Purpose                       |
| ------------ | ----------------------------- |
| HTML5        | Application structure         |
| CSS3         | Styling and responsive design |
| JavaScript   | Frontend logic                |
| Lucide Icons | UI icons                      |
| Inter        | Interface typography          |

## Deployment

| Technology | Purpose                  |
| ---------- | ------------------------ |
| GitHub     | Source control           |
| Docker     | Backend containerization |
| Render     | Cloud deployment         |

---

# 📚 Dataset

## NIH ChestX-ray14

The model was developed using the **NIH ChestX-ray14 dataset**.

The dataset is widely used for research into chest X-ray image classification and contains more than 100,000 X-ray images associated with 14 thoracic disease categories.

### Dataset

**[NIH ChestX-ray14](https://nihcc.app.box.com/v/ChestXray-NIHCC)**

The dataset itself is not included in this repository.

---

# 📁 Project Structure

```text
Chest-XRay-AI/
│
├── backend/
│   ├── .dockerignore
│   ├── .gitignore
│   ├── Dockerfile
│   ├── app.py
│   ├── best_densenet121.pth
│   ├── config.py
│   ├── model.py
│   ├── predict.py
│   ├── requirements.txt
│   ├── sample.png
│   ├── test_predict.py
│   └── utils.py
│
├── frontend/
│   ├── index.html
│   ├── script.js
│   └── style.css
│
├── notebook/
│   └── chestx-ray-working-NB.ipynb
│
├── LICENSE
└── README.md
```

---

# ⚙️ Local Development

## 1. Clone the Repository

```bash
git clone https://github.com/lalithsai-gif/Chest-XRay-AI.git
```

```bash
cd Chest-XRay-AI
```

---

# 🧠 Backend Setup

Navigate to the backend:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv venv
```

### Windows

```bash
venv\Scripts\activate
```

### Linux / macOS

```bash
source venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

---

## ▶️ Start FastAPI Backend

Run:

```bash
uvicorn app:app --reload
```

The backend will be available at:

```text
http://127.0.0.1:8000
```

FastAPI automatically provides interactive API documentation at:

```text
http://127.0.0.1:8000/docs
```

---

# 🌐 Run Frontend

The frontend is a static HTML/CSS/JavaScript application.

Open:

```text
frontend/index.html
```

or serve the frontend using a local HTTP server:

```bash
python -m http.server 5500
```

Then open:

```text
http://localhost:5500
```

Make sure the frontend API URL points to the running FastAPI backend.

---

# 🐳 Docker

The backend includes a Docker configuration for containerized deployment.

### Build

From the backend directory:

```bash
docker build -t medvision-ai .
```

### Run

```bash
docker run -p 8000:8000 medvision-ai
```

The API will then be accessible through:

```text
http://localhost:8000
```

---

# ☁️ Deployment

The backend is deployed using **Docker on Render**.

### Production Architecture

```text
                    Internet
                       │
                       ▼
             ┌───────────────────┐
             │   MedVision AI    │
             │   Web Interface   │
             └─────────┬─────────┘
                       │
                       ▼
             ┌───────────────────┐
             │     FastAPI       │
             │      API          │
             └─────────┬─────────┘
                       │
                       ▼
             ┌───────────────────┐
             │    DenseNet121    │
             │    Model          │
             └─────────┬─────────┘
                       │
                       ▼
             ┌───────────────────┐
             │    Prediction     │
             │    Response       │
             └───────────────────┘
```

### Live Deployment

**[MedVision AI — Live Application](https://medvision-ai-wpar.onrender.com/)**

---

# 🔗 Project Links

| Resource                     | Link                                                                                                              |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| 🌐 Live Demo                 | [MedVision AI](https://medvision-ai-wpar.onrender.com/)                                                           |
| 💻 GitHub                    | [Chest-XRay-AI](https://github.com/lalithsai-gif/Chest-XRay-AI)                                                   |
| 🧠 DenseNet121 Documentation | [Torchvision DenseNet121](https://pytorch.org/vision/stable/models/generated/torchvision.models.densenet121.html) |
| 🏥 Dataset                   | [NIH ChestX-ray14](https://nihcc.app.box.com/v/ChestXray-NIHCC)                                                   |

---

# 🧪 Testing

The backend contains a prediction test file:

```text
backend/test_predict.py
```

The testing workflow can be used to verify:

* Model loading
* Image preprocessing
* Prediction generation
* API behavior
* Output formatting

---

# 📈 Model Evaluation

The project evaluates the trained model using **ROC-AUC**, which is particularly useful for multi-label classification.

Current reported performance:

```text
DenseNet121
────────────────────────
ROC-AUC : 0.8268
Input   : 224 × 224
Dataset : NIH ChestX-ray14
```

---

# ⚡ Performance

The application also measures inference time.

The frontend displays the backend-reported inference time when available:

```text
Inference
---------
XX.X ms
```

This allows the deployed application to provide feedback about model execution performance.

---

# 🔐 Medical Disclaimer

> **MedVision AI is an educational and research project and is NOT a medical diagnostic system.**

The predictions generated by the model:

* Are not medical diagnoses.
* May contain false positives.
* May contain false negatives.
* Should not be used for clinical decision-making.
* Should not replace a qualified radiologist or healthcare professional.

Always consult a qualified medical professional for actual medical interpretation.

---

# ⚠️ Limitations

### Dataset Limitations

The model's performance depends on the quality and characteristics of the training dataset.

### Class Imbalance

Different diseases occur at different frequencies, which can make some abnormalities harder to detect.

### Generalization

Performance may vary on X-rays obtained from different hospitals, scanners, populations, or imaging protocols.

### Model Confidence

A high confidence score does not mean that a disease is clinically confirmed.

### Clinical Validation

This project has not undergone the regulatory and clinical validation required for medical deployment.

---

# 🔮 Future Improvements

Potential future improvements include:

* [ ] Grad-CAM explainability
* [ ] Visual localization of abnormalities
* [ ] ROC curves for individual diseases
* [ ] Precision-recall curves
* [ ] Model calibration
* [ ] Improved class imbalance handling
* [ ] EfficientNet comparison
* [ ] Vision Transformer comparison
* [ ] Better threshold optimization
* [ ] External dataset validation
* [ ] Patient-level evaluation
* [ ] Prediction history
* [ ] User authentication
* [ ] Database integration
* [ ] Medical report generation
* [ ] Production monitoring
* [ ] Automated CI/CD deployment

---

# 🎯 What This Project Demonstrates

This project demonstrates practical experience across multiple areas of software and AI engineering:

### 🤖 AI / ML

* Deep Learning
* Computer Vision
* Transfer Learning
* Multi-label Classification
* Model Evaluation
* PyTorch
* DenseNet121

### 🧑‍💻 Backend Engineering

* FastAPI
* REST API design
* File upload APIs
* Image processing
* CORS
* API error handling
* Model serving

### 🎨 Frontend Engineering

* HTML
* CSS
* JavaScript
* Responsive UI
* Interactive components
* API integration
* Client-side state handling

### 🚀 Deployment

* Docker
* Cloud deployment
* Render
* Production inference
* Frontend ↔ Backend integration

---

# 🧩 End-to-End Workflow

```text
                    DATA
                     │
                     ▼
             NIH ChestX-ray14
                     │
                     ▼
            Data Preparation
                     │
                     ▼
            Image Preprocessing
                     │
                     ▼
              DenseNet121
                     │
                     ▼
                Training
                     │
                     ▼
              Model Evaluation
                     │
                     ▼
             best_densenet121.pth
                     │
                     ▼
              FastAPI Backend
                     │
                     ▼
              Docker Container
                     │
                     ▼
                  Render
                     │
                     ▼
             MedVision AI
                     │
                     ▼
                 Frontend
                     │
                     ▼
               User Upload
                     │
                     ▼
              AI Prediction
```

---

# 🏆 Project Highlights

> 🧠 **DenseNet121** deep learning model
> 🏥 **NIH ChestX-ray14** medical imaging dataset
> 📊 **0.8268 ROC-AUC** reported model performance
> ⚡ Real-time inference pipeline
> 🔌 **FastAPI REST API**
> 🎨 Interactive frontend
> 🐳 **Dockerized backend**
> ☁️ **Cloud deployed on Render**
> 🔗 Full frontend-backend integration
> 🔬 Multi-label chest disease prediction

---

# 👨‍💻 Author

## Lalith Sai Dabbiru

**Computer Science & Engineering**
IIIT Nuzvid

### Profiles

* 💻 [GitHub](https://github.com/lalithsai-gif)
* 🔗 [LinkedIn](https://www.linkedin.com/in/lalithsai-dabbiru-9b281b375)
* 🧩 [LeetCode](https://leetcode.com/u/sr26EbSL3h)

---

# 📄 License

This project is licensed under the **MIT License**.

See the [LICENSE](LICENSE) file for more information.

---

# ⭐ Support

If you found this project interesting, useful, or educational, consider giving the repository a ⭐ on GitHub.

---

<div align="center">

### 🩺 MedVision AI

**AI-powered Chest X-ray Disease Detection**

Built with ❤️ using **PyTorch • DenseNet121 • FastAPI • JavaScript • Docker**

**Educational & Research Purposes Only**

</div>

[1]: https://github.com/lalithsai-gif/Chest-XRay-AI "GitHub - lalithsai-gif/Chest-XRay-AI: Using DenseNet121 pretrained model developing a chest diseases prediction system · GitHub"
