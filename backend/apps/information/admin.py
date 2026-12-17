from django.contrib import admin
from .models import AboutPage, FaqPage, AboutSubPages

@admin.register(AboutPage)
class AboutPageAdmin(admin.ModelAdmin):
    list_display = ('internal_name', 'is_nav_source')

@admin.register(FaqPage)
class FaqPagePageAdmin(admin.ModelAdmin):
    list_display = ('internal_name', 'is_nav_source')