from django.urls import path, include

urlpatterns = [path("api/", include("assistant_api.urls"))]
