# 🌍 World Explorer

World Explorer is a responsive web application that allows users to explore countries around the world using a public API.

Users can discover country information, including flags, capitals, regions, and populations, and quickly find countries using the search feature.

# World Explorer

🌍 **Live Demo:** [Visit World Explorer](https://world-explorer-two-dun.vercel.app)

## ✨ Features

- **Live API Data:** Fetches country information from the Countries.dev public API.
- **Country Cards:** Displays country names, flags, capitals, regions, and populations.
- **Search Functionality:** Search for countries by name.
- **Loading State:** Displays a loading message while data is being fetched.
- **Error Handling:** Shows a friendly error message if the API request fails.
- **Retry Option:** Allows users to retry a failed API request.
- **Responsive Design:** Adapts to desktop, tablet, and mobile screens.

## 🛠️ Technologies Used

- React.js
- JavaScript
- CSS3
- Vite
- Fetch API
- Countries.dev API

## 🚀 Getting Started

### Prerequisites

Make sure you have Node.js and npm installed.

### Installation

1. Clone the repository:

```bash
git clone https://github.com/31-darkghost/World-Explorer.git
```

2. Navigate to the project directory:

```bash
cd World-Explorer
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the local URL displayed in your terminal.

## 🌐 API

This project uses the [Countries.dev API](https://countries.dev/countries) to retrieve country information.

## 📁 Project Structure

```text
world-explorer/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── CountryCard.jsx
│   │   └── CountryList.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── package.json
└── README.md
```

## 🎯 Project Objective

The objective of this project is to practice working with public APIs in React, handling asynchronous data fetching, managing loading and error states, and