from django.contrib import admin
from .models import Company, Staff, ContactMessage

admin.site.register(Company)
admin.site.register(Staff)
admin.site.register(ContactMessage)
