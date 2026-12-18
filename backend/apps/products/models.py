from django.db import models

class ProductImage(models.Model):
    title = models.CharField(max_length=50)
    product = models.ForeignKey('Product', on_delete = models.CASCADE, related_name = 'images')
    image = models.ImageField(upload_to="products/images/")
    is_primary = models.BooleanField(default=False)
    def __str__(self):
        return self.title

class CustomizationInstance(models.Model):
    display_name = models.CharField(max_length=100)
    product_link = models.ForeignKey('products.Product', on_delete = models.CASCADE, related_name = 'customizations')
    default_text = models.CharField(max_length=100, null = True, blank = True)
    required_option_id = models.ForeignKey('products.CustomizationOption', on_delete = models.SET_NULL, null = True, blank = True, related_name = 'dependencies')
    image = models.ImageField(upload_to="products/custom-images", null = True, blank = True)
    def __str__(self):
        return self.display_name

class CustomizationOption(models.Model):
    name = models.CharField(max_length=100)
    price_increase = models.DecimalField(max_digits=8, decimal_places=2,default=0)
    image = models.ImageField(upload_to="products/custom-images/specific", null = True, blank = True)
    custom_instance = models.ForeignKey('products.CustomizationInstance', on_delete = models.CASCADE, related_name = 'options')
    def __str__(self):
        return self.name

class FreeTextInstance(models.Model):
    display_name = models.CharField(max_length=100)
    product_link = models.ForeignKey('products.Product', on_delete = models.CASCADE, related_name = 'free_text_entries')
    required_option_id = models.ForeignKey('products.CustomizationOption', on_delete = models.SET_NULL, null = True, blank = True, related_name = 'dependencies_free_text')
    max_entry_size = models.DecimalField(max_digits=4, decimal_places=0,default=0)
    image = models.ImageField(upload_to="products/custom-images/free-text", null = True, blank = True)
    is_required = models.BooleanField(default=False)
    def __str__(self):
        return self.display_name

class ImageUploadInstance(models.Model):
    display_name = models.CharField(max_length=100)
    product_link = models.ForeignKey('products.Product', on_delete = models.CASCADE, related_name = 'image_entries')
    required_option_id = models.ForeignKey('products.CustomizationOption', on_delete = models.SET_NULL, null = True, blank = True, related_name = 'dependencies_images')
    is_required = models.BooleanField(default=False)
    def __str__(self):
        return self.display_name

class Product(models.Model):
    internal_name = models.CharField(max_length=50)
    title = models.CharField(max_length=250)
    description = models.TextField(blank=True)
    price = models.DecimalField(max_digits=8, decimal_places=2,default=0)
    is_active = models.BooleanField(default=True)
    categories = models.ManyToManyField('products.ProductClass', related_name = 'products', blank = True)
    subcategories = models.ManyToManyField('products.ProductType', related_name = 'products', blank = True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    def __str__(self):
        return self.internal_name

class Listing(models.Model):
    title = models.CharField(max_length=250)
    product = models.ForeignKey('products.Product', on_delete = models.CASCADE, related_name = 'listings')
    is_active = models.BooleanField(default=True)
    categories = models.ManyToManyField('products.ProductClass', related_name = 'listings', blank = True)
    subcategories = models.ManyToManyField('products.ProductType', related_name = 'listings', blank = True)
    customizations = models.ManyToManyField('products.CustomizationOption', related_name = 'listings', blank = True)
    cover_photo = models.ForeignKey('products.ProductImage', on_delete = models.SET_NULL, null = True, blank = True, related_name = 'listing_covers')
    hover_photo = models.ForeignKey('products.ProductImage', on_delete = models.SET_NULL, null = True, blank = True, related_name = 'listing_hovers')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    def __str__(self):
            return self.title

class ProductClass(models.Model):
    name = models.CharField(max_length=30)
    is_header_category = models.BooleanField(default=True)
    is_active = models.BooleanField(default=True)
    class Meta:
        verbose_name = "product main category"
        verbose_name_plural = "product main categories"
    def __str__(self):
        return self.name

class ProductType(models.Model):
    name = models.CharField(max_length=30)
    parent = models.ForeignKey('products.ProductClass', on_delete = models.SET_NULL, null = True, blank = True, related_name = 'subcategories')
    is_header_category = models.BooleanField(default=False)
    is_active = models.BooleanField(default=True)
    class Meta:
        verbose_name = "product subcategory"
        verbose_name_plural = "product subcategories"
    def __str__(self):
        return self.name

class Sale(models.Model):
    class SaleType(models.TextChoices):
        PERCENT = "PERCENT", "Percent Discount"
        DOLLAR = "DOLLAR", "Dollar Discount"
        FLAT = "FLAT", "Flat Rate"
    
    internal_name = models.CharField(max_length=50)
    sale_type = models.CharField(
        max_length = 10,
        choices = SaleType.choices
    )
    amount = models.DecimalField(max_digits=8, decimal_places=2,default=0)
    is_active = models.BooleanField(default=False)
    products = models.ManyToManyField('products.Product', related_name = 'sales', blank = True)


class SeasonalPromo(models.Model):
    name = models.CharField(max_length=200)
    products = models.ManyToManyField('products.Product', related_name = 'seasonal_promos', blank = True)
    listings = models.ManyToManyField('products.Listing', related_name = 'seasonal_promos', blank = True)
    is_active = models.BooleanField(default=False)
    def __str__(self):
        return self.name