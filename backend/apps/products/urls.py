from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import ProductClassView, ProductTypeView

router = DefaultRouter()

urlpatterns = [
    path("subcategories/", ProductTypeView.as_view(), name="product-subcategories"),
    path("categories/", ProductClassView.as_view(), name="product-categories")
]