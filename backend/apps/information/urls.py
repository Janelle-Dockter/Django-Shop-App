from django.urls import path, include
from rest_framework.routers import DefaultRouter
from . import views
from .views import InfoSubPageView

urlpatterns = [
    path("subpages/", InfoSubPageView.as_view(), name="homepage-buttons"),
]