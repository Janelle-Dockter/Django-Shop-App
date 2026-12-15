from django import forms
from django.forms.models import BaseInlineFormSet
from .models import Product, CustomizationInstance, CustomizationOption, Listing, ProductImage, FreeTextInstance, ImageUploadInstance

def clear_header_if_inactive(cleaned_data):
    active = cleaned_data.get("is_active")
    is_header = cleaned_data.get("is_header_category")
    if active is False and is_header:
        cleaned_data["is_header_category"] = False
        return True
    return False

def clear_header_if_orphaned(cleaned_data):
    parent = cleaned_data.get("parent")
    is_header = cleaned_data.get("is_header_category")
    if parent is None and is_header:
        cleaned_data["is_header_category"] = False
        return True
    return False

def check_parent_status(self, cleaned_data, parent_name, status_name, error_message):
    status = cleaned_data.get(status_name)
    parent = cleaned_data.get(parent_name)
    if status and parent is not None and not getattr(parent, status_name, False):
        self.add_error(parent_name, error_message)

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
        self.was_header_cleared = clear_header_if_inactive(cleaned_data) or clear_header_if_orphaned(cleaned_data)
        check_parent_status(self, cleaned_data, 'parent', 'is_active', "The parent category must be active when this subcatgory is active.")
        check_parent_status(self, cleaned_data, 'parent', 'is_header_category', "The parent category must be a header when this subcatgory is a header.")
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

class ListingForm(forms.ModelForm):
    class Meta:
        model = Listing
        fields = "__all__"
        widgets = {
            "title": forms.TextInput(attrs={"size": 200}),
        }

    # Makes customizations dynamic based on what product is selected
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)

        if self.is_bound:
            product_id = self.data.get("product")
        else:
            product_id = self.instance.product_id

        if product_id:
            customization_options = (CustomizationOption.objects.filter(custom_instance__product_link_id=product_id))
            images = ProductImage.objects.filter(product_id=product_id)
            categories = self.fields["categories"].queryset.filter(products__id=product_id).distinct()
            subcategories = self.fields["subcategories"].queryset.filter(products__id=product_id).distinct()
        else:
            customization_options = CustomizationOption.objects.none()
            images = ProductImage.objects.none()
            categories = self.fields["categories"].queryset.none()
            subcategories = self.fields["subcategories"].queryset.none()
        
        self.fields["customizations"].queryset = customization_options
        self.fields["cover_photo"].queryset = images
        self.fields["hover_photo"].queryset = images
        self.fields["categories"].queryset = categories
        self.fields["subcategories"].queryset = subcategories
        
    # Checks that a listing wasn't reactivated while the associated product is inactive
    def clean(self):
        cleaned_data = super().clean()
        self.was_category_added = add_category_from_subcategory(cleaned_data)
        check_parent_status(self, cleaned_data, 'product', 'is_active', "The product must be active when this listing is active.")
        return cleaned_data

class CustomizationInstanceForm(forms.ModelForm):
    class Meta:
        model = CustomizationInstance
        fields = "__all__"

    def __init__(self, *args, product = None, **kwargs):
        super().__init__(*args, **kwargs)

        product_id = product or self.instance.product_link_id

        if product_id:
            self.fields["required_option_id"].queryset = (
                CustomizationOption.objects
                .filter(custom_instance__product_link_id=product_id)
                .exclude(custom_instance_id=self.instance.pk)
            )
        else:
            self.fields["required_option_id"].queryset = CustomizationOption.objects.none()


class FreeTextInstanceForm(forms.ModelForm):
    class Meta:
        model = FreeTextInstance
        fields = "__all__"

    def __init__(self, *args, product = None, **kwargs):
        super().__init__(*args, **kwargs)

        product_id = product or self.instance.product_link_id

        if product_id:
            self.fields["required_option_id"].queryset = (
                CustomizationOption.objects
                .filter(custom_instance__product_link_id=product_id)
            )
        else:
            self.fields["required_option_id"].queryset = CustomizationOption.objects.none()

class ImageUploadInstanceForm(forms.ModelForm):
    class Meta:
        model = ImageUploadInstance
        fields = "__all__"

    def __init__(self, *args, product = None, **kwargs):
        super().__init__(*args, **kwargs)

        product_id = product or self.instance.product_link_id

        if product_id:
            self.fields["required_option_id"].queryset = (
                CustomizationOption.objects
                .filter(custom_instance__product_link_id=product_id)
            )
        else:
            self.fields["required_option_id"].queryset = CustomizationOption.objects.none()

class ProductFilteringInlineFormSet(BaseInlineFormSet):
    def get_form_kwargs(self, index):
        kwargs = super().get_form_kwargs(index)
        kwargs["product"] = self.instance.pk
        return kwargs