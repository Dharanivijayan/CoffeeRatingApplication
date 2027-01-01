import sqlite3

conn = sqlite3.connect("coffee.db")

conn.execute("""
CREATE TABLE IF NOT EXISTS items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    votes INTEGER DEFAULT 0
)
""")

coffees = [
    ("Cappuccino", 0),
    ("Espresso", 0),
    ("Latte", 0),
    ("Mocha", 0),
    ("Americano", 0),
    ("Cold Coffee", 0)
]

conn.executemany(
    "INSERT INTO items (name, votes) VALUES (?, ?)",
    coffees
)

conn.commit()
conn.close()

print("Coffee database created successfully!")