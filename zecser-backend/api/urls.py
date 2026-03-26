from django.urls import path
from .views import (
    CompanyView, StaffListView, ContactCreateView,
    AdminStaffListCreateView, AdminStaffDetailView,
    AdminCompanyView, AdminCompanyDetailView, AdminContactListView,
)

urlpatterns = [
    # Public endpoints
    path('company/', CompanyView.as_view(), name='company'),
    path('staff/', StaffListView.as_view(), name='staff-list'),
    path('contact/', ContactCreateView.as_view(), name='contact'),

    # Admin endpoints (JWT protected)
    path('admin/staff/', AdminStaffListCreateView.as_view(), name='admin-staff-list'),
    path('admin/staff/<int:pk>/', AdminStaffDetailView.as_view(), name='admin-staff-detail'),
    path('admin/company/', AdminCompanyView.as_view(), name='admin-company'),
    path('admin/company/<int:pk>/', AdminCompanyDetailView.as_view(), name='admin-company-detail'),
    path('admin/messages/', AdminContactListView.as_view(), name='admin-messages'),
]
