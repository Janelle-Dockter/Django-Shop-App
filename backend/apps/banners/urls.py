from django.urls import path, include
from rest_framework.routers import DefaultRouter
from . import views
from .views import HomepageBannerView, HomepageButtonImageView, SalesPageBannerView, SeasonalPageBannerView

router = DefaultRouter()

router.register(r'sales-page', SalesPageBannerView, basename='sales-page-banner')
router.register(r'seasonal-page', SeasonalPageBannerView, basename='seasonal-page-banner')

urlpatterns = [
    path("", include(router.urls)),
    path(
        "homepage/current/",
        HomepageBannerView.as_view({"get": "current"}),
        name="homepage-banner-current",
    ),
    path(
        "homepage/color/",
        HomepageBannerView.as_view({"get": "color"}),
        name="homepage-banner-color",
    ),
    path("homepage-buttons/", HomepageButtonImageView.as_view(), name="homepage-buttons"),
]