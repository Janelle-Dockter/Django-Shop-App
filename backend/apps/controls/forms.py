from django import forms
from .models import DetailedControl

class DetailedControlForm(forms.ModelForm):
    class Meta:
        model = DetailedControl
        fields = "__all__"
        widgets = {
            "public_message": forms.TextInput(attrs={"size": 200}),
        }