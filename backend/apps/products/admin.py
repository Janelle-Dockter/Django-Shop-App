from django.contrib import admin, messages
from django.db.models import Count, Prefetch
from .models import ProductImage, CustomizationImage, Product, ProductClass, ProductType, Sale, SeasonalPromo, CustomizationInstance, CustomizationOption, Listing
from .forms import ProductClassForm, ProductTypeForm, ProductForm, CustomizationInstanceForm, ListingForm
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

class CustomizationImageInline(nested_admin.NestedTabularInline):
    model = CustomizationImage
    extra = 1

class CustomizationOptionInline(nested_admin.NestedTabularInline):
    model = CustomizationOption
    extra = 1

class CustomizationInstanceInline(nested_admin.NestedTabularInline):
    model = CustomizationInstance
    form = CustomizationInstanceForm
    extra = 1
    inlines = [CustomizationOptionInline]


@admin.register(Product)
class ProductAdmin(nested_admin.NestedModelAdmin):
    form = ProductForm
    list_display = ("internal_name", "title", "price", "category_count", "subcategory_count", "is_active")
    fieldsets = (
        ('Product Info', {'fields': ('internal_name', 'title', 'description', 'price', 'is_active')}),
        ('Categories', {'fields': ('categories', 'subcategories')}),
    )
    inlines = [CustomizationInstanceInline, ProductImageInline, CustomizationImageInline]

    def get_queryset(self, request):
        return super().get_queryset(request).annotate(
            _category_count=Count("categories", distinct=True),
            _subcategory_count=Count("subcategories", distinct=True)
        )
    @admin.display(description="Categories")
    def category_count(self, obj):
        return obj._category_count
    @admin.display(description="Subcategories")
    def subcategory_count(self, obj):
        return obj._subcategory_count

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
    list_display = ('title', 'product', 'first_customization', 'is_active')
    
    def get_queryset(self, request):
        return (
            super().get_queryset(request)
            .prefetch_related(Prefetch(
                "customizations",
                queryset=CustomizationOption.objects.order_by("name"),
                to_attr="ordered_customizations",
            ))
        )
    @admin.display(description="First Customization")
    def first_customization(self, obj):
        options = obj.ordered_customizations
        return options[0] if options else "—"

@admin.register(ProductClass)
class ProductClassAdmin(admin.ModelAdmin):
    form = ProductClassForm
    list_display = ('name', 'is_header_category', 'is_active')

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

@admin.register(ProductType)
class ProductTypeAdmin(admin.ModelAdmin):
    form = ProductTypeForm
    list_display = ('name', 'parent', 'is_header_category', 'is_active')

    def save_model(self, request, obj, form, change):
        was_header_cleared = getattr(form, "was_header_cleared", False)
        super().save_model(request, obj, form, change)
        if was_header_cleared:
            self.message_user(request, f"Inactive {obj.name} subcategory was also removed from headers", level = messages.INFO)

@admin.register(Sale)
class SaleAdmin(admin.ModelAdmin):
    list_display = ('tagline', 'amount', 'sale_type', 'is_active')

@admin.register(SeasonalPromo)
class SeasonalPromoAdmin(admin.ModelAdmin):
    list_display = ('name', 'is_active')
