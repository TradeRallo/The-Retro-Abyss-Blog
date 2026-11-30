
from django.contrib import admin
from .models import Art, Track


@admin.register(Art)
class ArtAdmin(admin.ModelAdmin):
    list_display = (
        'title',
        'published_at',
        'created_at',
        'is_published',
    )

    list_filter = (
        'is_published',
        'published_at',
    )

    search_fields = (
        'title',
        'description',
    )

    list_editable = ('is_published',)


@admin.register(Track)
class TrackAdmin(admin.ModelAdmin):
    list_display = (
        'title',
        'published_at',
        'created_at',
        'is_published',
    )

    list_filter = (
        'is_published',
        'published_at',
    )

    search_fields = (
        'title',
        'description',
    )

    list_editable = ('is_published',)
