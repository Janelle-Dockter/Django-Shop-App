from django.urls import path, include

urlpatterns = [
    path('banners/', include('apps.banners.urls')),
    path('products/', include('apps.products.urls')),
]