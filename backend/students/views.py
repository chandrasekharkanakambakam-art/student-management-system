from rest_framework import viewsets
from rest_framework.permissions import AllowAny

from .models import Student, Teacher
from .serializers import StudentSerializer, TeacherSerializer

class StudentViewSet(viewsets.ModelViewSet):
    queryset = Student.objects.all().order_by("-id")
    serializer_class = StudentSerializer
    permission_classes = [AllowAny]

class TeacherViewSet(viewsets.ModelViewSet):
    queryset = Teacher.objects.all().order_by("-id")
    serializer_class = TeacherSerializer
    permission_classes = [AllowAny]