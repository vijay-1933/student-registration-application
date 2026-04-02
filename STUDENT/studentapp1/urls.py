from rest_framework.routers import DefaultRouter
from .views import *
router=DefaultRouter()

router.register("profile",StudentProfileViewSet,basename="profile")
router.register("documents",DocumentViewSet,basename="documents") 
urlpatterns=router.urls 



