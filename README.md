Cloud Cost Visualizer ☁️💰

An interactive, frontend-focused dashboard that simulates cloud infrastructure pricing. Built with React, Tailwind CSS, and Recharts, this project solves the user experience problem of estimating complex cloud bills through a gamified, drag-and-drop interface.

📋 Table of Contents

Project Overview

Problem Statement

Key Features

Architecture & Tech Stack

Folder Structure

Setup & Installation

Methodology

Results & Limitations

Future Roadmap

References

🧐 Project Overview

The Cloud Cost Visualizer bridges the gap between static pricing pages and actual monthly bills. Instead of navigating complex tables, users can drag services (like EC2, RDS, S3) onto a canvas, configure their usage using sliders, and instantly see how their architectural decisions impact their bottom line.

❓ Problem Statement

Cloud architects and business stakeholders often face:

"Sticker Shock": Difficulty predicting monthly bills due to hidden variables like data transfer or tiered storage.

Static Tools: Excel sheets and static calculators fail to visualize the relationship between architecture and cost.

Complexity Overload: AWS offers thousands of SKUs (Stock Keeping Units); navigating them to find basic pricing is overwhelming.

The Solution: A visual wrapper that abstracts this complexity into an intuitive, real-time dashboard.

🚀 Key Features

1. Interactive Canvas (Drag-and-Drop)

Functionality: Users can drag services from a categorized sidebar and drop them onto a central workspace.

UX: Built using the native HTML5 Drag and Drop API with visual drop cues.

2. Smart Configuration Panels

Dynamic inputs change based on the service type to reflect real-world configuration options:

EC2: Select Instance Type (t3.micro, m5.large) and Count.

S3: Select Storage Tier (Standard vs. Glacier) and Volume (GB).

RDS: Select Database Class and Node count.

3. Dynamic Pricing Strategies

A header control allows users to switch between 4 global pricing models to see immediate savings:

Pay-as-you-go: Standard hourly rates.

Flat Rate: Simulates bundled pricing (predictable monthly costs).

Save when you commit: Applies a ~40% discount (simulating Reserved Instances with 1-3 year terms).

Pay less by using more: Applies a 15% Volume Discount when usage thresholds are met (e.g., >5 units or >1TB storage).

4. Visual Analytics

Breakdown: A reactive Pie Chart shows cost distribution (e.g., Compute vs. Storage).

Itemized Bill: A detailed list showing the exact cost contribution of every active service.

🏗️ Architecture

Tech Stack

Frontend Framework: React 18

Build Tool: Vite

Styling: Tailwind CSS (Utility-first)

Icons: Lucide React

Charts: Recharts

Data Flow

Catalog: serviceCatalog.jsx provides the static list of draggable items.

State: The App.jsx component holds the state of active services.

Logic: The useCloudCosts custom hook observes the services array and selected pricing strategy, recalculating totals in real-time based on pricingData.js.

Render: The AnalyticsPanel receives the calculated stats to draw the charts.

Cc Folder Structure

The project follows a modular, industry-standard structure to ensure maintainability and scalability:

cloudcost estimation simulation /
├── src/
│   ├── assets/                 # Static assets (images, fonts)
│   ├── components/             # Reusable UI Components
│   │   ├── layout/             # Header, Sidebar, AnalyticsPanel
│   │   ├── ui/                 # DraggableItem, ConfigPanel, TourHighlight
│   │   └── modals/             # WelcomeModal
│   ├── constants/              # Static Data
│   │   ├── pricingData.js      # The simulation database
│   │   └── serviceCatalog.jsx  # The UI catalog configuration
│   ├── hooks/                  # Custom Business Logic
│   │   └── useCloudCosts.js    # Cost calculation algorithm
│   ├── styles/
│   │   └── index.css           # Tailwind directives
│   ├── App.jsx                 # Main application layout
│   └── main.jsx                # React DOM entry point
├── public/
│    └── favicon.ico
├── .gitignore
├── .stylelintrc.json
├── index.html
├── package.json
├── package-lock.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js


⚙️ Setup & Installation

Prerequisites

Node.js (v16 or higher)

npm or yarn

Step-by-Step Guide

Clone the repository

git clone [https://github.com/yourusername/cloud-cost-visualizer.git](https://github.com/yourusername/cloud-cost-visualizer.git)
cd cloud-cost-visualizer


Install Dependencies
Note: We use --legacy-peer-deps to resolve React 18 compatibility with Recharts.

npm install react react-dom recharts lucide-react --legacy-peer-deps
npm install -D tailwindcss postcss autoprefixer --legacy-peer-deps


Initialize Tailwind

npx tailwindcss init -p


Run the Development Server

npm run dev


Open in Browser
Navigate to the local URL provided in the terminal (usually http://localhost:5173).

🧪 Methodology

Modular Design: UI elements are isolated. The DraggableItem component knows nothing about pricing logic, and ConfigPanel is independent of the Sidebar. This ensures maintainability.

Custom Hooks Pattern: The complexity of calculating costs (Volume discounts vs. Flat rates) is abstracted into useCloudCosts.js, keeping the View layer (App.jsx) clean and readable.

Simulation: Instead of a complex backend, we use a static data structure (pricingData.js) to simulate a database. This allows for instant feedback and zero latency.

📊 Results & Limitations

Results:

A highly responsive dashboard with zero network latency for calculations.

A clean, "Enterprise-SaaS" aesthetic suitable for professional portfolios.

Successful implementation of complex client-side logic for dynamic pricing models.

Limitations:

Data: Pricing is hardcoded and estimated. It does not reflect live AWS API changes or region-specific costs.

Persistence: The current version does not save data to LocalStorage or a database; refreshing the page clears the canvas.

Complexity: Network ingress/egress costs are simplified for UI clarity.

🔮 Future Roadmap

Backend Integration: Connect to the live AWS Price List API via a Node.js proxy to fetch real-time data.

Export: Implement PDF export using jspdf to generate downloadable cost reports.

User Accounts: Add Firebase authentication to save, share, and collaborate on cost estimation projects.

📚 References

Data Visualization: Recharts

Icons: Lucide React

Styling: Tailwind CSS

Tooling: Vite