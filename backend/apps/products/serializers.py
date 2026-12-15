from decimal import Decimal
from rest_framework import serializers
from .models import ProductClass, ProductType, Listing, ProductImage

class ProductClassSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProductClass
        fields = ['id', 'name', 'is_header_category', 'is_active']

class ProductTypeSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProductType
        fields = ['id', 'name', 'is_header_category', 'is_active', 'parent']

class ProductImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProductImage
        fields = ("id", "title", "image")

class ListingSerializer(serializers.ModelSerializer):
    customizations = serializers.SerializerMethodField()
    price = serializers.SerializerMethodField()
    cover_photo = ProductImageSerializer(read_only=True)
    hover_photo = ProductImageSerializer(read_only=True)
    categories = serializers.SerializerMethodField()
    subcategories = serializers.SerializerMethodField()

    class Meta:
        model = Listing
        fields = (
            "id",
            "title",
            "product",
            "is_active",
            "price",
            "customizations",
            "cover_photo",
            "hover_photo",
            "categories",
            "subcategories",
            "created_at"
        )

    def get_customizations(self, listing):
        if listing.pk is None:
            return []
        return list(listing.customizations.values_list("id", flat=True))

    def get_price(self, listing):
        total = listing.product.price
        if listing.pk is not None:
            total += sum(
                (option.price_increase for option in listing.customizations.all()),
                Decimal("0.00"),
            )
        return total

    def get_categories(self, listing):
        categories = (list(listing.categories.all()) if listing.pk is not None else [])
        if not categories:
            categories = list(listing.product.categories.all())
        return [category.pk for category in categories]

    def get_subcategories(self, listing):
        subcategories = (list(listing.subcategories.all()) if listing.pk is not None else [])
        if not subcategories:
            subcategories = list(listing.product.subcategories.all())
        return [subcategory.pk for subcategory in subcategories]