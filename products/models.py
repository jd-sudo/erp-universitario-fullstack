# products/models.py
from django.db import models

class Product(models.Model):
    name = models.CharField(max_length=200, verbose_name="Nombre")
    description = models.TextField(blank=True, null=True, verbose_name="Descripción")
    
    # OJO DE PROFESOR: Para dinero SIEMPRE usa DecimalField.
    # Float sirve para ciencia, pero pierde centavos en finanzas.
    price = models.DecimalField(max_digits=10, decimal_places=2, verbose_name="Precio")
    
    stock = models.IntegerField(default=0, verbose_name="Stock Actual")
    created_at = models.DateTimeField(auto_now_add=True, verbose_name="Fecha de creación")

    def __str__(self):
        return f"{self.name} (${self.price})"
    
    class Meta:
        verbose_name = "Producto"
        verbose_name_plural = "Productos"
        
    # ... (Tu clase Product está aquí arriba) ...

class InventoryMovement(models.Model):
    TYPE_CHOICES = (
        ('IN', 'Entrada (Compra)'),
        ('OUT', 'Salida (Venta)'),
    )

    # ForeignKey: Este movimiento "pertenece" a un Producto específico
    product = models.ForeignKey(Product, on_delete=models.CASCADE, related_name='movements')
    movement_type = models.CharField(max_length=3, choices=TYPE_CHOICES, verbose_name="Tipo")
    quantity = models.PositiveIntegerField(verbose_name="Cantidad")
    comment = models.CharField(max_length=200, blank=True, verbose_name="Motivo")
    created_at = models.DateTimeField(auto_now_add=True)

    def save(self, *args, **kwargs):
        # --- LÓGICA DE NEGOCIO (EL CEREBRO DEL ERP) ---
        
        # 1. Si es una creación nueva (no una edición)
        if not self.pk: 
            if self.movement_type == 'IN':
                # Si entra mercancía, SUMAMOS al stock
                self.product.stock += self.quantity
            elif self.movement_type == 'OUT':
                # Si sale mercancía, RESTAMOS al stock
                # Validación extra: No vender lo que no tienes
                if self.product.stock < self.quantity:
                     raise ValueError("¡No hay suficiente stock para esta venta!")
                self.product.stock -= self.quantity
            
            # Guardamos el cambio en el producto padre
            self.product.save()

        # 2. Guardamos el movimiento
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.get_movement_type_display()} - {self.product.name} ({self.quantity})"