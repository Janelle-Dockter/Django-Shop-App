from django.shortcuts import render
from rest_framework.generics import ListAPIView
from .models import InfoSubPage
from .serializers import InfoSubPageSerializer

class InfoSubPageView(ListAPIView):
    queryset = InfoSubPage.objects.filter(is_active=True)
    serializer_class = InfoSubPageSerializer
