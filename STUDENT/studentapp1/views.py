from django.shortcuts import render
from .models import *
from .serializers import *
from rest_framework.viewsets import ModelViewSet
from rest_framework import viewsets,permissions
from rest_framework.response import Response


class StudentProfileViewSet(viewsets.ModelViewSet):
    serializer_class= StudentProfileSerializer
    permission_classes=[permissions.IsAuthenticated]

    def get_queryset(self):
        return Student.objects.filter(user=self.request.user)
    
    def get_object(self):
        return Student.objects.get(user=self.request.user)
    
class DocumentViewSet(viewsets.ModelViewSet):
    serializer_class=DocumentsSerializer
    permission_classes=[permissions.IsAuthenticated]

    def get_queryset(self):
        return Documents.objects.filter(student__user=self.request.user)
    
    def perform_create(self, serializer):
        student=Student.objects.get(user=self.request.user)
        serializer.save(student=student)


