# from django.contrib import admin
# from .models import Student

# # Register your models here.


# @admin.register(Student)
# class StudentAdmin(admin.ModelAdmin):

#     list_display = (
#         'id',
#         'name',
#         'roll_number',
#         'email',
#         'course',
#         'year',
#     )

#     search_fields = (
#         'name',
#         'roll_number',
#         'email',
#     )

#     list_filter = (
#         'course',
#         'year',
#         'gender',
#     )






from django.contrib import admin
from .models import Student, Teacher

@admin.register(Student)
class StudentAdmin(admin.ModelAdmin):
    list_display = (
        "id", "name", "roll_number", "email", "course", "year"
    )
    search_fields = ("name", "roll_number", "email")
    list_filter = ("course", "year", "gender")

@admin.register(Teacher)
class TeacherAdmin(admin.ModelAdmin):
    list_display = (
        "id", "name", "employee_id", "email",
        "department", "qualification", "experience"
    )
    search_fields = ("name", "employee_id", "email")
    list_filter = ("department", "gender")