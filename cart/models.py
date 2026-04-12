from django.db import models
from django.contrib.auth.models import User
from books.models import Book
# Create your models here


class Cart(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    book = models.ForeignKey(Book, on_delete=models.CASCADE)
    quantity = models.PositiveIntegerField(default=1)
    added_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        
        return f"{self.user.username} - {self.book.title}"

    def total_price(self):
        return self.quantity * self.book.price