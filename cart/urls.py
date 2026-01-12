from django.urls import path
from .views import view_cart, add_to_cart, update_cart, delete_cart_item

urlpatterns = [
    path('', view_cart),
    path('add/', add_to_cart),
    path('update/<int:pk>/', update_cart),
    path('delete/<int:pk>/', delete_cart_item),
]
