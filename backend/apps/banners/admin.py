from django.contrib import admin
from .models import HomepageBanner, HomepageBlockColor, HomepageButtonPicture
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
    list_display = ('title', 'navigation_path', 'is_active')
    fields = ('title', 'navigation_path', 'image', 'is_active')
    readonly_fields = ('navigation_path',)

    def has_add_permission(self, request):
        return False