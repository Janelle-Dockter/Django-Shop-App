from django.contrib import admin, messages
from .forms import InfoSubPageForm
from .models import AboutPage, FaqPage, InfoSubPage


@admin.register(AboutPage)
class AboutPageAdmin(admin.ModelAdmin):
    list_display = ('internal_name', 'is_nav_source')

@admin.register(FaqPage)
class FaqPagePageAdmin(admin.ModelAdmin):
    list_display = ('internal_name', 'is_nav_source')

@admin.register(InfoSubPage)
class InfoSubPageAdmin(admin.ModelAdmin):
    form = InfoSubPageForm
    list_display = ('title', 'is_header_info', 'is_product_info', 'is_active')
    def save_model(self, request, obj, form, change):
        was_data_cleared = getattr(form, "was_data_cleared", False)
        super().save_model(request, obj, form, change)
        if was_data_cleared:
            self.message_user(request, f"Header or Product Info deactivated when {obj.title} was marked Inactive", level = messages.INFO)