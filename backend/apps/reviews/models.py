from django.db import models
from django.contrib.auth.models import User
from datetime import date

class Review(models.Model):
    author = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True)
    name = models.CharField(max_length=100, null=False, default='Etsy Buyer')
    title = models.CharField(max_length=100, null=False)
    content = models.TextField()
    product = models.ForeignKey('products.Product', on_delete=models.SET_NULL, null=True, blank=True)
    review_image = models.ImageField(upload_to='reviews/', null=True, blank=True)
    star_rating = models.IntegerField(default=5, null=False)
    review_date = models.DateField(default=date.today)
    is_approved = models.BooleanField(default=False)
    is_etsy_review = models.BooleanField(default=True)

    def __str__(self):
        return self.title