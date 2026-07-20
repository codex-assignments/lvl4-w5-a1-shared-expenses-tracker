import os
from flask import Flask, request, jsonify
from flask_cors import CORS
from dotenv import load_dotenv
from supabase import create_client, Client

load_dotenv()

app = Flask(__name__)
CORS(app)

supabase: Client = create_client(
    os.getenv("SUPABASE_URL"),
    os.getenv("SUPABASE_KEY")
)

@app.get("/")
def health_check():
    return {"status": "healthy"}

@app.get("/api/expenses")
def get_expenses():
    try:
        response = supabase.table("expenses").select("*").order("id", desc=True).execute()
        return jsonify(response.data)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.post("/api/expenses")
def add_expense():
    data = request.json or {}
    # make sure all fields are included
    required_fields = ["description", "amount", "paid_by", "split_with"]
    missing_fields = [field for field in required_fields if field not in data or data[field] is None]
    if missing_fields:
        return jsonify({"error": f"Missing fields: {', '.join(missing_fields)}"}), 400
    # make sure amount is a number and split_with is a non-empty list
    if not isinstance(data.get("amount"), (int, float)):
        return jsonify({"error": "'amount' must be a number"}), 400

    if not isinstance(data.get("split_with"), list) or len(data.get("split_with")) == 0:
        return jsonify({"error": "'split_with' must be a non-empty list of names"}), 400

    try:
        response = supabase.table("expenses").insert(data).execute()
        return jsonify(response.data[0]), 201
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# remove an expense
@app.delete("/api/expenses/<int:expense_id>")
def delete_expense(expense_id):
    try:
        supabase.table("expenses").delete().eq("id", expense_id).execute()
        return jsonify({"message": f"Expense {expense_id} deleted successfully"}), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# toggle "paid" status
@app.patch("/api/expenses/<int:expense_id>/pay")
def mark_as_paid(expense_id):
    try:
        data = request.json or {}
        # Get the 'is_paid' boolean sent from React, default is True
        is_paid = data.get("is_paid", True)

        response = (
            supabase.table("expenses")
            .update({"is_paid": is_paid})
            .eq("id", expense_id)
            .execute()
        )
        return jsonify(response.data[0]), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == "__main__":
    app.run(debug=True, port=5000)