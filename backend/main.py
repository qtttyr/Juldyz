from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from backend.config import settings
from backend.routes.auth import router as auth_router
from backend.database import Base, engine

# Create tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Juldyz API",
    description="Constellation of Good - API",
    version="0.1.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth_router)
from backend.routes.deeds import router as deeds_router
from backend.routes.galaxy import router as galaxy_router

app.include_router(deeds_router)
app.include_router(galaxy_router)


@app.get("/")
async def root():
    return {"message": "Juldyz API", "version": "0.1.0"}


@app.get("/health")
async def health():
    return {"status": "healthy"}
