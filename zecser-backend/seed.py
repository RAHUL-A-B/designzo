import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from django.contrib.auth.models import User
from api.models import Company, Staff

# Create superuser
if not User.objects.filter(username='admin').exists():
    User.objects.create_superuser('admin', 'admin@designzo.io', 'admin123')
    print("Superuser created: admin / admin123")

# Create company
if not Company.objects.exists():
    Company.objects.create(
        name="Designzo",
        description="Designzo is a full-service digital agency dedicated to transforming brands through innovative design, web development, and strategic digital solutions. We craft experiences that convert.",
        email="hello@designzo.io",
        phone="+1 (555) 123-4567",
        address="123 Creative Avenue, Silicon Valley, CA 94025"
    )
    print("Company created.")

# Create staff
staff_data = [
    {"name": "Alex Johnson", "position": "CEO & Founder", "email": "alex@designzo.io", "phone": "+1 (555) 001-0001"},
    {"name": "Sarah Williams", "position": "CTO", "email": "sarah@designzo.io", "phone": "+1 (555) 001-0002"},
    {"name": "Michael Chen", "position": "Lead Developer", "email": "michael@designzo.io", "phone": "+1 (555) 001-0003"},
    {"name": "Emily Davis", "position": "Brand Strategist", "email": "emily@designzo.io", "phone": "+1 (555) 001-0004"},
    {"name": "James Wilson", "position": "UI/UX Lead", "email": "james@designzo.io", "phone": "+1 (555) 001-0005"},
    {"name": "Lisa Martinez", "position": "Creative Director", "email": "lisa@designzo.io", "phone": "+1 (555) 001-0006"},
]

if not Staff.objects.exists():
    for s in staff_data:
        Staff.objects.create(**s)
    print(f"{len(staff_data)} staff members created.")

print("Seed complete.")
