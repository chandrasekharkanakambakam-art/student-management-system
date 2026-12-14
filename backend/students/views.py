# from rest_framework import viewsets
# from rest_framework.permissions import AllowAny

# from .models import Student, Teacher
# from .serializers import StudentSerializer, TeacherSerializer

# class StudentViewSet(viewsets.ModelViewSet):
#     queryset = Student.objects.all().order_by("-id")
#     serializer_class = StudentSerializer
#     permission_classes = [AllowAny]

# class TeacherViewSet(viewsets.ModelViewSet):
#     queryset = Teacher.objects.all().order_by("-id")
#     serializer_class = TeacherSerializer
#     permission_classes = [AllowAny]



# import os
# import secrets
# import json

# from django.contrib.auth.models import User
# from django.http import JsonResponse
# from django.views.decorators.csrf import csrf_exempt
# from django.views.decorators.http import require_POST

# from rest_framework import viewsets
# from rest_framework.permissions import AllowAny

# from .models import Student, Teacher
# from .serializers import StudentSerializer, TeacherSerializer


# class StudentViewSet(viewsets.ModelViewSet):
#     queryset = Student.objects.all().order_by("-id")
#     serializer_class = StudentSerializer
#     permission_classes = [AllowAny]


# class TeacherViewSet(viewsets.ModelViewSet):
#     queryset = Teacher.objects.all().order_by("-id")
#     serializer_class = TeacherSerializer
#     permission_classes = [AllowAny]


# @csrf_exempt
# @require_POST
# def create_initial_admin(request):
#     setup_secret = os.environ.get("ADMIN_SETUP_SECRET")

#     if not setup_secret:
#         return JsonResponse({"error": "Setup is disabled"}, status=403)

#     provided_secret = request.headers.get("X-Setup-Secret", "")

#     if not secrets.compare_digest(provided_secret, setup_secret):
#         return JsonResponse({"error": "Unauthorized"}, status=403)

#     if User.objects.filter(is_superuser=True).exists():
#         return JsonResponse({"error": "Admin already exists"}, status=409)

#     try:
#         data = json.loads(request.body)
#         username = data.get("username", "").strip()
#         email = data.get("email", "").strip()
#         password = data.get("password", "")

#         if not username or not email or len(password) < 12:
#             return JsonResponse(
#                 {"error": "Username, email and a password of at least 12 characters are required"},
#                 status=400
#             )

#         if User.objects.filter(username=username).exists():
#             return JsonResponse({"error": "Username already exists"}, status=409)

#         User.objects.create_superuser(
#             username=username,
#             email=email,
#             password=password
#         )

#         return JsonResponse({"message": "Admin created successfully"})

#     except (ValueError, TypeError, json.JSONDecodeError):
#         return JsonResponse({"error": "Invalid request"}, status=400)





import os
import json
import secrets

from django.contrib.auth.models import User
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_POST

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


@csrf_exempt
@require_POST
def create_initial_admin(request):
    setup_secret = os.environ.get("ADMIN_SETUP_SECRET")

    if not setup_secret:
        return JsonResponse(
            {"error": "Admin setup is disabled"},
            status=403
        )

    provided_secret = request.headers.get("X-Setup-Secret", "")

    if not secrets.compare_digest(provided_secret, setup_secret):
        return JsonResponse(
            {"error": "Unauthorized"},
            status=403
        )

    if User.objects.filter(is_superuser=True).exists():
        return JsonResponse(
            {"error": "A superuser already exists"},
            status=409
        )

    try:
        data = json.loads(request.body)

        username = data.get("username", "").strip()
        email = data.get("email", "").strip()
        password = data.get("password", "")

        if not username or not email or len(password) < 12:
            return JsonResponse(
                {"error": "Username, email and password of at least 12 characters are required"},
                status=400
            )

        if User.objects.filter(username=username).exists():
            return JsonResponse(
                {"error": "Username already exists"},
                status=409
            )

        User.objects.create_superuser(
            username=username,
            email=email,
            password=password
        )

        return JsonResponse(
            {"message": "Admin created successfully"},
            status=201
        )

    except (ValueError, TypeError, AttributeError):
        return JsonResponse(
            {"error": "Invalid request data"},
            status=400
        )
