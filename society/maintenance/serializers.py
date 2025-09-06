from rest_framework import serializers
from .models import MaintenanceCategory, MaintenanceBill, Payment


class MaintenanceCategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = MaintenanceCategory
        fields = '__all__'


class PaymentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Payment
        fields = '__all__'
        read_only_fields = ['payment_date']


class MaintenanceBillSerializer(serializers.ModelSerializer):
    apartment_number = serializers.CharField(source='apartment.apartment_number', read_only=True)
    remaining_amount = serializers.DecimalField(max_digits=10, decimal_places=2, read_only=True)
    payments = PaymentSerializer(many=True, read_only=True)

    class Meta:
        model = MaintenanceBill
        fields = '__all__'
