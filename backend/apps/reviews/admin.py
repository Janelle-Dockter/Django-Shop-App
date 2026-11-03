from django.contrib import admin
from .models import Review
from django import forms

@admin.register(Review)
class ReviewAdmin(admin.ModelAdmin):
    list_display = ('title', 'name', 'star_rating', 'is_approved')
    fieldsets = (
        ('Review Info', {'fields': ('title', 'content', 'star_rating')}),
        ('User Info', {'fields': ('author', 'name')}),
        ('Product Info', {'fields': ('product','review_image',)}),
        ('Approval Status', {'fields': ('is_approved', 'is_etsy_review')}),
    )

    def clean(self):
        cleaned_data = super().clean()
        author = cleaned_data.get('author')
        name = cleaned_data.get('name')

        if not author and not name:
            raise forms.ValidationError(
                "Please fill in 'name' if you are not linking an account."
            )

        return cleaned_data