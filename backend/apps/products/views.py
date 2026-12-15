from rest_framework.generics import ListAPIView
from django.db.models import Prefetch
from .models import ProductClass, ProductType, Listing, Product, ProductImage
from .serializers import ProductClassSerializer, ProductTypeSerializer, ListingSerializer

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
        listings = list(Listing.objects.filter(is_active=True)
            .select_related("product", "cover_photo", "hover_photo")
            .prefetch_related("customizations", "product__categories", "product__subcategories")
        )

        products_without_listings = (Product.objects.filter(listings__isnull=True, images__isnull=False, is_active=True).distinct()
            .prefetch_related("categories", "subcategories", Prefetch("images", queryset=ProductImage.objects.only("id", "product_id", "image")))
        )

        generated_listings = []

        for product in products_without_listings:
            photos = list(product.images.all())
            generated_listings.append(Listing(
                title = product.title,
                product = product,
                is_active = product.is_active,
                cover_photo = photos[0],
                hover_photo = photos[1] if len(photos) > 1 else None,
                created_at = product.created_at,
                updated_at = product.updated_at
            ))

        return listings + generated_listings