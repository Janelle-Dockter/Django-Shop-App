from django.contrib import admin
from django.urls import path
from apps.core.views import ReactView
from django.conf import settings
from django.conf.urls.static import static

admin.site.site_url = "http://10.0.0.17:3000"
admin.site.site_header = "ARTichoke Crafts Administration"
admin.site.site_title = "ARTichoke Crafts Administration"
admin.site.index_title = "Welcome to the ARTichoke Crafts Admin Panel"

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', ReactView.as_view(), name="react-view"),
] + static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)