from django.urls import path
from . import views

urlpatterns = [
    path('buildings/', views.BuildingListCreateView.as_view(), name='building-list'),
    path('', views.ApartmentListCreateView.as_view(), name='apartment-list'),
    path('<uuid:pk>/', views.ApartmentDetailView.as_view(), name='apartment-detail'),
    path('stats/occupancy/', views.apartment_occupancy_stats, name='apartment-occupancy-stats'),
]
