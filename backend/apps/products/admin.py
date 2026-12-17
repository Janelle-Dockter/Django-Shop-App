from django.contrib import admin, messages
from django.db.models import Count, Prefetch
from django.http import JsonResponse
from django.urls import path
from .models import ProductImage, Product, ProductClass, ProductType, Sale, SeasonalPromo, CustomizationInstance, CustomizationOption, Listing, FreeTextInstance, ImageUploadInstance
from .forms import ProductClassForm, ProductTypeForm, ProductForm, CustomizationInstanceForm, ListingForm, FreeTextInstanceForm, ProductFilteringInlineFormSet, ImageUploadInstanceForm
import nested_admin

def deactivate_listings(inactive_product):
    return Listing.objects.filter(product = inactive_product, is_active = True).update(is_active = False)

def deactivate_child_product_types(product_class):
    return ProductType.objects.filter(parent = product_class, is_active = True).update(is_active = False, is_header_category = False)

def remove_header_child_product_types(product_class):
    return ProductType.objects.filter(parent = product_class, is_header_category = True).update(is_header_category = False)

class ProductImageInline(nested_admin.NestedTabularInline):
    model = ProductImage
    extra = 1

class CustomizationOptionInline(nested_admin.NestedTabularInline):
    model = CustomizationOption
    extra = 1

class CustomizationInstanceInline(nested_admin.NestedTabularInline):
    model = CustomizationInstance
    form = CustomizationInstanceForm
    formset = ProductFilteringInlineFormSet
    extra = 1
    inlines = [CustomizationOptionInline]

class FreeTextInstanceInline(nested_admin.NestedTabularInline):
    model = FreeTextInstance
    form = FreeTextInstanceForm
    formset = ProductFilteringInlineFormSet
    extra = 1

class ImageUploadInstanceInline(nested_admin.NestedTabularInline):
    model = ImageUploadInstance
    form = ImageUploadInstanceForm
    formset = ProductFilteringInlineFormSet
    extra = 1

@admin.register(Product)
class ProductAdmin(nested_admin.NestedModelAdmin):
    form = ProductForm
    list_display = ("internal_name", "title", "price", "category_count", "subcategory_count", "listing_count", "is_active", "updated_at")
    fieldsets = (
        ('Product Info', {'fields': ('internal_name', 'title', 'description', 'price', 'is_active')}),
        ('Categories', {'fields': ('categories', 'subcategories')}),
    )
    inlines = [FreeTextInstanceInline, ImageUploadInstanceInline, CustomizationInstanceInline, ProductImageInline]

    def get_queryset(self, request):
        return super().get_queryset(request).annotate(
            _category_count=Count("categories", distinct=True),
            _subcategory_count=Count("subcategories", distinct=True),
            _listing_count=Count("listings", distinct=True),
        )
    @admin.display(description="Categories")
    def category_count(self, obj):
        return obj._category_count
    @admin.display(description="Subcategories")
    def subcategory_count(self, obj):
        return obj._subcategory_count
    @admin.display(description="Listings", ordering="_listing_count")
    def listing_count(self, obj):
        return obj._listing_count

    def save_model(self, request, obj, form, change):
        was_category_added = getattr(form, "was_category_added", False)
        was_active = form.initial.get("is_active", False)
        super().save_model(request, obj, form, change)
        if was_category_added:
            self.message_user(request, f"Category was added to saved product to match subcategories.", level = messages.INFO)
        if was_active and not obj.is_active:
            count = deactivate_listings(obj)
            if count:
                self.message_user(request, f"Deactivated {count} listings with {obj.title} as the linked product.", level = messages.INFO)

