from rest_framework import viewsets
from rest_framework.decorators import api_view, action
from rest_framework import status
from rest_framework.response import Response
from .models import HomepageBanner
from .serializers import HomepageBannerSerializer

class HomepageBannerView(viewsets.ReadOnlyModelViewSet):
    queryset = HomepageBanner.objects.all()
    serializer_class = HomepageBannerSerializer

    @action(
        detail=False,
        methods=['get'],
        url_path='current'
    )
    def current(self, request):
        banner = HomepageBanner.objects.filter(is_homepage=True).first()

        if not banner:
            return Response(
                {"message": "No current banner found"},
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = HomepageBannerSerializer(banner, context={'request': request})
        return Response(serializer.data)