from rest_framework import serializers
from .models import Book

class BookSerializer(serializers.ModelSerializer):
    class Meta:
        model = Book
        fields = '__all__'

    def to_representation(self, instance):
        data = super().to_representation(instance)

        if instance.image:
            url = instance.image.url
            if not url.startswith(('http://', 'https://')):
                request = self.context.get('request')
                if request:
                    url = request.build_absolute_uri(url)
            data['image'] = url

        return data
