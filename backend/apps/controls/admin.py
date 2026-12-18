from django.contrib import admin
from .models import QuickControl, DetailedControl
from .forms import DetailedControlForm

@admin.register(QuickControl)
class QuickControlAdmin(admin.ModelAdmin):
    list_display = ('control_type', 'control_setting')
    readonly_fields = ("control_type",)
    def has_add_permission(self, request):
        return False
    def has_delete_permission(self, request, obj=None):
        return False

@admin.register(DetailedControl)
class DetailedControlAdmin(admin.ModelAdmin):
    list_display = ('internal_name', 'control_type', 'control_setting', 'start_date', 'end_date', 'is_active')
    form = DetailedControlForm