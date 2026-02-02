## Cloud Cost Visualizer ☁️💰
### Project Overview
This project addresses the complexity and opacity of cloud infrastructure pricing estimation. The Cloud Cost Visualizer is an interactive, frontend-focused Single Page Application (SPA) designed to simulate a cloud provider's billing environment. It combines a drag-and-drop architecture builder with a real-time pricing engine, allowing solution architects and developers to visualize how their infrastructure decisions impact monthly costs instantly. By gamifying the estimation process, it transforms a typically tedious spreadsheet task into an intuitive, visual experience.

### Problem Statement

Accurately estimating cloud costs before deployment presents significant challenges due to:
The "Sticker Shock" Phenomenon: The difficulty in predicting monthly bills when faced with hidden variables like data transfer, IOPS, and tiered storage rates.
Cognitive Load: AWS and Azure offer thousands of SKUs (Stock Keeping Units); manually navigating these pricing tables is error-prone and overwhelming.
Lack of Visualization: Traditional Excel-based calculators fail to visually represent the relationship between architecture topology and cost accumulation.
Need for Rapid Prototyping: Architects need a way to compare "On-Demand" vs. "Reserved" strategies instantly without building complex spreadsheets.
We define a robust estimation tool as one that provides immediate visual feedback, supports multiple pricing strategies, and abstracts SKU complexity behind user-friendly components.

### Features in Detail
The application includes the following core features:
Interactive Canvas (Drag-and-Drop)

Functionality: Users can drag services from a categorized sidebar and drop them onto a central workspace.

UX: Implements HTML5 Drag and Drop API with visual cues (drop zones highlight on drag-over).

Smart Configuration Panels

Dynamic Inputs: Each dropped item renders a ConfigPanel specific to its type:

EC2: Select Instance Type (t3.micro, m5.large) and Count.

S3: Select Storage Tier (Standard, Glacier) and Storage Amount (GB).

RDS: Select Database Type and Node count.

Real-time Math: Changing a slider instantly recalculates the cost for that specific item.

Dynamic Pricing Strategies

A header control allows users to switch the global pricing model, instantly updating all active costs:
Pay-as-you-go: Standard hourly rates.

Flat Rate: Simulates bundled pricing (predictable, fixed monthly amounts).

Save when you commit: Applies a ~40% discount to simulate Reserved Instances (1-3 year terms).

Pay less by using more: Applies a 15% Volume Discount algorithm when usage exceeds specific thresholds.

Visual Analytics

Breakdown: A recharts Pie Chart visualizes the cost distribution (e.g., "60% Compute, 40% Storage").
Itemized Bill: A scrollable list details the exact cost contribution of every active service.
Onboarding Experience

Welcome Modal: Introduces the tool's purpose.

Interactive Tour: A 3-step guided highlight sequence (TourHighlight.jsx) teaching users how to Add, Configure, and Analyze.

### Dataset
Since this is a frontend simulation, the project relies on a structured static dataset acting as a pseudo-database.

Pricing Database (pricingData.js): A nested JavaScript object mapping service IDs (e.g., ec2, lambda) to their specific unit economics.
Example Data Point: t3.micro instance = $0.0104/hour.

Service Catalog (serviceCatalog.jsx): A configuration file defining the 20+ available service categories, including Compute, Storage, Databases, AI, and Analytics, along with their UI metadata (icons, labels).

This dataset mimics the structure of the AWS Price List API but is optimized for client-side performance.

You can also download the video directly from the GitHub repository.

---

## Setup

### Requirements

- **Node.js** v16.0.0+
- **NPM** or **Yarn**

---

### Installation

Clone the repository:

```bash
git clone https://github.com/yourusername/cloud-cost-visualizer.git
cd cloud-cost-visualizer
```
### Install dependencies
### ** Note: --legacy-peer-deps is required for React 18/Recharts compatibility. ** 
```bash

npm install react react-dom recharts lucide-react --legacy-peer-deps
npm install -D tailwindcss postcss autoprefixer --legacy-peer-deps
```
### Initialize Tailwind (if not already done)
```bash
npx tailwindcss init -p
```

 Ensure tailwind.config.js content path matches: content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"]

## Running the System

### Start the local development server
```bash
npm run dev
```

Open the application
Open the provided URL (usually http://localhost:5173) in your browser.
