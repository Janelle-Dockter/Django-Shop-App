from django import forms
from .models import Product

def clear_header_if_inactive(cleaned_data):
    active = cleaned_data.get("is_active")
    is_header = cleaned_data.get("is_header_category")
    if active is False and is_header:
        cleaned_data["is_header_category"] = False
        return True
    return False

def check_parent_active_status(self, cleaned_data):
    active = cleaned_data.get("is_active")
    parent = cleaned_data.get("parent")
    if active and parent is not None and not parent.is_active:
        self.add_error("parent", "The parent category must be active when this subcatgory is active.")

def check_parent_header_status(self, cleaned_data):
    active = cleaned_data.get("is_header_category")
    parent = cleaned_data.get("parent")
    if active and parent is not None and not parent.is_header_category:
        self.add_error("parent", "The parent category must be a header when this subcatgory is a header.")

def add_category_from_subcategory(cleaned_data):
    subcategories = cleaned_data.get("subcategories") or []
    original_categories = cleaned_data.get("categories") or []

    categories = set(original_categories)
    for subcategory in subcategories:
        if subcategory.parent_id is not None:
            categories.add(subcategory.parent)
    cleaned_data["categories"] = list(categories)
    return categories != set(original_categories)


class ProductClassForm(forms.ModelForm):
    def clean(self):
        cleaned_data = super().clean()
        self.was_header_cleared = clear_header_if_inactive(cleaned_data)
        return cleaned_data


class ProductTypeForm(forms.ModelForm):
    def clean(self):
        cleaned_data = super().clean()
        self.was_header_cleared = clear_header_if_inactive(cleaned_data)
        check_parent_active_status(self, cleaned_data)
        check_parent_header_status(self, cleaned_data)
        return cleaned_data

class ProductForm(forms.ModelForm):
    def clean(self):
        cleaned_data = super().clean()
        self.was_category_added = add_category_from_subcategory(cleaned_data)
        return cleaned_data
    class Meta:
        model = Product
        fields = "__all__"
        widgets = {
            "title": forms.TextInput(attrs={"size": 200}),
        }