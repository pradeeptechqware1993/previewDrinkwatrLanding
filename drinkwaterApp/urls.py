from django.urls import path
from . import views

app_name = 'drinkwaterApp'

urlpatterns = [
    path('', views.index, name='index'),
]
