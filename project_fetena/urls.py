from django.contrib import admin
from django.urls import path

from practice_exam import views

urlpatterns = [
    path('admin/', admin.site.urls),     # edit questions here, on your own computer
    path('', views.app, name='app'),
]
