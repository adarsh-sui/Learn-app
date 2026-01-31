from django.urls import path
from users import views
from rest_framework_simplejwt.views import TokenObtainPairView,TokenRefreshView
from rest_framework.routers import DefaultRouter
router=DefaultRouter()

urlpatterns=[
    path('register/',views.SignUpView.as_view()),
    path('login/',TokenObtainPairView.as_view()),
    path('token/refersh',TokenRefreshView.as_view()),

]+router.urls

