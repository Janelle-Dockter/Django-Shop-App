from django.contrib import admin
from .models import AboutPage, FaqPage, InfoSubPage

@admin.register(AboutPage)
class AboutPageAdmin(admin.ModelAdmin):
    list_display = ('internal_name', 'is_nav_source')

@admin.register(FaqPage)
class FaqPagePageAdmin(admin.ModelAdmin):
    list_display = ('internal_name', 'is_nav_source')

@admin.register(InfoSubPage)
class InfoSubPageAdmin(admin.ModelAdmin):
    list_display = ('title', 'is_header_info', 'is_product_info', 'is_active')