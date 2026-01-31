from django.contrib.auth.models import AbstractUser
from django.db import models

class User(AbstractUser):
    # Django already includes username, password, and email in AbstractUser.
    is_student = models.BooleanField(default=True)
    is_teacher = models.BooleanField(default=False)

    def __str__(self):
        return self.username