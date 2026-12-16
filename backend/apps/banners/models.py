from django.db import models

class HomepageBanner(models.Model):
    image = models.ImageField(upload_to='banners/')
    title = models.CharField(max_length=200)
    description = models.TextField(blank=True)
    is_homepage = models.BooleanField(default=False)
    def __str__(self):
        return self.title

class HomepageBlockColor(models.Model):
    color = models.CharField(max_length=7, default="#0000")
    title = models.CharField(max_length=200)
    description = models.TextField(blank=True)
    is_homepage = models.BooleanField(default=False)
    def __str__(self):
        return self.title

class HomepageButtonPicture(models.Model):
    image = models.ImageField(upload_to='button_pictures/')
    title = models.CharField(max_length=200)
    is_active = models.BooleanField(default=True)
    navigation_path = models.CharField(max_length=200, blank=True)
    category_link = models.ForeignKey('products.ProductClass', on_delete = models.SET_NULL, null = True, blank = True)
    def __str__(self):
        return self.title

class SalesPageBanner(models.Model):
    image = models.ImageField(upload_to='banners/')
    title = models.CharField(max_length=200)
    description = models.TextField(blank=True)
    is_banner = models.BooleanField(default=False)
    def __str__(self):
        return self.title

class SeasonalPageBanner(models.Model):
    image = models.ImageField(upload_to='banners/')
    title = models.CharField(max_length=200)
    description = models.TextField(blank=True)
    is_banner = models.BooleanField(default=False)
    def __str__(self):
        return self.title