@admin.register(Listing)
class ListingAdmin(admin.ModelAdmin):
    form = ListingForm
    list_display = ('title', 'product', 'first_customization', "category_override", 'is_active', "updated_at")
    readonly_fields = ("created_at", "updated_at", "product_title")
    fields = (
        "title",
        "product",
        "product_title",
        "is_active",
        "categories",
        "subcategories",
        "customizations",
        "cover_photo",
        "hover_photo",
        "created_at",
        "updated_at"
    )

    # Makes customization options & image options more responsive to changing product selections
    class Media:
        js_prefix = "admin/js/listing_"
        js = ("admin/js/listing_customizations.js", "admin/js/listing_images.js", "admin/js/listing_categories.js", "admin/js/listing_subcategories.js", "admin/js/listing_product_title.js")
    def get_urls(self):
        return [
            path(
                "customization-options/",
                self.admin_site.admin_view(self.customization_options),
                name="listing_customization_options",
            ), 
            path(
                "image-options/",
                self.admin_site.admin_view(self.image_options),
                name="listing_image_options",
            ), 
            path(
                "categories/",
                self.admin_site.admin_view(self.category_options),
                name="listing_categories",
            ), 
            path(
                "subcategories/",
                self.admin_site.admin_view(self.subcategory_options),
                name="listing_subcategories",
            ), 
            path(
                "product-title/",
                self.admin_site.admin_view(self.product_title_options),
                name="listing_product_title",
            ),
            *super().get_urls(),
        ]

    # Gets all possible customization options based on the entered product
    def customization_options(self, request):
        product_id = request.GET.get("product_id")
        options = CustomizationOption.objects.filter(
            custom_instance__product_link_id=product_id
        ).order_by("name")
        return JsonResponse([
            {"id": option.pk, "text": str(option)}
            for option in options
        ], safe=False)

    # Gets all possible image options based on the entered product
    def image_options(self, request):
        product_id = request.GET.get("product_id")
        images = ProductImage.objects.filter(
            product_id=product_id
        ).order_by("title")
        return JsonResponse([
            {"id": image.pk, "text": str(image), "url": image.image.url if image.image else ""}
            for image in images
        ], safe=False)

    def category_options(self, request):
        product_id = request.GET.get("product_id")

        if not product_id:
            return JsonResponse([], safe=False)

        product = Product.objects.filter(pk=product_id).first()
        if product is None:
            return JsonResponse([], safe=False)

        categories = product.categories.all().order_by("name")

        return JsonResponse([
            {"id": category.pk, "text": str(category)}
            for category in categories
        ], safe=False)

    def subcategory_options(self, request):
        product_id = request.GET.get("product_id")

        if not product_id:
            return JsonResponse([], safe=False)

        product = Product.objects.filter(pk=product_id).first()
        if product is None:
            return JsonResponse([], safe=False)

        subcategories = product.subcategories.all().order_by("name")

        return JsonResponse([
            {"id": subcategory.pk, "text": str(subcategory)}
            for subcategory in subcategories
        ], safe=False)

    def product_title_options(self, request):
        product = Product.objects.filter(pk=request.GET.get("product_id")).only("title").first()
        return JsonResponse({"title": product.title if product else ""})

    # Displays only the first customization alphabetically for the Listing
    def get_queryset(self, request):
        return (
            super().get_queryset(request)
            .prefetch_related(
                "categories",
                "subcategories",
                Prefetch(
                    "customizations",
                    queryset=CustomizationOption.objects.order_by("name"),
                    to_attr="ordered_customizations",
                )
            )
        )
    @admin.display(description="First Customization")
    def first_customization(self, obj):
        options = obj.ordered_customizations
        return options[0] if options else "—"

    @admin.display(description="Category Override", boolean=True)
    def category_override(self, obj):
        return bool(obj.categories.all()) or bool(obj.subcategories.all())
    
    @admin.display(description="Product Title")
    def product_title(self, obj):
        if not obj or not obj.product_id:
            return "—"
        return obj.product.title

    def save_model(self, request, obj, form, change):
            was_category_added = getattr(form, "was_category_added", False)
            super().save_model(request, obj, form, change)
            if was_category_added:
                self.message_user(request, f"Category was added to saved listing to match subcategories.", level = messages.INFO)

@admin.register(ProductClass)
class ProductClassAdmin(admin.ModelAdmin):
    form = ProductClassForm
    list_display = ('name', 'subcategory_count', 'is_header_category', 'is_active')
    
    def get_queryset(self, request):
        return super().get_queryset(request).annotate(_subcategory_count=Count("subcategories", distinct=True))

    def save_model(self, request, obj, form, change):
        was_active = form.initial.get("is_active", False)
        was_header = form.initial.get("is_header_category", False)
        was_header_cleared = getattr(form, "was_header_cleared", False)
        super().save_model(request, obj, form, change)
        if was_header_cleared:
            self.message_user(request, f"Inactive {obj.name} category was also removed from headers", level = messages.INFO)
        if was_active and not obj.is_active:
            count = deactivate_child_product_types(obj)
            if count:
                self.message_user(request, f"Deactivated {count} active product type(s) with {obj.name} as parent.", level = messages.INFO)
        else:
            if was_header and not obj.is_header_category:
                count = remove_header_child_product_types(obj)
                if count:
                    self.message_user(request, f"Removed headers of {count} active product type(s) with {obj.name} as parent.", level = messages.INFO)

    @admin.display(description="Subcategories", ordering="_subcategory_count")
    def subcategory_count(self, obj):
        return obj._subcategory_count

@admin.register(ProductType)
class ProductTypeAdmin(admin.ModelAdmin):
    form = ProductTypeForm
    list_display = ('name', 'parent', 'is_header_category', 'is_active')

    def save_model(self, request, obj, form, change):
        was_header_cleared = getattr(form, "was_header_cleared", False)
        super().save_model(request, obj, form, change)
        if was_header_cleared:
            self.message_user(request, f"Inactive or orphaned {obj.name} subcategory was also removed from headers", level = messages.INFO)

@admin.register(Sale)
class SaleAdmin(admin.ModelAdmin):
    list_display = ('internal_name', 'amount', 'sale_type', 'product_count', 'is_active')

    def get_queryset(self, request):
        return super().get_queryset(request).annotate(
            _product_count=Count("products", distinct=True)
        )

    @admin.display(description="Product Count", ordering="_product_count")
    def product_count(self, obj):
        return obj._product_count

@admin.register(SeasonalPromo)
class SeasonalPromoAdmin(admin.ModelAdmin):
    list_display = ('name', 'product_count', 'listing_count', 'is_active')

    def get_queryset(self, request):
        return super().get_queryset(request).annotate(
            _product_count=Count("products", distinct=True),
            _listing_count=Count("listings", distinct=True)
        )

    @admin.display(description="Product Count", ordering="_product_count")
    def product_count(self, obj):
        return obj._product_count

    @admin.display(description="Listing Count", ordering="_listing_count")
    def listing_count(self, obj):
        return obj._listing_count
