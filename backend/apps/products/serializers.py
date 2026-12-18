from decimal import Decimal
from rest_framework import serializers
from .models import ProductClass, ProductType, Listing, ProductImage, Sale, CustomizationOption, CustomizationInstance, FreeTextInstance, ImageUploadInstance, Product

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
    sale_price = serializers.SerializerMethodField()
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
            "sale_price",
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

    def get_sale_price(self, listing):
        price_with_customizations = self.get_price(listing)
        product_base_price = listing.product.price
        customization_price = price_with_customizations - product_base_price
        sale = listing.product.sales.filter(is_active=True).order_by("pk").first()

        if sale is None:
            return None
        if sale.sale_type == Sale.SaleType.FLAT:
            return sale.amount + customization_price
        if sale.sale_type == Sale.SaleType.DOLLAR:
            return max(Decimal("0.00"), price_with_customizations - sale.amount)
        if sale.sale_type == Sale.SaleType.PERCENT:
            return max(Decimal("0.00"), price_with_customizations * (Decimal("1.00") - sale.amount / Decimal("100")))
        return None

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

class CustomizationOptionSerializer(serializers.ModelSerializer):
    class Meta:
        model = CustomizationOption
        fields = ["id", "name", "price_increase", "image"]

class CustomizationInstanceSerializer(serializers.ModelSerializer):
    options = CustomizationOptionSerializer(many=True, read_only=True)

    class Meta:
        model = CustomizationInstance
        fields = ["id", "display_name", "default_text", "required_option_id", "image", "options"]

class FreeTextInstanceSerializer(serializers.ModelSerializer):
    class Meta:
        model = FreeTextInstance
        fields = ["id", "display_name", "required_option_id", "max_entry_size", "image", "is_required"]

class ImageUploadInstanceSerializer(serializers.ModelSerializer):
    class Meta:
        model = ImageUploadInstance
        fields = ["id", "display_name", "required_option_id", "is_required"]

class SaleSerializer(serializers.ModelSerializer):
    class Meta:
        model = Sale
        fields = ["id", "sale_type", "amount", "is_active"]

class ProductDetailSerializer(serializers.ModelSerializer):
    categories = ProductClassSerializer(many=True, read_only=True)
    subcategories = ProductTypeSerializer(many=True, read_only=True)
    images = ProductImageSerializer(many=True, read_only=True)
    free_text_entries = FreeTextInstanceSerializer(many=True, read_only=True)
    image_entries = ImageUploadInstanceSerializer(many=True, read_only=True)
    customizations = CustomizationInstanceSerializer(many=True, read_only=True)
    sale = serializers.SerializerMethodField()

    class Meta:
        model = Product
        fields = [
            "id", "title", "description", "price", "sale",
            "categories", "subcategories", "free_text_entries",
            "image_entries", "customizations", "images",
        ]

    def get_sale(self, product):
        sale = product.sales.filter(is_active=True).order_by("pk").first()
        return SaleSerializer(sale).data if sale else None