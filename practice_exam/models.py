from django.contrib.auth.models import User
from django.db import models


class Exam(models.Model):
    """One question. build_bank reads these to make the app's bank.json."""
    question = models.CharField(max_length=255)
    answer1 = models.CharField(max_length=255)
    answer2 = models.CharField(max_length=255)
    answer3 = models.CharField(max_length=255)
    answer4 = models.CharField(max_length=255)
    correct_answer = models.IntegerField()
    photo = models.BinaryField(null=True)

    def __str__(self):
        return self.question


# The app no longer uses these two tables. They stay because they still hold
# results from the old version; removing them would delete that data.
class Exams_taken(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    exam_id = models.AutoField(primary_key=True)
    date_started = models.DateTimeField(auto_now_add=True, null=True)
    score = models.IntegerField(null=True)


class theExams(models.Model):
    exam_id = models.ForeignKey(Exams_taken, on_delete=models.CASCADE, null=True)
    question = models.ForeignKey(Exam, on_delete=models.CASCADE)
    selected_answer = models.CharField(max_length=255, null=True)
    is_correct = models.BooleanField(default=False)
    date_created = models.DateTimeField(auto_now_add=True, null=True)
