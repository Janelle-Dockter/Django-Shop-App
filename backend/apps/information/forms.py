from django import forms

def clear_property_if_inactive(cleaned_data, property_to_clear):
    active = cleaned_data.get("is_active")
    is_property_true = cleaned_data.get(property_to_clear)
    if active is False and is_property_true:
        cleaned_data[property_to_clear] = False
        return True
    return False

class InfoSubPageForm(forms.ModelForm):
    def clean(self):
        cleaned_data = super().clean()
        self.was_header_cleared = clear_property_if_inactive(cleaned_data, "is_header_info")
        self.was_product_cleared = clear_property_if_inactive(cleaned_data, "is_product_info")
        self.was_data_cleared = self.was_header_cleared or self.was_product_cleared
        return cleaned_data