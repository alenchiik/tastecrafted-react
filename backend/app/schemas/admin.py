from pydantic import BaseModel, Field

from app.database.tables import UserRole


class ChangeUserRoleRequest(BaseModel):
    role: UserRole = Field(description="Новая роль пользователя: basic/admin/superadmin")