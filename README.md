# Let’s Shyp – Hyperlocal Booking Backend

## Overview
This project implements a backend service for a hyperlocal delivery platform. It focuses on enforcing correct business logic, safe order lifecycle management, and deterministic courier assignment rather than frontend or deployment concerns.

## Features
- Order creation with pickup/drop locations and delivery type
- Automatic nearest-courier assignment using Manhattan distance
- Strict order state lifecycle enforcement
- Prevention of invalid or out-of-order state transitions
- Concurrency-safe courier assignment
- Courier auto-release after delivery
- In-memory data persistence

## Order Lifecycle
CREATED → ASSIGNED → PICKED_UP → IN_TRANSIT → DELIVERED → CANCELLED

## API Endpoints

### Create Order
POST /orders

### Get All Orders
GET /orders

### Update Order State
PATCH /orders/:id/state  
Body:
{
  "state": "NEXT_STATE"
}

### Get Couriers
GET /couriers

## Concurrency Handling
Courier assignment is protected using a mutex lock to ensure that a single courier cannot be assigned to multiple active orders simultaneously.

## Scalability Improvement
In production, this system can be improved by using a database with transactional locks and a spatial index (e.g., GeoHash) for faster courier lookups.

## Tech Stack
- Node.js
- Express.js
- In-memory data store
