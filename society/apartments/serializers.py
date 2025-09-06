from rest_framework import serializers
from .models import Building, Apartment
from accounts.serializers import UserSerializer


class BuildingSerializer(serializers.ModelSerializer):
    class Meta:
        model = Building
        fields = '__all__'


class ApartmentSerializer(serializers.ModelSerializer):
    building = BuildingSerializer(read_only=True)
    owner = UserSerializer(read_only=True)
    tenant = UserSerializer(read_only=True)
    current_resident = UserSerializer(read_only=True)

    class Meta:
        model = Apartment
        fields = '__all__'


class ApartmentCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Apartment
        fields = ['building', 'apartment_number', 'floor', 'apartment_type', 'area_sqft', 'monthly_rent']
