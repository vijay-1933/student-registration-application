from django.db import models
from django.contrib.auth.models import User 
class Student(models.Model):
    user=models.OneToOneField(User,on_delete=models.CASCADE,related_name="profile")
    contact=models.CharField(max_length=15)
    address=models.TextField(max_length=255)
    course=models.CharField(max_length=250)

class Documents(models.Model):
    student=models.ForeignKey(Student,on_delete=models.CASCADE,related_name="documents")
    title=models.CharField(max_length=255)
    file=models.FileField(upload_to="documents/")
    uploaded_at=models.DateTimeField(auto_now_add=True)
