from django.urls import path
from . import views

urlpatterns = [
    path('', views.gallery, name='gallery'),
    path('arts/', views.arts_show, name='arts_show'),
    path('music/', views.music_show, name='music_show'),
    path('audio/<int:track_id>/', views.track_audio, name='track_audio'),
]