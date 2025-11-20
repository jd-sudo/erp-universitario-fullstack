from django.contrib import admin
from django.urls import path, include # <--- ¡AQUÍ ESTABA EL FANTASMA! Faltaba 'path'
from rest_framework.routers import DefaultRouter
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

# Importamos tus vistas
from products.views import ProductViewSet, MovementViewSet
from users.views import RegisterView # <--- La nueva vista de registro

# Configuración del Router
router = DefaultRouter()
router.register(r'products', ProductViewSet)
router.register(r'movements', MovementViewSet)

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include(router.urls)),
    
    # Rutas de Token (Login)
    path('api/token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('api/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    
    # Ruta de Registro
    path('api/register/', RegisterView.as_view(), name='auth_register'),
]