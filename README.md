# Alexander Coombes - Portfolio Website

A modern, responsive portfolio website built with React showcasing my projects and photography.

## Features

- **GitHub Integration** - Automatically fetches and displays my public repositories
- **Project Details** - View detailed information about each project including languages used
- **Photography Gallery** - Showcases travel photography from Seoul, South Korea
- **Responsive Design** - Looks great on desktop, tablet, and mobile devices
- **Downloadable Résumé** - Easy access to my professional CV

## Tech Stack

- React 18
- React Router (HashRouter for GitHub Pages)
- Axios for API calls
- React Icons
- CSS3 with custom properties

## Live Demo

Visit the live site: [https://alexcoombes.github.io/portfolio](https://alexcoombes.github.io/portfolio)

## Local Development

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/alexcoombes/portfolio.git
   cd portfolio
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. (Optional) Create a `.env` file from the example:
   ```bash
   cp .env.example .env
   ```
   Add your GitHub personal access token to increase API rate limits.

4. Start the development server:
   ```bash
   npm start
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deployment to GitHub Pages

### First Time Setup

1. Update the `homepage` field in `package.json` to match your repo name:
   ```json
   "homepage": "https://YOUR_USERNAME.github.io/YOUR_REPO_NAME"
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Deploy to gh-pages branch:
   ```bash
   npm run deploy
   ```

4. Configure GitHub Pages:
   - Go to your repository on GitHub
   - Navigate to **Settings → Pages**
   - Under **"Build and deployment"**:
     - **Source**: Select **"Deploy from a branch"**
     - **Branch**: Select **"gh-pages"** and **"/ (root)"**
   - Click **Save**

Your site will be live at `https://YOUR_USERNAME.github.io/YOUR_REPO_NAME` within a few minutes.

### Subsequent Deploys

Just run:
```bash
npm run deploy
```

## Project Structure

```
├── public/
│   ├── images/          # Photography and static images
│   ├── index.html       # HTML template
│   └── favicon.svg      # Site favicon
├── src/
│   ├── components/
│   │   ├── common/      # Header, Footer, SearchBar
│   │   └── pages/       # Home, About, Portfolio, Resume, ProjectDetail
│   ├── services/        # API calls (GitHub integration)
│   ├── styles/          # Global CSS files
│   ├── App.js           # Main app component with routing
│   └── index.js         # Entry point
├── package.json
└── README.md
```

## Customisation

### Changing the GitHub Username

Edit `src/services/api.js` and update:
```javascript
const GITHUB_USERNAME = 'your-username';
```

### Adding More Photos

Add images to `public/images/` and update the `getLocalPhotos()` function in `src/services/api.js`.

### Updating Personal Information

- **About page**: Edit `src/components/pages/About.js`
- **Footer links**: Edit `src/components/common/Footer.js`
- **Résumé**: Replace `public/Alexander_Coombes_Resume.pdf`

## License

This project is open source and available under the [MIT License](LICENSE).

## Contact

- **Email**: alexcoombes07@gmail.com
- **GitHub**: [@alexcoombes](https://github.com/alexcoombes)
- **LinkedIn**: [Alexander Coombes](https://www.linkedin.com/in/alexander-coombes-32a4b824b/)
