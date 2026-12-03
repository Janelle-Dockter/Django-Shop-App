from rest_framework import serializers
from .models import ProductClass, ProductType

class ProductClassSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProductClass
        fields = ['name', 'is_header_category', 'is_active']

class ProductTypeSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProductType
        fields = ['name', 'is_header_category', 'is_active', 'parent']