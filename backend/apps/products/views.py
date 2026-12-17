from rest_framework.generics import ListAPIView, RetrieveAPIView
from django.db.models import Prefetch, Q
from .models import ProductClass, ProductType, Listing, Product, ProductImage
from .serializers import ProductClassSerializer, ProductTypeSerializer, ListingSerializer, ProductDetailSerializer

class ProductClassView(ListAPIView):
    queryset = ProductClass.objects.filter(is_active=True)
    serializer_class = ProductClassSerializer

class ProductTypeView(ListAPIView):
    queryset = ProductType.objects.filter(is_active=True)
    serializer_class = ProductTypeSerializer

# Includes all Listings, as well as a generated listing for any product with photos added but no Listing added yet
class ListingView(ListAPIView):
    serializer_class = ListingSerializer

    def get_queryset(self):
        listings = list(Listing.objects.filter(is_active=True, cover_photo__isnull=False)
            .select_related("product", "cover_photo", "hover_photo")
            .prefetch_related("customizations", "product__categories", "product__subcategories")
        )
        products_without_listings = (Product.objects.filter(listings__isnull=True, images__isnull=False, is_active=True).distinct()
            .prefetch_related("categories", "subcategories", Prefetch("images", queryset=ProductImage.objects.only("id", "product_id", "image")))
        )
        return self.build_listings(listings, products_without_listings)

    def build_listings(self, listings, products):
        generated_listings = []
        for product in products:
            photos = list(product.images.all())
            primary_photos = [photo for photo in photos if photo.is_primary]
            other_photos = [photo for photo in photos if not photo.is_primary]
            ordered_photos = primary_photos + other_photos

            generated_listings.append(Listing(
                title = product.title,
                product = product,
                is_active = product.is_active,
                cover_photo = ordered_photos[0] if ordered_photos else None,
                hover_photo = ordered_photos[1] if len(ordered_photos) > 1 else None,
                created_at = product.created_at,
                updated_at = product.updated_at
            ))
        return listings + generated_listings

class SaleListingView(ListingView):
    def get_queryset(self):
        listings = list(Listing.objects.filter(is_active=True, cover_photo__isnull=False, product__sales__is_active=True)
            .select_related("product", "cover_photo", "hover_photo")
            .prefetch_related("customizations", "product__categories", "product__subcategories")
        )
        products_without_listings = (Product.objects.filter(listings__isnull=True, images__isnull=False, is_active=True, sales__is_active=True).distinct()
            .prefetch_related("categories", "subcategories", Prefetch("images", queryset=ProductImage.objects.only("id", "product_id", "image")))
        )
        return self.build_listings(listings, products_without_listings)

class SeasonalListingView(ListingView):
    def get_queryset(self):
        listings = list(Listing.objects.filter(is_active=True, cover_photo__isnull=False)
            .filter(Q(seasonal_promos__is_active=True) | Q(product__seasonal_promos__is_active=True))
            .select_related("product", "cover_photo", "hover_photo")
            .prefetch_related("customizations", "product__categories", "product__subcategories")
        )
        products_without_listings = (Product.objects.filter(listings__isnull=True, images__isnull=False, is_active=True, seasonal_promos__is_active=True).distinct()
            .prefetch_related("categories", "subcategories", Prefetch("images", queryset=ProductImage.objects.only("id", "product_id", "image")))
        )
        return self.build_listings(listings, products_without_listings)

class ProductView(RetrieveAPIView):
    serializer_class = ProductDetailSerializer
    queryset = Product.objects.prefetch_related("categories", "subcategories", "images", "free_text_entries", "image_entries", "customizations__options", "sales")