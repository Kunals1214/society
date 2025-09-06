from rest_framework import serializers
from .models import DashboardStats, Announcement


class DashboardStatsSerializer(serializers.ModelSerializer):
    occupancy_rate = serializers.SerializerMethodField()

    class Meta:
        model = DashboardStats
        fields = '__all__'

    def get_occupancy_rate(self, obj):
        if obj.total_apartments > 0:
            return round((obj.occupied_apartments / obj.total_apartments) * 100, 2)
        return 0


class AnnouncementSerializer(serializers.ModelSerializer):
    created_by_name = serializers.CharField(source='created_by.get_full_name', read_only=True)

    class Meta:
        model = Announcement
        fields = '__all__'
        read_only_fields = ['created_by']
