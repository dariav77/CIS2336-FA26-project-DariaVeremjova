# UH Sugar Land Student Center Web App

## Project structure

```text
project-folder/
├── frontend/
│   ├── index.html  (Homepage)
    ├── FAQ.html
    ├── roombooking.html
    ├── reference.html
│   └── script.js
├── backend/
│   └── app.js
├── package.json
└── README.md
```

## Below is an example of instruction on how to test/run the app (first-time setup). 
## You need to update it to reflect how to test/use your app.

In VS code, open a terminal in the project root (the folder containing both `frontend` and `backend`) and run:

```bash
npm init -y
npm install express path
node backend/app.js

```
Open http://localhost:8080  in a browser and test the interactive web app.

# UH Sugar Land Student Center Website

A full-stack web application designed for the new student center at the University of Houston (UH) Sugar Land campus. The project features a responsive multi-page frontend built with HTML, CSS, and vanilla JavaScript, paired with a Node.js and Express backend that handles room availability checks and booking reservations.

---

## Project Structure

```text
CIS2336-FA26-project-DariaVeremjova/
├── backend/
│   └── app.js              # Express server, API routes, and in-memory data
├── frontend/
│   ├── images/             # Static image assets
│   ├── index.html          # Homepage with dynamic navigation & Developer Contact
│   ├── FAQ.html            # Collapsible 5-item FAQ page
│   ├── roombooking.html    # Interactive room booking form
│   ├── reference.html      # AI prompt documentation & references
│   ├── styles.css          # Application styling
│   └── script.js           # Client-side interactivity, form handling, and API fetch requests
├── package.json            # Project metadata and dependencies
└── README.md               # Project and developer documentation
Getting Started & How to Run the App
Prerequisites
Node.js (v18+ recommended) and npm

Installation & Setup
Clone the Repository:

Bash
git clone [https://github.com/dariav77/CIS2336-FA26-project-DariaVeremjova.git](https://github.com/dariav77/CIS2336-FA26-project-DariaVeremjova.git)
cd CIS2336-FA26-project-DariaVeremjova
Install Dependencies:
From the main project folder, install the required packages (express, cors, path):

Bash
npm install
Start the Backend Server:
Run the Express server using Node:

Bash
node backend/app.js
You should see the confirmation message in your terminal:

Plaintext
Server is running on http://localhost:3000
Launch the Frontend:

Open frontend/index.html in your browser (e.g., using VS Code's Live Server extension on port 5500).

Keep the backend terminal running on port 3000 so the booking form can dynamically fetch rooms and submit reservations.

Frontend Developer Documentation (frontend/script.js)
The client-side JavaScript connects the user interface to the Express API and handles dynamic DOM manipulation:

Dynamic Navigation Menu: Attaches mouseover and mouseout event listeners to elements with name="menuItem", dynamically enlarging font size (24px on hover, resetting to 14px) and updating link color.

Dynamic Room Dropdown (loadRooms()): Executes on page load to send an asynchronous GET request to http://localhost:3000/api/rooms, populating the #typesOfRooms <select> dropdown with the 5 available rooms from the server.

Booking Form Submission & Error Handling:

Intercepts the #roomBookingForm submit event (event.preventDefault()), formats date, startTime, and endTime inputs into ISO 8601 timestamps, and sends a POST request with a JSON payload to http://localhost:3000/api/bookings.

Success State: Displays a green confirmation message with the generated booking ID in #statusMessage and resets the form.

Interactive Validation Feedback: Parses 400 and 409 error responses from the backend and attaches native HTML5 validation tooltips (setCustomValidity() and reportValidity()) directly onto #date (for "Invalid time..." errors) or #typesOfRooms (for "Room..." conflict errors) for 3 seconds before clearing.

Backend Developer Documentation (backend/app.js)
Overview & Dependencies
Runtime & Framework: Node.js with Express (^5.3.0)

Middleware:

express.json() — Parses incoming JSON payloads from frontend requests.

cors() — Enables Cross-Origin Resource Sharing so the frontend (localhost:5500) can communicate with localhost:3000.

Data Persistence: In-memory JavaScript arrays (rooms and bookings). All new bookings persist only while the server process is running and reset upon server restart.

In-Memory Data Models
rooms Array: Pre-populated with 5 campus spaces:

Small Study (1-4 persons) (Capacity: 4)

Big Study (5-10 people) (Capacity: 10)

Meeting Room 101 (10-14 people) (Capacity: 14)

Meeting Room 102 (15-25 people) (Capacity: 25)

Event Room (25-40 people) (Capacity: 40)

bookings Array: Stores reservation objects structured as { id, roomId, name, startTime, endTime } using ISO 8601 date strings.

API Endpoints
1. Health Check
Endpoint: GET /

Description: Verifies that the Express server is active.

Response (200 OK): "Hello from Express and VS Code!"

2. Retrieve Available Rooms
Endpoint: GET /api/rooms

Description: Returns the full list of 5 available rooms and their capacities.

Response (200 OK):

JSON
[
  { "id": 1, "name": "Small Study (1-4 persons)", "capacity": 4 },
  { "id": 2, "name": "Big Study (5-10 people)", "capacity": 10 }
]
3. Create a Room Booking
Endpoint: POST /api/bookings

Description: Validates form inputs, checks booking duration rules, prevents overlapping time slots, and stores valid reservations.

Request Body (application/json):

JSON
{
  "roomId": 1,
  "name": "Alice Smith",
  "startTime": "2026-12-01T09:00:00Z",
  "endTime": "2026-12-01T10:30:00Z"
}
Server-Side Validation Rules:

Required Fields: Rejects requests missing roomId, name, startTime, or endTime (400 Bad Request).

Chronological Order: Ensures startTime is valid and strictly before endTime (400 Bad Request).

Maximum Duration: Enforces a strict 2-hour maximum limit per reservation (diffHours > 2 returns 400 Bad Request).

Conflict Detection: Uses the isOverlapping() helper function to check existing bookings for the matching roomId. If a conflict exists, returns 409 Conflict along with the conflicting booking details.

Success Response (201 Created):

JSON
{
  "id": 102,
  "roomId": 1,
  "name": "Alice Smith",
  "startTime": "2026-12-01T09:00:00.000Z",
  "endTime": "2026-12-01T10:30:00.000Z"
}
Developer Contact
Name: Daria Veremjova
Email: dveremjo@CougarNetuh.edu