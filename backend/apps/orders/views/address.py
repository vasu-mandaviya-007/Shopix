
from rest_framework.decorators import api_view,permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from django.shortcuts import get_object_or_404

from apps.orders.models import Address
from apps.orders.serializers import AddressSerializer


@api_view(["POST"])
@permission_classes([IsAuthenticated])
def get_addresses(request):
    try:
        addresses = Address.objects.filter(user=request.user)
        return Response(
            {
                "success": "true",
                "addresses": AddressSerializer(addresses, many=True).data,
            }
        )
    except Exception as e:
        print(e)
        return Response(
            {
                "success": "false",
                "error": str(e),
                "message": "Failed to fetch addresses",
            },
            status=500,
        )


@api_view(["POST"])
@permission_classes([IsAuthenticated])
def add_address(request):
    try:
        serializer = AddressSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save(user=request.user)
            return Response({"success": "true", "address": serializer.data})
        else:
            return Response(
                {"success": "false", "errors": serializer.errors}, status=400
            )
    except Exception as e:
        print("address error : ", e)
        return Response(
            {"success": "false", "error": str(e), "message": "Failed to add address"},
            status=500,
        )


@api_view(["PUT", "DELETE"])
@permission_classes([IsAuthenticated])
def manage_address_details(request, address_uid):
    try:
        address = get_object_or_404(Address, uid=address_uid, user=request.user)

        if request.method == "PUT":
            serializer = AddressSerializer(address, data=request.data)
            if serializer.is_valid():
                serializer.save()
                return Response({"success": True, "address": serializer.data})
            return Response(serializer.errors, status=400)

        elif request.method == "DELETE":
            address.delete()
            return Response({"success": True, "message": "Address Deleted"}, status=200)

    except Exception as e:
        print(e)
        return Response(
            {"success": "false", "error": str(e), "message": "Address Not Found"},
            status=500,
        )

