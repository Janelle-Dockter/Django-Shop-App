from django.contrib import admin
from .models import Product

@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ('title', 'image')
    fieldsets = (
        (None, {'fields': ('title', 'description')}),
        ('Product Images', {'fields': ('image',)}),
    )
