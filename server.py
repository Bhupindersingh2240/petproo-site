import os
import sqlite3
import json
from datetime import datetime
from flask import Flask, request, jsonify
from flask_cors import CORS
import requests

app = Flask(__name__)
CORS(app)

DB_PATH = "petpro.db"

# Optional: Add your Fast2SMS or Twilio API Key here for real live SMS
FAST2SMS_API_KEY = os.environ.get("FAST2SMS_API_KEY", "")


def get_db():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def init_db():
    conn = get_db()
    cur = conn.cursor()

    # Users Table (with Mobile Phone & Role/Ban Control)
    cur.execute("""
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT UNIQUE NOT NULL,
            phone TEXT NOT NULL,
            pet_type TEXT DEFAULT 'Dog',
            password TEXT NOT NULL,
            role TEXT DEFAULT 'user',
            is_blocked INTEGER DEFAULT 0
        )
    """)

    # Catalog Items Table
    cur.execute("""
        CREATE TABLE IF NOT EXISTS catalog (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            category TEXT NOT NULL,
            subcat TEXT DEFAULT 'all',
            breed TEXT DEFAULT 'ALL',
            location TEXT NOT NULL,
            price REAL NOT NULL,
            specs TEXT DEFAULT '[]',
            description TEXT,
            image TEXT
        )
    """)

    # Orders & Slot Bookings Table
    cur.execute("""
        CREATE TABLE IF NOT EXISTS orders (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            order_code TEXT NOT NULL,
            user_name TEXT NOT NULL,
            user_email TEXT NOT NULL,
            user_phone TEXT NOT NULL,
            items_json TEXT NOT NULL,
            total_amount REAL NOT NULL,
            booking_slot TEXT DEFAULT '',
            sms_status TEXT DEFAULT 'Pending',
            created_at TEXT NOT NULL
        )
    """)

    # Seed Default Superuser Admin
    cur.execute("SELECT * FROM users WHERE email = 'admin@petpro.in'")
    if not cur.fetchone():
        cur.execute(
            "INSERT INTO users (name, email, phone, pet_type, password, role) VALUES (?, ?, ?, ?, ?, ?)",
            ("Super Admin", "admin@petpro.in", "+919876543210", "Dog", "admin123", "admin"),
        )

    conn.commit()
    conn.close()


def send_mobile_notification(phone_number, message_text):
    """
    Sends an automated SMS/Mobile alert when a user books a slot or places an order.
    Uses Fast2SMS if API key is configured, otherwise logs and returns simulated delivery confirmation.
    """
    clean_phone = "".join(filter(str.isdigit, phone_number))[-10:]
    print(f"\n[MOBILE ALERT -> +91{clean_phone}]: {message_text}\n")

    if FAST2SMS_API_KEY and len(clean_phone) == 10:
        try:
            url = "https://www.fast2sms.com/dev/bulkV2"
            payload = {
                "route": "q",
                "message": message_text,
                "language": "english",
                "flash": 0,
                "numbers": clean_phone,
            }
            headers = {"authorization": FAST2SMS_API_KEY, "Content-Type": "application/json"}
            resp = requests.post(url, json=payload, headers=headers, timeout=6)
            if resp.status_code == 200:
                return f"Delivered via SMS to +91{clean_phone}"
        except Exception as e:
            return f"Logged (Gateway Error: {str(e)})"

    return f"Sent Alert to {phone_number}"


# =========================================================
# AUTH & USER MANAGEMENT ROUTES
# =========================================================
@app.route("/api/signup", methods=["POST"])
def signup():
    data = request.json
    conn = get_db()
    try:
        conn.execute(
            "INSERT INTO users (name, email, phone, pet_type, password, role) VALUES (?, ?, ?, ?, ?, ?)",
            (
                data["name"],
                data["email"].lower(),
                data["phone"],
                data.get("petType", "Dog"),
                data["password"],
                data.get("role", "user"),
            ),
        )
        conn.commit()
        user = conn.execute("SELECT * FROM users WHERE email = ?", (data["email"].lower(),)).fetchone()
        return jsonify({"success": True, "user": dict(user)})
    except sqlite3.IntegrityError:
        return jsonify({"success": False, "message": "Email already registered."}), 400
    finally:
        conn.close()


@app.route("/api/login", methods=["POST"])
def login():
    data = request.json
    conn = get_db()
    user = conn.execute(
        "SELECT * FROM users WHERE email = ? AND password = ?",
        (data["email"].lower(), data["password"]),
    ).fetchone()
    conn.close()

    if not user:
        return jsonify({"success": False, "message": "Invalid email or password."}), 401
    if user["is_blocked"] == 1:
        return jsonify({"success": False, "message": "Your account has been suspended by Superuser."}), 403

    return jsonify({"success": True, "user": dict(user)})


@app.route("/api/admin/users", methods=["GET"])
def get_all_users():
    conn = get_db()
    users = [dict(row) for row in conn.execute("SELECT * FROM users ORDER BY id DESC").fetchall()]
    conn.close()
    return jsonify(users)


