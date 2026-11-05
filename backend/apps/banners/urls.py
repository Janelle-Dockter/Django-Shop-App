from django.urls import path, include
from rest_framework.routers import DefaultRouter
from . import views
from .views import HomepageBannerView

router = DefaultRouter()

router.register(r'homepage-banner', HomepageBannerView, basename='homepage-banner')

urlpatterns = router.urls