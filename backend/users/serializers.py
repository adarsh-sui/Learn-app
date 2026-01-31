from rest_framework import serializers
from .models import User # Make sure this import is correct!

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User  # If this says 'None' or is missing, you get that error!
        fields = ['id', 'username', 'email', 'password']
        extra_kwargs = {'password': {'write_only': True}}

    def create(self, validated_data):
        # This is the line that saves the credentials securely
        return User.objects.create_user(**validated_data)