@app.route("/api/admin/users/<int:user_id>/toggle-block", methods=["POST"])
def toggle_block_user(user_id):
    conn = get_db()
    user = conn.execute("SELECT is_blocked FROM users WHERE id = ?", (user_id,)).fetchone()
    if user:
        new_status = 0 if user["is_blocked"] == 1 else 1
        conn.execute("UPDATE users SET is_blocked = ? WHERE id = ?", (new_status, user_id))
        conn.commit()
    conn.close()
    return jsonify({"success": True})


@app.route("/api/admin/users/<int:user_id>", methods=["DELETE"])
def delete_user(user_id):
    conn = get_db()
    conn.execute("DELETE FROM users WHERE id = ?", (user_id,))
    conn.commit()
    conn.close()
    return jsonify({"success": True})


# =========================================================
# CATALOG CRUD ROUTES (Add, Update, Delete, Fetch)
# =========================================================
@app.route("/api/catalog", methods=["GET"])
def get_catalog():
    conn = get_db()
    rows = conn.execute("SELECT * FROM catalog ORDER BY id DESC").fetchall()
    conn.close()
    items = []
    for r in rows:
        d = dict(r)
        d["specs"] = json.loads(d["specs"]) if d["specs"] else []
        items.append(d)
    return jsonify(items)


@app.route("/api/admin/catalog", methods=["POST"])
def create_catalog_item():
    data = request.json
    conn = get_db()
    cur = conn.cursor()
    cur.execute(
        """INSERT INTO catalog (title, category, subcat, breed, location, price, specs, description, image)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)""",
        (
            data["title"],
            data["category"],
            data.get("subcat", "all"),
            data.get("breed", "ALL"),
            data["location"],
            float(data["price"]),
            json.dumps(data.get("specs", [])),
            data["description"],
            data["image"],
        ),
    )
    conn.commit()
    new_id = cur.lastrowid
    conn.close()
    return jsonify({"success": True, "id": new_id})


@app.route("/api/admin/catalog/<int:item_id>", methods=["PUT"])
def update_catalog_item(item_id):
    data = request.json
    conn = get_db()
    conn.execute(
        """UPDATE catalog SET title=?, category=?, subcat=?, breed=?, location=?, price=?, specs=?, description=?, image=?
           WHERE id=?""",
        (
            data["title"],
            data["category"],
            data.get("subcat", "all"),
            data.get("breed", "ALL"),
            data["location"],
            float(data["price"]),
            json.dumps(data.get("specs", [])),
            data["description"],
            data["image"],
            item_id,
        ),
    )
    conn.commit()
    conn.close()
    return jsonify({"success": True})


@app.route("/api/admin/catalog/<int:item_id>", methods=["DELETE"])
def delete_catalog_item(item_id):
    conn = get_db()
    conn.execute("DELETE FROM catalog WHERE id = ?", (item_id,))
    conn.commit()
    conn.close()
    return jsonify({"success": True})


# =========================================================
# ORDERS, SLOT BOOKINGS & AUTOMATED MOBILE NOTIFICATION
# =========================================================
@app.route("/api/orders", methods=["POST"])
def create_order_or_booking():
    data = request.json
    order_code = f"PP-{int(datetime.now().timestamp())}"
    phone = data.get("userPhone", "")
    slot = data.get("bookingSlot", "")
    items = data.get("items", [])

    if slot:
        sms_msg = f"Pet Pro Alert: Hi {data['userName']}, your slot ({slot}) is CONFIRMED! Ref: {order_code}."
    else:
        sms_msg = f"Pet Pro Alert: Hi {data['userName']}, your order ({order_code}) of Rs.{data['totalAmount']} is confirmed!"

    sms_status = send_mobile_notification(phone, sms_msg)

    conn = get_db()
    conn.execute(
        """INSERT INTO orders (order_code, user_name, user_email, user_phone, items_json, total_amount, booking_slot, sms_status, created_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)""",
        (
            order_code,
            data["userName"],
            data["userEmail"],
            phone,
            json.dumps(items),
            float(data["totalAmount"]),
            slot,
            sms_status,
            datetime.now().strftime("%Y-%m-%d %H:%M"),
        ),
    )
    conn.commit()
    conn.close()

    return jsonify({"success": True, "orderCode": order_code, "smsStatus": sms_status, "smsMessage": sms_msg})


@app.route("/api/admin/orders", methods=["GET"])
def get_all_orders():
    conn = get_db()
    rows = conn.execute("SELECT * FROM orders ORDER BY id DESC").fetchall()
    conn.close()
    orders = []
    for r in rows:
        d = dict(r)
        d["items"] = json.loads(d["items_json"])
        orders.append(d)
    return jsonify(orders)


@app.route("/api/admin/orders/<int:order_id>", methods=["DELETE"])
def delete_order(order_id):
    conn = get_db()
    conn.execute("DELETE FROM orders WHERE id = ?", (order_id,))
    conn.commit()
    conn.close()
    return jsonify({"success": True})


if __name__ == "__main__":
    init_db()
    print("Pet Pro Backend running at http://127.0.0.1:5000")
    app.run(debug=True, port=5000)