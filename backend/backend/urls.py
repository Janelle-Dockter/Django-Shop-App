from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from django.views.generic.base import RedirectView

admin.site.site_url = "http://10.0.0.17:3000"
admin.site.site_header = "ARTichoke Crafts Administration"
admin.site.site_title = "ARTichoke Crafts Administration"
admin.site.index_title = "Welcome to the ARTichoke Crafts Admin Panel"

urlpatterns = [
    path('', RedirectView.as_view(url='/admin/')),
    path('admin/', admin.site.urls),
    path('api/', include('apps.core.urls'))
] + static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)