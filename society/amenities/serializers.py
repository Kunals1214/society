from rest_framework import serializers
from .models import Amenity, AmenityBooking


class AmenitySerializer(serializers.ModelSerializer):
    class Meta:
        model = Amenity
        fields = '__all__'


class AmenityBookingSerializer(serializers.ModelSerializer):
    amenity_name = serializers.CharField(source='amenity.name', read_only=True)
    apartment_number = serializers.CharField(source='apartment.apartment_number', read_only=True)
    booked_by_name = serializers.CharField(source='booked_by.get_full_name', read_only=True)

    class Meta:
        model = AmenityBooking
        fields = '__all__'
        read_only_fields = ['booked_by', 'total_amount']


class AmenityBookingCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = AmenityBooking
        fields = ['amenity', 'apartment', 'booking_date', 'start_time', 'end_time', 'purpose', 'special_requirements']

    def validate(self, data):
        # Check for overlapping bookings
        overlapping = AmenityBooking.objects.filter(
            amenity=data['amenity'],
            booking_date=data['booking_date'],
            start_time__lt=data['end_time'],
            end_time__gt=data['start_time'],
            status__in=['pending', 'approved']
        )
        if overlapping.exists():
            raise serializers.ValidationError("This time slot is already booked.")
        return data
