
from django.db import models


class Art(models.Model):
    id = models.BigAutoField(primary_key=True)

    title = models.CharField(max_length=200)
    description = models.TextField(blank=True)

    image = models.ImageField(
        upload_to='arts/',
        max_length=255
    )

    created_at = models.DateTimeField(auto_now_add=True)
    published_at = models.DateField(null=True, blank=True)

    is_published = models.BooleanField(default=True)

    class Meta:
        db_table = 'media_art'
        verbose_name = 'Artwork'
        verbose_name_plural = 'Artworks'
        ordering = ['-created_at']

    def __str__(self):
        return self.title


class Track(models.Model):
    id = models.BigAutoField(primary_key=True)

    title = models.CharField(max_length=200)
    description = models.TextField(blank=True)

    audio_file = models.FileField(
        upload_to='music/audio/',
        max_length=255
    )

    cover = models.ImageField(
        upload_to='music/covers/',
        max_length=255,
        blank=True,
        null=True
    )

    created_at = models.DateTimeField(auto_now_add=True)
    published_at = models.DateField(null=True, blank=True)

    is_published = models.BooleanField(default=True)

    class Meta:
        db_table = 'media_track'
        verbose_name = 'Track'
        verbose_name_plural = 'Tracks'
        ordering = ['-created_at']

    def __str__(self):
        return self.title
