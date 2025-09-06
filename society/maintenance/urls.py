from django.urls import path
from .views import (
    MaintenanceCategoryListView,
    MaintenanceBillListCreateView,
    MaintenanceBillDetailView,
    PaymentListCreateView,
    generate_bills
)

urlpatterns = [
    path('categories/', MaintenanceCategoryListView.as_view(), name='maintenance-category-list'),
    path('bills/', MaintenanceBillListCreateView.as_view(), name='bill-list-create'),
    path('bills/<uuid:pk>/', MaintenanceBillDetailView.as_view(), name='bill-detail'),
    path('bills/<uuid:bill_id>/payments/', PaymentListCreateView.as_view(), name='payment-list-create'),
    path('generate-bills/', generate_bills, name='generate-bills'),
]
