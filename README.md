
# Coffee Rating Application

A coffee voting application built using Python Flask and SQLite.

## Features
- Displays six coffee options.
- Vote for your favourite coffee.
- Updates vote counts in SQLite.
- Sorts coffees by votes.
- Highlights the current leader.
- Preserves votes after server restart.
- Returns 404 for unknown coffee IDs.

## Technologies Used
- Python
- Flask
- SQLite
- HTML
- CSS
- JavaScript

## Project Structure

- app.py
- init_db.py
- coffee.db
- requirements.txt
- templates/index.html
- static/style.css
- static/script.js

## Installation

Install Flask:

    pip install -r requirements.txt

## How to Run

1. Run the database setup:

       python init_db.py

2. Start Flask:

       python app.py

3. Open your browser:

       http://127.0.0.1:5000

## Screenshot

![Coffee Rating Application](Screenshot%20.png)
