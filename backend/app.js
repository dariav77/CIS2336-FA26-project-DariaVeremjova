const express = require ('express'); 
const app = express(); 
const cors = require('cors');
const port = 3000;
app.use(express.json());
app.use(cors());
app.get('/', (req, res) => {
    res.send('Hello from Express and VS Code!');
});

app.listen(port, ()=>{
    console.log(`Server is running on http:\\localhost:${port}`);
}) 

let rooms = [
    { id: 1, name: 'Small Study (1-4 persons)', capacity: 4},
    { id: 2, name: 'Big Study (5-10 people)', capacity: 10},
    { id: 3, name: 'Meeting Room 101 (10-14 people)', capacity: 14},
    { id: 4, name: 'Meeting Room 102 (15-25 people)', capacity: 25},
    { id: 5, name: 'Event Room (25-40 people)', capacity: 40}
];


let bookings = [
    {
        id: 101,
        roomId: 1,
        name: 'Alice Smith',
        startTime: '2026-12-01T09:00:00Z',
        endTime: '2026-12-01T10:30:00Z'
    }
];
let nextBookingId = 102;

function isOverlapping(startA, endA, startB, endB) {
    return new Date(startA) < new Date(endB) && new Date(endA) > new Date(startB);
}

app.post('/api/bookings', (req, res) => {
    const { roomId, name, startTime, endTime } = req.body;

    // Basic input validation
    if (!roomId) {
        return res.status(400).json({ error: 'Room type is required.' });
    }
    else if (!name){
         return res.status(400).json({ error: 'Name is required.' });
    }
    else if (!startTime){
         return res.status(400).json({ error: 'Start Time is required.' });
    }
    else if (!endTime){
         return res.status(400).json({ error: 'End Time is required.' });
    }

    const start = new Date(startTime);
    const end = new Date(endTime);
    const diffHours = (end.getTime() - start.getTime()) / 3600000;

    if (diffHours > 2){
        return res.status(400).json({ error: 'Invalid time range. No more than 2 hours are allowed for room booking.'})
    }

    if (isNaN(start) || isNaN(end) || start >= end) {
        return res.status(400).json({ error: 'Invalid time range. End Time must be after Start Time.' });
    }

    // Check for scheduling conflicts
    const conflict = bookings.find(b => 
        b.roomId === parseInt(roomId) && 
        isOverlapping(startTime, endTime, b.startTime, b.endTime)
    );

    if (conflict) {
        return res.status(409).json({ 
            error: 'Room is already booked during this time slot.',
            conflictingBooking: conflict 
        });
    }

    // Save booking
    const newBooking = {
        id: nextBookingId++,
        roomId: parseInt(roomId),
        name,
        startTime: start.toISOString(),
        endTime: end.toISOString()
    };

    bookings.push(newBooking);
    res.status(201).json(newBooking);
});

app.get('/api/rooms', (req, res) => {
    res.json(rooms);
});

