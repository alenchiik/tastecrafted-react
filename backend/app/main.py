from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.controllers import all_routers

app = FastAPI(title="TasteCrafted API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

for router in all_routers:
    app.include_router(router)