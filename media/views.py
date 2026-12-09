
import os
import mimetypes

from django.shortcuts import render, redirect, get_object_or_404
from django.http import HttpResponse, StreamingHttpResponse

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


def track_audio(request, track_id):

    track = get_object_or_404(
        Track,
        id=track_id,
        is_published=True
    )

    audio_file = track.audio_file
    file_size = audio_file.size

    range_header = request.headers.get('Range')

    start = 0
    end = file_size - 1
    status_code = 200

    if range_header:

        if not range_header.startswith('bytes=') or ',' in range_header:
            response = HttpResponse(status=416)
            response['Content-Range'] = f'bytes */{file_size}'
            return response

        try:
            byte_range = range_header.replace('bytes=', '', 1)
            start_str, end_str = byte_range.split('-', 1)

            if start_str:
                start = int(start_str)
                end = int(end_str) if end_str else file_size - 1
            else:
                suffix_length = int(end_str)

                if suffix_length <= 0:
                    raise ValueError

                start = max(file_size - suffix_length, 0)
                end = file_size - 1

            if start >= file_size or start < 0 or end < start:
                response = HttpResponse(status=416)
                response['Content-Range'] = f'bytes */{file_size}'
                return response

            end = min(end, file_size - 1)
            status_code = 206

        except (ValueError, TypeError):
            response = HttpResponse(status=416)
            response['Content-Range'] = f'bytes */{file_size}'
            return response

    content_length = end - start + 1

    file_handle = audio_file.open('rb')
    file_handle.seek(start)

    def file_iterator():
        remaining = content_length

        try:
            while remaining > 0:
                chunk = file_handle.read(min(8192, remaining))

                if not chunk:
                    break

                remaining -= len(chunk)
                yield chunk

        finally:
            file_handle.close()

    content_type = mimetypes.guess_type(audio_file.name)[0]
    content_type = content_type or 'application/octet-stream'

    response = StreamingHttpResponse(
        file_iterator(),
        status=status_code,
        content_type=content_type
    )

    response['Accept-Ranges'] = 'bytes'
    response['Content-Length'] = str(content_length)

    if status_code == 206:
        response['Content-Range'] = (
            f'bytes {start}-{end}/{file_size}'
        )

    response['Content-Disposition'] = (
        f'inline; filename="{os.path.basename(audio_file.name)}"'
    )

    return response
