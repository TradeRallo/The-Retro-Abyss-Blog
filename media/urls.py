from django.urls import path
from . import views

urlpatterns = [
    path('', views.gallery, name='gallery'),
    path('arts/', views.arts_show, name='arts_show'),
    path('music/', views.music_show, name='music_show'),
]