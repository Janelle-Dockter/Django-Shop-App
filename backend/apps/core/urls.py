from django.urls import path, include

urlpatterns = [
    path('banners/', include('apps.banners.urls')),
    path('products/', include('apps.products.urls')),
    path('info/', include('apps.information.urls'))
]