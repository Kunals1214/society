from django.urls import path
from .views import (
    AmenityListView,
    AmenityBookingListCreateView,
    AmenityBookingDetailView,
    approve_booking
)

urlpatterns = [
    path('', AmenityListView.as_view(), name='amenity-list'),
    path('bookings/', AmenityBookingListCreateView.as_view(), name='booking-list-create'),
    path('bookings/<uuid:pk>/', AmenityBookingDetailView.as_view(), name='booking-detail'),
    path('bookings/<uuid:pk>/approve/', approve_booking, name='approve-booking'),
]
