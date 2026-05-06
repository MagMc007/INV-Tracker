# INV Tracker

**INV Tracker** is a single-page Warehouse Management System (WMS) frontend application. 

> **Note:** This project is a prototype built specifically for a Software Architecture and Design (SAD) assignment. It features robust mock state management to simulate backend operations dynamically without requiring an active database connection.

## 🚀 Features

The application is structured into six primary operational modules, encapsulated in a modern, dark-themed, industrial-utilitarian user interface:

- **Dashboard**: A real-time operations overview. Displays crucial metrics, low-stock alerts, pending reservations, and a live feed of recent activity.
- **Inventory**: A detailed catalog of all stock units across different categories. Features instant search and filtering, along with expandable rows showing specific bin locations.
- **Receive Stock**: Simulates barcode scanning and manual SKU entry. Identifies products instantly and intelligently suggests optimal put-away bins for inbound goods.
- **Reservations**: Handles soft stock commitments and outbound order dispatching. It reserves available stock without affecting physical on-hand counts until the final dispatch action is executed.
- **Cycle Count**: Facilitates physical stock verification. Operators can input physical counts which are automatically compared against system quantities to flag variances for managerial approval or recount.
- **Reports & Analytics**: Extensive logging features including movement history, low-stock reports, and a detailed audit log tracking every transaction and user action.

## 🔐 Role-Based Access Control (RBAC)
The prototype includes a dynamic Role-Based Access Control toggle located at the bottom of the sidebar. You can seamlessly switch between:
- **Inventory Manager** (Full Operational Access)
- **Warehouse Staff** (Restricted view; cannot access Reports & Compliance data)
- **Auditor** (Full Audit Access)
- **System Admin** (Unrestricted Access)

## 🛠️ Technology Stack
- **Core Framework**: React (scaffolded via Vite)
- **Styling**: Pure, dependency-free CSS leveraging modern flexbox/grid architectures, custom CSS variables, and high-contrast typography (`JetBrains Mono` and `Sora` from Google Fonts).
- **Data Management**: Advanced React state management using `useState` hooks to power complex, interrelated interactions across components using centralized mock data arrays.

## 💻 Getting Started

To run the application locally:

1. Install the dependencies (if you haven't already):
   ```bash
   npm install
   ```
2. Start the Vite development server:
   ```bash
   npm run dev
   ```
3. Open the local link (typically `http://localhost:5173`) in your browser to view the application.

---
*Developed as part of the SAD (Software Architecture and Design) coursework.*
