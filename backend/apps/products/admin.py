from django.contrib import admin
from .models import Product, ProductType, Sale, SeasonalPromo
from django import forms

@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ('title', 'image')
    fieldsets = (
        (None, {'fields': ('title', 'description')}),
        ('Product Images', {'fields': ('image',)}),
    )

@admin.register(ProductType)
class ProductTypeAdmin(admin.ModelAdmin):
    list_display = ('name', 'parent', 'is_header_category', 'is_active')

    def clean(self):
        cleaned_data = super().clean()
        active_status = cleaned_data.get('is_active')
        header_status = cleaned_data.get('is_header_category')
        parent = cleaned_data.get("parent")

        if not active_status and header_status:
            raise forms.ValidationError(
                "Please remove this category from website header before deactivating it."
            )
        if parent and parent.parent_id is not None:
            raise forms.ValidationError(
                "Please remove this category from website header before deactivating it."
            )
        
        return cleaned_data

@admin.register(Sale)
class SaleAdmin(admin.ModelAdmin):
    list_display = ('tagline', 'amount', 'sale_type', 'is_active')

@admin.register(SeasonalPromo)
class SeasonalPromoAdmin(admin.ModelAdmin):
    list_display = ('name', 'is_active')