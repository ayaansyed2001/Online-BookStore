from django.shortcuts import render
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework import status
from .models import Cart
from books.models import Book
from .serializers import CartSerializer


# Create your views here.
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def view_cart(request):
    cart_items = Cart.objects.filter(user=request.user)
    serializer = CartSerializer(cart_items, many=True)

    total = sum(item.total_price() for item in cart_items)

    return Response({
        "items": serializer.data,
        "cart_total": total
    })

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def add_to_cart(request):
    book_id = request.data.get('book_id')
    quantity = int(request.data.get('quantity', 1))

    try:
        book = Book.objects.get(id=book_id)
    except Book.DoesNotExist:
        return Response({"error": "Book not found"}, status=404)

    cart_item, created = Cart.objects.get_or_create(
        user=request.user,
        book=book
    )

    if not created:
        cart_item.quantity += quantity
    else:
        cart_item.quantity = quantity

    cart_item.save()

    serializer = CartSerializer(cart_item)
    return Response(serializer.data, status=status.HTTP_201_CREATED)

@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def update_cart(request, pk):
    try:
        cart_item = Cart.objects.get(pk=pk, user=request.user)
    except Cart.DoesNotExist:
        return Response({"error": "Item not found"}, status=404)

    quantity = request.data.get('quantity')
    if quantity and int(quantity) > 0:
        cart_item.quantity = quantity
        cart_item.save()
        return Response({"message": "Cart updated"})
    return Response({"error": "Invalid quantity"}, status=400)

@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def delete_cart_item(request, pk):
    try:
        cart_item = Cart.objects.get(pk=pk, user=request.user)
    except Cart.DoesNotExist:
        return Response({"error": "Item not found"}, status=404)

    cart_item.delete()
    return Response({"message": "Item removed from cart"})
