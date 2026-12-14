# from django.urls import path, include
# from rest_framework.routers import DefaultRouter

# from .views import StudentViewSet


# router = DefaultRouter()

# router.register(
#     r'students',
#     StudentViewSet,
#     basename='student'
# )

# urlpatterns = [
#     path('', include(router.urls)),
# ]


# from django.urls import path, include
# from rest_framework.routers import DefaultRouter
# from .views import StudentViewSet

# router = DefaultRouter()

# router.register(r'students', StudentViewSet, basename='student')

# urlpatterns = [
#     path('', include(router.urls)),
# ]


# from django.urls import path, include
# from rest_framework.routers import DefaultRouter
# from .views import StudentViewSet, TeacherViewSet
# from .auth_views import register_user, login_user, logout_user

# router = DefaultRouter()
# router.register(r"students", StudentViewSet, basename="student")
# router.register(r"teachers", TeacherViewSet, basename="teacher")

# urlpatterns = [
#     path("register/", register_user),
#     path("login/", login_user),
#     path("logout/", logout_user),
#     path("", include(router.urls)),
# ]


# from django.urls import path, include
# from rest_framework.routers import DefaultRouter

# from .views import StudentViewSet, TeacherViewSet
# from .auth_views import register_user, login_user, logout_user

# router = DefaultRouter()
# router.register("students", StudentViewSet, basename="students")
# router.register("teachers", TeacherViewSet, basename="teachers")

# urlpatterns = [
#     path("register/", register_user),
#     path("login/", login_user),
#     path("logout/", logout_user),
#     path("", include(router.urls)),
# ]


# from django.urls import path, include
# from rest_framework.routers import DefaultRouter

# from .views import StudentViewSet, TeacherViewSet
# from .auth_views import register_user, login_user, logout_user

# router = DefaultRouter()
# router.register("students", StudentViewSet, basename="students")
# router.register("teachers", TeacherViewSet, basename="teachers")

# urlpatterns = [
#     path("register/", register_user),
#     path("login/", login_user),
#     path("logout/", logout_user),
#     path("", include(router.urls)),
# ]






from django.urls import path, include
from rest_framework.routers import DefaultRouter

from .views import (
    StudentViewSet,
    TeacherViewSet,
    create_initial_admin,
)

from .auth_views import (
    register_user,
    login_user,
    logout_user,
)

router = DefaultRouter()

router.register("students", StudentViewSet, basename="students")
router.register("teachers", TeacherViewSet, basename="teachers")

urlpatterns = [
    path("register/", register_user),
    path("login/", login_user),
    path("logout/", logout_user),

    # Temporary admin creation endpoint
    path("setup-admin/", create_initial_admin),

    path("", include(router.urls)),
]
