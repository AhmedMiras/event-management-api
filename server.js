const express = require('express');
const cors = require('cors');
const fs = require('fs');
const env = require('dotenv');


const app = express();
app.use(express.json());
app.use(cors());

app.post('/api/events', (req,res) => {
    const { eventName, eventDate, eventLocation } = req.body;

    if(!eventName || !eventDate || !eventLocation) {
        return res.status(400).json({message: 'Missing required event fields'});
    } 
    const newEvent = {
        id: Date.now().toString(),
        eventName,
        eventDate,
        eventLocation
    };
    let events = [];
    if(fs.existsSync('events.json')) {
        const reaData = fs.readFileSync('events.json');
        events = JSON.parse(reaData);
    }
    events.push(newEvent);
    fs.writeFileSync('events.json', JSON.stringify(events, null, 2));
    res.status(201).json({message: 'Event created successfully', event: newEvent});
});

app.get('/api/events', (req, res) => {
    let events = [];
    if(fs.existsSync('events.json')) {
        const readData = fs.readFileSync('events.json');
        events = JSON.parse(readData);
    }   
    res.json(events);
});

app.put('/api/events/:id', (req, res) => {
    const eventId = req.params.id;
    const { eventName, eventDate, eventLocation } = req.body;   
    if(!eventName || !eventDate || !eventLocation) {
        return res.status(400).json({message: 'Missing required event fields'});
    }
    let events = [];
    if(fs.existsSync('events.json')) {
        const readData = fs.readFileSync('events.json');
        events = JSON.parse(readData);
    }
    const eventIndex = events.findIndex(event => event.id === eventId);
    if(eventIndex === -1) {
        return res.status(404).json({message: 'Event not found'});
    }
    events[eventIndex] = { id: eventId, eventName, eventDate, eventLocation };
    fs.writeFileSync('events.json', JSON.stringify(events, null, 2));
    res.json({message: 'Event updated successfully', event: events[eventIndex]});
});

app.delete('/api/events/:id', (req, res) => {   
    const eventId = req.params.id;
    let events = [];    
    if(fs.existsSync('events.json')) {
        const readData = fs.readFileSync('events.json');
        events = JSON.parse(readData);
    }
    const eventIndex = events.findIndex(event => event.id === eventId);
    if(eventIndex === -1) {
        return res.status(404).json({message: 'Event not found'});
    }   
    events.splice(eventIndex, 1);
    fs.writeFileSync('events.json', JSON.stringify(events, null, 2));
    res.json({message: 'Event deleted successfully'});
});


const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});