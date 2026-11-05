from rest_framework import serializers
from .models import HomepageBanner

class HomepageBannerSerializer(serializers.ModelSerializer):
    class Meta:
        model = HomepageBanner
        fields = ['image', 'title', 'description', 'is_homepage']