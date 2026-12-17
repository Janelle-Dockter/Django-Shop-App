from django.db import models

class AboutPage(models.Model):
    internal_name = models.CharField(max_length=50)
    contents = models.TextField(blank=True)
    is_nav_source = models.BooleanField(default=False)
    def __str__(self):
        return self.title

class FaqPage(models.Model):
    internal_name = models.CharField(max_length=50)
    contents = models.TextField(blank=True)
    is_nav_source = models.BooleanField(default=False)
    def __str__(self):
        return self.title

class AboutSubPages(models.Model):
    title = models.CharField(max_length=50)
    contents = models.TextField(blank=True)
    is_active = models.BooleanField(default=False)
    is_header_info = models.BooleanField(default=True)
    is_product_info = models.BooleanField(default=True)
