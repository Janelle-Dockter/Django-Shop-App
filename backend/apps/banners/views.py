from rest_framework import viewsets
from rest_framework.decorators import api_view
from rest_framework import status
from rest_framework.response import Response
from .models import HomepageBanner
from .serializers import HomepageBannerSerializer

class HomepageBannerView(viewsets.ModelViewSet):
    queryset = HomepageBanner.objects.all()
    serializer_class = HomepageBannerSerializer

@api_view(['GET'])
def current_homepage_banner(request):
    banner = HomepageBanner.objects.filter(is_current=True).first()

    if not banner:
        return Response(
            {"message": "No current banner found"},
            status=status.HTTP_404_NOT_FOUND
        )

    serializer = HomepageBannerSerializer(banner, context={'request': request})

    return Response(serializer.data)