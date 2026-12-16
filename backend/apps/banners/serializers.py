from rest_framework import serializers
from .models import HomepageBanner, HomepageBlockColor, HomepageButtonPicture, SalesPageBanner, SeasonalPageBanner

class HomepageBannerSerializer(serializers.ModelSerializer):
    class Meta:
        model = HomepageBanner
        fields = ['image', 'title', 'is_homepage']

class HomepageBlockColorSerializer(serializers.ModelSerializer):
    class Meta:
        model = HomepageBlockColor
        fields = ['color', 'title', 'is_homepage']

class HomepageButtonPictureSerializer(serializers.ModelSerializer):
    class Meta:
        model = HomepageButtonPicture
        fields = ['image', 'title', 'is_active', 'navigation_path', 'category_link']

class SalesPageBannerSerializer(serializers.ModelSerializer):
    class Meta:
        model = SalesPageBanner
        fields = ['image', 'title', 'is_banner']

class SeasonalPageBannerSerializer(serializers.ModelSerializer):
    class Meta:
        model = SeasonalPageBanner
        fields = ['image', 'title', 'is_banner']