from rest_framework import viewsets
from rest_framework.decorators import api_view, action
from rest_framework import status
from rest_framework.response import Response
from rest_framework.generics import ListAPIView
from .models import HomepageBanner, HomepageBlockColor, HomepageButtonPicture, SalesPageBanner, SeasonalPageBanner
from .serializers import HomepageBannerSerializer, HomepageBlockColorSerializer, HomepageButtonPictureSerializer, SalesPageBannerSerializer, SeasonalPageBannerSerializer

class HomepageBannerView(viewsets.ReadOnlyModelViewSet):
    # Returns only the first homepage banner marked 'is_homepage'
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

    # Returns only the first homepage block color marked 'is_homepage'
    @action(
            detail=False,
            methods=['get'],
            url_path='color'
        )
    def color(self, request):
        block_color = HomepageBlockColor.objects.filter(is_homepage=True).first()

        if not block_color:
            return Response(
                {"message": "No current homepage color found"},
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = HomepageBlockColorSerializer(block_color, context={'request': request})
        return Response(serializer.data)

class HomepageButtonImageView(ListAPIView):
    queryset = HomepageButtonPicture.objects.filter(is_active=True)
    serializer_class = HomepageButtonPictureSerializer


class SalesPageBannerView(viewsets.ReadOnlyModelViewSet):
    def list(self, request, *args, **kwargs):
        banner = SalesPageBanner.objects.filter(is_banner=True).first()
        if not banner:
            return Response(
                {"message": "No current banner found"},
                status=status.HTTP_404_NOT_FOUND
            )
        serializer = SalesPageBannerSerializer(banner, context={"request": request})
        return Response(serializer.data)

class SeasonalPageBannerView(viewsets.ReadOnlyModelViewSet):
    def list(self, request, *args, **kwargs):
        banner = SeasonalPageBanner.objects.filter(is_banner=True).first()
        if not banner:
            return Response(
                {"message": "No current banner found"},
                status=status.HTTP_404_NOT_FOUND
            )
        serializer = SeasonalPageBannerSerializer(banner, context={"request": request})
        return Response(serializer.data)