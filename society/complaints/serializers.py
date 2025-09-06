from rest_framework import serializers
from .models import ComplaintCategory, Complaint, ComplaintUpdate


class ComplaintCategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = ComplaintCategory
        fields = '__all__'


class ComplaintUpdateSerializer(serializers.ModelSerializer):
    user_name = serializers.CharField(source='user.get_full_name', read_only=True)

    class Meta:
        model = ComplaintUpdate
        fields = '__all__'
        read_only_fields = ['user']


class ComplaintSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(source='category.name', read_only=True)
    apartment_number = serializers.CharField(source='apartment.apartment_number', read_only=True)
    complainant_name = serializers.CharField(source='complainant.get_full_name', read_only=True)
    assigned_to_name = serializers.CharField(source='assigned_to.get_full_name', read_only=True)
    updates = ComplaintUpdateSerializer(many=True, read_only=True)

    class Meta:
        model = Complaint
        fields = '__all__'
        read_only_fields = ['complainant']
