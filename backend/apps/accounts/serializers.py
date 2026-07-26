from rest_framework import serializers
from .models import Profile
 

class ProfileSerializer(serializers.ModelSerializer):
 
    first_name = serializers.CharField(source='user.first_name')
    last_name = serializers.CharField(source='user.last_name')
    email = serializers.EmailField(source="user.email", read_only=True)

    class Meta:
        model = Profile
        fields = ["email","first_name","last_name","date_of_birth","phone_number", "profile_pic"]
    
    def update(self, instance, validated_data):
        user_data = validated_data.pop('user', {})
        if user_data:
            user = instance.user
            user.first_name = user_data.get('first_name', user.first_name)
            user.last_name = user_data.get('last_name', user.last_name)
            user.save()

        return super().update(instance, validated_data)


    def to_representation(self, instance):
        data = super().to_representation(instance)

        if instance.profile_pic:
            if str(instance.profile_pic.url).startswith('http'):
                data['profile_pic'] = str(instance.profile_pic.url)
            else:
                data['profile_pic'] = f"https://res.cloudinary.com/dhdzriwzq/{instance.profile_pic}"
        else:
            data['profile_pic'] = None

        return data
