from django import forms
from .models import HomepageBlockColor

class ColorChooserForm(forms.ModelForm):
    class Meta:
        model = HomepageBlockColor
        fields = "__all__"
        widgets = {
            "color": forms.TextInput(attrs={"type": "color"}),
        }