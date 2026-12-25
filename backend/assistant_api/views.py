from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from .ai_engine import engine

@api_view(["GET"])
def health(request):
    return Response({"status": "ok", "message": "AI Banking Assistant API is running"})

@api_view(["POST"])
def chat(request):
    message = str(request.data.get("message", "")).strip()
    if not message:
        return Response({"error": "Please enter a question."}, status=status.HTTP_400_BAD_REQUEST)
    if len(message) > 500:
        return Response({"error": "Question must be 500 characters or fewer."}, status=status.HTTP_400_BAD_REQUEST)
    result = engine.answer(message)
    result["user_message"] = message
    return Response(result)

@api_view(["GET"])
def transaction_summary(request):
    demo = [
        {"type": "Deposit", "amount": 12000},
        {"type": "Withdrawal", "amount": 2500},
        {"type": "Transfer", "amount": 1800},
        {"type": "Deposit", "amount": 5000},
        {"type": "Withdrawal", "amount": 700},
    ]
    deposits = sum(x["amount"] for x in demo if x["type"] == "Deposit")
    withdrawals = sum(x["amount"] for x in demo if x["type"] == "Withdrawal")
    transfers = sum(x["amount"] for x in demo if x["type"] == "Transfer")
    return Response({
        "notice": "Illustrative demo data only; not linked to a real bank account.",
        "transaction_count": len(demo),
        "total_deposits": deposits,
        "total_withdrawals": withdrawals,
        "total_transfers": transfers,
        "net_activity": deposits - withdrawals - transfers,
        "insight": f"Demo activity shows ₹{deposits:,} in deposits and ₹{withdrawals + transfers:,} in withdrawals/transfers. Net activity is ₹{deposits - withdrawals - transfers:,}.",
        "transactions": demo,
    })
