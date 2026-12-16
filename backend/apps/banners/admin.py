from django.contrib import admin
from .models import HomepageBanner, HomepageBlockColor, HomepageButtonPicture, SalesPageBanner, SeasonalPageBanner
from .forms import ColorChooserForm

@admin.register(HomepageBanner)
class HomepageBannerAdmin(admin.ModelAdmin):
    list_display = ('title', 'description', 'is_homepage')
    fieldsets = (
        (None, {'fields': ('title', 'description', 'is_homepage')}),
        ('Banner Image', {'fields': ('image',)}),
    )

@admin.register(HomepageBlockColor)
class HomepageBlockColorAdmin(admin.ModelAdmin):
    list_display = ('title', 'description', 'is_homepage')
    form = ColorChooserForm

@admin.register(HomepageButtonPicture)
class HomepageButtonPictureAdmin(admin.ModelAdmin):
    list_display = ('title', 'navigation_path', 'category_link', 'is_active')
    readonly_fields = ('navigation_path',)

@admin.register(SalesPageBanner)
class SalesPageBannerAdmin(admin.ModelAdmin):
    list_display = ('title', 'description', 'is_banner')
    fieldsets = (
        (None, {'fields': ('title', 'description', 'is_banner')}),
        ('Banner Image', {'fields': ('image',)}),
    )

@admin.register(SeasonalPageBanner)
class SalesPageBannerAdmin(admin.ModelAdmin):
    list_display = ('title', 'description', 'is_banner')
    fieldsets = (
        (None, {'fields': ('title', 'description', 'is_banner')}),
        ('Banner Image', {'fields': ('image',)}),
    )