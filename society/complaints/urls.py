from django.urls import path
from .views import (
    ComplaintCategoryListView,
    ComplaintListCreateView,
    ComplaintDetailView,
    ComplaintUpdateListCreateView,
    assign_complaint
)

urlpatterns = [
    path('categories/', ComplaintCategoryListView.as_view(), name='complaint-category-list'),
    path('', ComplaintListCreateView.as_view(), name='complaint-list-create'),
    path('<uuid:pk>/', ComplaintDetailView.as_view(), name='complaint-detail'),
    path('<uuid:pk>/assign/', assign_complaint, name='assign-complaint'),
    path('<uuid:complaint_id>/updates/', ComplaintUpdateListCreateView.as_view(), name='complaint-update-list'),
]
