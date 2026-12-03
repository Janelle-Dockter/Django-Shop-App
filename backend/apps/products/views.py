from rest_framework.generics import ListAPIView
from .models import ProductClass, ProductType
from .serializers import ProductClassSerializer, ProductTypeSerializer

class ProductClassView(ListAPIView):
    queryset = ProductClass.objects.filter(is_active=True)
    serializer_class = ProductClassSerializer

class ProductTypeView(ListAPIView):
    queryset = ProductType.objects.filter(is_active=True)
    serializer_class = ProductTypeSerializer