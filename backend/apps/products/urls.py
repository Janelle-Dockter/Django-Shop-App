from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import ProductClassView, ProductTypeView, ListingView, SaleListingView, SeasonalListingView, ProductView

router = DefaultRouter()

urlpatterns = [
    path("subcategories/", ProductTypeView.as_view(), name="product-subcategories"),
    path("categories/", ProductClassView.as_view(), name="product-categories"),
    path("listings/", ListingView.as_view(), name="product-listings"),
    path("sale-listings/", SaleListingView.as_view(), name="sale-listings"),
    path("seasonal-listings/", SeasonalListingView.as_view(), name="seasonal-listings"),
    path("product/<int:pk>/", ProductView.as_view(), name="product-detail"),
]