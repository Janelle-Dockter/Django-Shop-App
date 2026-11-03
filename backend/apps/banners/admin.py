from django.contrib import admin
from .models import HomepageBanner

@admin.register(HomepageBanner)
class HomepageBannerAdmin(admin.ModelAdmin):
    list_display = ('title', 'description', 'is_homepage')
    fieldsets = (
        (None, {'fields': ('title', 'description', 'is_homepage')}),
        ('Banner Image', {'fields': ('image',)}),
    )
