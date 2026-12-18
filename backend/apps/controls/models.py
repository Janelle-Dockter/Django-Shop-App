from django.db import models

class ControlType(models.TextChoices):
    WEBSITE = "WEBSITE", "Bring Down Webiste"
    REVIEWS = "REVIEWS", "Block Reviews"
    PURCHASE = "PURCHASE", "Block Purchases"
    CONTACT = "CONTACT", "Block Contact Requests"
    ACCOUNT = "ACCOUNT", "Block Account Creation"

class ControlSetting(models.TextChoices):
    EVERYONE = "EVERYONE", "Block for Everyone"
    UNVERIFIED = "UNVERIFIED", "Block for Everyone Except Verified Users"
    NOT_ADMINS = "NOT_ADMINS", "Block for Everyone Except Admins"
    NOBODY = "NOBODY", "Do Not Block for Anyone"

class QuickControl(models.Model):
    control_type = models.CharField(max_length=50, choices=ControlType.choices)
    control_setting = models.CharField(max_length=50, choices=ControlSetting.choices)
    def __str__(self):
            return self.control_type

class DetailedControl(models.Model):
    internal_name = models.CharField(max_length=50)
    public_message = models.CharField(max_length=200, blank=True, null=True)
    control_type = models.CharField(max_length=50, choices=ControlType.choices)
    control_setting = models.CharField(max_length=50, choices=ControlSetting.choices)
    start_date = models.DateTimeField(blank=True, null=True)
    end_date = models.DateTimeField(blank=True, null=True)
    is_active = models.BooleanField(default=False)
    def __str__(self):
        return self.internal_name