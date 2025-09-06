from django.urls import path
from .views import (
    VisitorListCreateView,
    VisitorDetailView,
    EmergencyContactListCreateView,
    check_in_visitor,
    check_out_visitor
)

urlpatterns = [
    path('', VisitorListCreateView.as_view(), name='visitor-list-create'),
    path('<uuid:pk>/', VisitorDetailView.as_view(), name='visitor-detail'),
    path('<uuid:pk>/check-in/', check_in_visitor, name='check-in-visitor'),
    path('<uuid:pk>/check-out/', check_out_visitor, name='check-out-visitor'),
    path('apartments/<uuid:apartment_id>/emergency-contacts/', EmergencyContactListCreateView.as_view(), name='emergency-contact-list'),
]
