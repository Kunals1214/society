from rest_framework import serializers
from .models import Visitor, EmergencyContact


class EmergencyContactSerializer(serializers.ModelSerializer):
    class Meta:
        model = EmergencyContact
        fields = '__all__'


class VisitorSerializer(serializers.ModelSerializer):
    apartment_number = serializers.CharField(source='apartment.apartment_number', read_only=True)
    host_name = serializers.CharField(source='host.get_full_name', read_only=True)

    class Meta:
        model = Visitor
        fields = '__all__'
        read_only_fields = ['host', 'qr_code', 'check_in_time', 'check_out_time']
