from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import ProductClassView, ProductTypeView, ListingView

router = DefaultRouter()

urlpatterns = [
    path("subcategories/", ProductTypeView.as_view(), name="product-subcategories"),
    path("categories/", ProductClassView.as_view(), name="product-categories"),
    path("listings/", ListingView.as_view(), name="product-listings"),
]