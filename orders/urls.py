from django.urls import path
from .views import (
    place_order,
    my_orders,
    order_detail,
    update_order_status,
    delete_order
)

urlpatterns = [
    path('place/', place_order),
    path('', my_orders),
    path('<int:pk>/', order_detail),
    path('update/<int:pk>/', update_order_status),
    path('delete/<int:pk>/', delete_order),
]
