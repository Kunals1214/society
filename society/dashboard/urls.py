from django.urls import path
from .views import DashboardStatsView, AnnouncementListCreateView, AnnouncementDetailView

urlpatterns = [
    path('stats/', DashboardStatsView.as_view(), name='dashboard-stats'),
    path('announcements/', AnnouncementListCreateView.as_view(), name='announcement-list'),
    path('announcements/<uuid:pk>/', AnnouncementDetailView.as_view(), name='announcement-detail'),
]
