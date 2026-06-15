from fastapi import FastAPI, File, UploadFile, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from typing import Optional
from backend.model import predict_mushroom

app = FastAPI(
    title="Mushroom AI API",
    description="FastAPI backend running PyTorch classification model for field mushroom identification",
    version="1.2.0"
)

# Enable CORS for React Web Simulator and Flutter Clients
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {
        "status": "online",
        "service": "Mushroom AI Field Classifier",
        "engine": "PyTorch + FastAPI"
    }

@app.post("/predict")
async def predict(
    file: Optional[UploadFile] = File(None),
    preset_id: Optional[str] = Form(None)
):
    # If preset is specified, bypass file requirements
    if preset_id:
        predictions = predict_mushroom(b"", preset_id=preset_id)
        return {"predictions": predictions}

    if not file:
        raise HTTPException(status_code=400, detail="Image file or preset_id is required")

    try:
        image_bytes = await file.read()
        predictions = predict_mushroom(image_bytes)
        return {"predictions": predictions}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Prediction error: {str(e)}")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("backend.main:app", host="0.0.0.0", port=8000, reload=True)
