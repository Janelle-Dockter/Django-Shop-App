from rest_framework import viewsets
from rest_framework.decorators import api_view, action
from rest_framework import status
from rest_framework.response import Response
from .models import HomepageBanner, HomepageBlockColor, HomepageButtonPicture
from .serializers import HomepageBannerSerializer, HomepageBlockColorSerializer, HomepageButtonPictureSerializer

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

    # Returns all images, plus their title to be sorted and displayed by UI 
    @action(
            detail=False,
            methods=['get'],
            url_path='button-images'
        )
    def images(self, request):
        button_images = HomepageButtonPicture.objects.all()

        if not button_images:
            return Response(
                {"message": "No button images found"},
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = HomepageButtonPictureSerializer(button_images, context={'request': request})
        return Response(serializer.data)