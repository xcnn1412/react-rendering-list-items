# React Movie List with Tailwind CSS

A React application that displays a movie list with beautiful UI using Tailwind CSS.

## Features

- Display movie information including title, year, runtime, genres, IMDB ratings
- Beautiful card-based UI design
- Responsive layout
- Genre badges with different colors

## Technologies Used

- React
- Vite
- Tailwind CSS
- PostCSS

## Installation

1. Clone the repository
```bash
git clone <your-repo-url>
cd react-rendering-list-items
```

2. Install dependencies
```bash
npm install
```

3. Run the development server
```bash
npm run dev
```

4. Open [http://localhost:5173](http://localhost:5173) to view it in the browser.

## Project Structure

```
react-rendering-list-items/
├── src/
│   ├── componet/
│   │   └── moivelist.jsx    # Movie list component
│   ├── data/
│   │   ├── movies.jsx       # Movie data
│   │   └── teams.jsx        # Team data
│   ├── App.jsx             # Main App component
│   ├── App.css             # App styles
│   ├── index.css           # Global styles with Tailwind
│   └── main.jsx            # Entry point
├── tailwind.config.js      # Tailwind configuration
├── postcss.config.js       # PostCSS configuration
└── vite.config.js          # Vite configuration
```

## Available Scripts

- `npm run dev` - Runs the app in development mode
- `npm run build` - Builds the app for production
- `npm run preview` - Preview the production build
- `npm test` - Run tests

## License

This project is open source and available under the MIT License.
