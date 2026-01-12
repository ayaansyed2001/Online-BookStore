from rest_framework import serializers
from .models import Cart

class CartSerializer(serializers.ModelSerializer):
    book_title = serializers.CharField(source='book.title', read_only=True)
    book_price = serializers.DecimalField(
        source='book.price', max_digits=8, decimal_places=2, read_only=True
    )
    total_price = serializers.SerializerMethodField()

    class Meta:
        model = Cart
        fields = [
            'id',
            'book',
            'book_title',
            'book_price',
            'quantity',
            'total_price'
        ]

    def get_total_price(self, obj):
        return obj.total_price()
