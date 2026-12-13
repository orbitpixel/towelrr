from django.contrib import admin
from django.urls import path
from rest_framework.decorators import api_view, permission_classes, authentication_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response

@api_view(["GET"])
@authentication_classes([])
@permission_classes([AllowAny])
def health(request):
    return Response({"status": "ok", "service": "towelrr-api"})

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/v1/health/", health),
]
