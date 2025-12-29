from rest_framework import serializers
from .models import Todo, Profile
from django.contrib.auth.models import User

# Todo serializer
class TodoSerializer(serializers.ModelSerializer):
    class Meta:
        model = Todo
        fields = ['id', 'title', 'description', 'type', 'completed', 'created_at', 'owner']
        read_only_fields = ['created_at', 'owner']

# Profile serializer
class ProfileSerializer(serializers.ModelSerializer):
    user = serializers.StringRelatedField(read_only=True)  # shows username instead of ID

    class Meta:
        model = Profile
        fields = ['user', 'avatar', 'bio']

# Optional: User serializer for registration / info
class UserSerializer(serializers.ModelSerializer):
    profile = ProfileSerializer(read_only=True)

    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'profile']
