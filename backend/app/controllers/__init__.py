from app.controllers.auth import router as auth_router
from app.controllers.items import router as items_router
from app.controllers.me import router as me_router
from app.controllers.health import router as health_router
from app.controllers.admin import router as admin_router

all_routers = [
    health_router,
    auth_router,
    items_router,
    me_router,
    admin_router,
]