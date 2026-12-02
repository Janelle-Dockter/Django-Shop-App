from django.urls import path, include
from rest_framework.routers import DefaultRouter
from . import views
from .views import HomepageBannerView, HomepageButtonImageView

router = DefaultRouter()

router.register(r'homepage-banner', HomepageBannerView, basename='homepage-banner')

urlpatterns = [
    path("", include(router.urls)),
    path("homepage-buttons/", HomepageButtonImageView.as_view(), name="homepage-buttons")
]