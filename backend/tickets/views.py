from rest_framework import viewsets, status
from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.db.models import Count
from django.utils import timezone
from datetime import timedelta

from .models import Ticket
from .serializers import TicketSerializer


class TicketViewSet(viewsets.ModelViewSet):
    queryset = Ticket.objects.all().order_by('-created_at')
    serializer_class = TicketSerializer

    def get_queryset(self):
        queryset = super().get_queryset()

        category = self.request.query_params.get('category')
        priority = self.request.query_params.get('priority')
        status_param = self.request.query_params.get('status')
        search = self.request.query_params.get('search')

        if category:
            queryset = queryset.filter(category=category)

        if priority:
            queryset = queryset.filter(priority=priority)

        if status_param:
            queryset = queryset.filter(status=status_param)

        if search:
            queryset = queryset.filter(
                title__icontains=search
            ) | queryset.filter(
                description__icontains=search
            )

        return queryset


@api_view(['GET'])
def ticket_stats(request):
    total_tickets = Ticket.objects.count()
    open_tickets = Ticket.objects.filter(status='open').count()

    last_30_days = timezone.now() - timedelta(days=30)
    avg_tickets_per_day = (
        Ticket.objects.filter(created_at__gte=last_30_days).count() / 30
    )

    priority_breakdown = dict(
        Ticket.objects.values('priority')
        .annotate(count=Count('id'))
        .values_list('priority', 'count')
    )

    category_breakdown = dict(
        Ticket.objects.values('category')
        .annotate(count=Count('id'))
        .values_list('category', 'count')
    )

    return Response({
        "total_tickets": total_tickets,
        "open_tickets": open_tickets,
        "avg_tickets_per_day": round(avg_tickets_per_day, 2),
        "priority_breakdown": priority_breakdown,
        "category_breakdown": category_breakdown
    })


@api_view(['POST'])
def classify_ticket(request):
    description = request.data.get("description", "").lower()

    if not description:
        return Response(
            {"error": "Description is required"},
            status=status.HTTP_400_BAD_REQUEST
        )

    # 🔥 SMART RULE-BASED AI LOGIC

    # Billing
    if any(word in description for word in ["payment", "refund", "charged", "money", "invoice", "subscription"]):
        category = "billing"
        priority = "high"

    # Account
    elif any(word in description for word in ["login", "password", "account", "signup", "register"]):
        category = "account"
        priority = "medium"

    # Critical technical
    elif any(word in description for word in ["crash", "server down", "system failure", "data loss"]):
        category = "technical"
        priority = "critical"

    # Technical
    elif any(word in description for word in ["error", "bug", "issue", "not working", "problem"]):
        category = "technical"
        priority = "high"

    # Default
    else:
        category = "general"
        priority = "low"

    return Response({
        "suggested_category": category,
        "suggested_priority": priority
    })