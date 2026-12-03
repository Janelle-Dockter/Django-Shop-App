from django.db import models

class Product(models.Model):
    title = models.CharField(max_length=200)
    description = models.TextField(blank=True)
    image = models.ImageField(upload_to='products/')

    def __str__(self):
        return self.title

class ProductType(models.Model):
    name = models.CharField(max_length=200)
    parent = models.ForeignKey('products.ProductType', on_delete=models.SET_NULL, null=True, blank=True)
    is_header_category = models.BooleanField(default=False)
    is_active = models.BooleanField(default=True)

    def __str__(self):
        return self.name

class Sale(models.Model):
    class SaleType(models.TextChoices):
        PERCENT = "Percent Discount", "percent discount"
        DOLLAR = "Dollar Discount", "dollar discount"
    
    tagline = models.CharField(max_length=20)
    sale_type = models.CharField(
        max_length=20,
        choices=SaleType.choices,
        default=SaleType.PERCENT,
    )
    amount = models.DecimalField(max_digits=8, decimal_places=2,default=5)
    is_active = models.BooleanField(default=True)

    def __str__(self):
        return self.title

class SeasonalPromo(models.Model):
    name = models.CharField(max_length=200)
    is_active = models.BooleanField(default=True)

    def __str__(self):
        return self.title