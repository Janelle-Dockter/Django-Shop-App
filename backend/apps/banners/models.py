from django.db import models

class HomepageBanner(models.Model):
    image = models.ImageField(upload_to='banners/')
    title = models.CharField(max_length=200)
    description = models.TextField(blank=True)
    is_homepage = models.BooleanField(default=False)

    def __str__(self):
        return self.title