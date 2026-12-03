from rest_framework import serializers
from .models import HomepageBanner, HomepageBlockColor, HomepageButtonPicture

class HomepageBannerSerializer(serializers.ModelSerializer):
    class Meta:
        model = HomepageBanner
        fields = ['image', 'title', 'description', 'is_homepage']

class HomepageBlockColorSerializer(serializers.ModelSerializer):
    class Meta:
        model = HomepageBlockColor
        fields = ['color', 'title', 'description', 'is_homepage']

class HomepageButtonPictureSerializer(serializers.ModelSerializer):
    class Meta:
        model = HomepageButtonPicture
        fields = ['image', 'title', 'is_active', 'navigation_path', 'category_link']