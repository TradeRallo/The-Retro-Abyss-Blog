from django.shortcuts import render, redirect
from .models import Art, Track


def gallery(request):
    return redirect('arts_show')


def arts_show(request):
    arts = Art.objects.filter(
        is_published=True
    ).order_by('-created_at')

    return render(
        request,
        'media/arts.html',
        {'arts': arts}
    )



def music_show(request):
    tracks = Track.objects.filter(
        is_published=True
    ).order_by('-created_at')

    return render(
        request,
        'media/music.html',
        {'tracks': tracks}
    )