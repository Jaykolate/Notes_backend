# Notes Backend API

A minimal backend API for managing notes with intelligent features.

## Features
- Create, update, fetch notes
- Partial updates with no-change detection
- Case-insensitive search
- Rate limiting (5 creates/minute)
- MongoDB + Express

## Tech Stack
- Node.js
- Express
- MongoDB
- Mongoose

## API Endpoints
POST /notes  
GET /notes  
PUT /notes/:id  
GET /notes/search?q=keyword

## Testing
Tested using Thunder Client / Postman
