# Data Organization Roadmap Website

A production-ready static documentation website for the Persian Data Organization Roadmap, built with React, Vite, and Tailwind CSS.

## Features

- **Persian RTL Support**: Fully optimized for Persian typography and layout.
- **Modern UI**: Inspired by Linear, Vercel, and Stripe.
- **Dark/Light Mode**: Automatic system detection and manual toggle.
- **Roadmap Visualization**: Interactive "Now, Next, Later" timeline.
- **Responsive Design**: Mobile-friendly navigation and layouts.
- **Print Friendly**: Custom CSS for PDF export.
- **GitHub Pages Ready**: Zero-config deployment via GitHub Actions.

## Development

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the development server:

   ```bash
   npm run dev
   ```

## Deployment to GitHub Pages

This project is configured for deployment to GitHub Pages.

1. Ensure the deployment workflow is located at `.github/workflows/deploy.yml`.
2. Push the code to a GitHub repository.
3. The GitHub Actions workflow will automatically:
   - Install dependencies.
   - Build the project (`npm run build`).
   - Deploy the `dist` directory to GitHub Pages.

## Project Structure

- `src/components/`: Reusable UI components (Hero, Roadmap, Sidebar, etc.).
- `src/data.ts`: Structured roadmap data in Persian.
- `src/hooks/`: Custom React hooks.
- `src/index.css`: Global styles and Tailwind CSS configuration.
- `.github/workflows/deploy.yml`: GitHub Pages deployment workflow.
