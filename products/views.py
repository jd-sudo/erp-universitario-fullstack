# products/views.py
from rest_framework import viewsets
from .models import Product, InventoryMovement
from .serializers import ProductSerializer, InventoryMovementSerializer

class ProductViewSet(viewsets.ModelViewSet):
    queryset = Product.objects.all() # ¿Qué datos busco? -> Todos los productos
    serializer_class = ProductSerializer # ¿Cómo los traduzco? -> Con el serializador que creamos


# --- NUEVA VISTA ---
class MovementViewSet(viewsets.ModelViewSet):
    queryset = InventoryMovement.objects.all().order_by('-created_at') # Los más recientes primero
    serializer_class = InventoryMovementSerializer