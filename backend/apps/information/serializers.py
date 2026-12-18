from rest_framework import serializers
from .models import InfoSubPage

class InfoSubPageSerializer(serializers.ModelSerializer):
    class Meta:
        model = InfoSubPage
        fields = ['title', 'contents', 'is_header_info', 'is_product_info', 'is_active']