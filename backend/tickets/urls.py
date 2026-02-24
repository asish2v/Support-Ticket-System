from rest_framework.routers import DefaultRouter
from django.urls import path, include
from .views import TicketViewSet, ticket_stats, classify_ticket

router = DefaultRouter()
router.register(r'tickets', TicketViewSet, basename='ticket')

urlpatterns = [
    path('tickets/classify/', classify_ticket),
    path('tickets/stats/', ticket_stats),
    path('', include(router.urls)),
]