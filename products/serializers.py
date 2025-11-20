# products/serializers.py
from rest_framework import serializers
from .models import Product, InventoryMovement # <--- Importa el nuevo modelo

class ProductSerializer(serializers.ModelSerializer):
    class Meta:
        model = Product
        fields = '__all__'

# --- NUEVO SERIALIZER ---
class InventoryMovementSerializer(serializers.ModelSerializer):
    class Meta:
        model = InventoryMovement
        fields = '__all__'
    
    # Un truco para que el API valide el stock antes de guardar
    def validate(self, data):
        if data['movement_type'] == 'OUT' and data['product'].stock < data['quantity']:
            raise serializers.ValidationError("No hay suficiente stock disponible.")
        return data