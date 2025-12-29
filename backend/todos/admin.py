from django.contrib import admin
from .models import Todo,Profile  # import your models

admin.site.register(Todo)
admin.site.register(Profile)