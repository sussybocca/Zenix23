# Zenix Project

This project uses **Zenix**, an extremely strict Node.js bundler.

## Project Structure

- `src/packages/` → Frontend components and pages
- `src/assets/` → Images, fonts, etc.
- `Zenix/dist/backend/files/` → Backend files
- `Zenix/dist/frontend/` → Bundled frontend
- `scripts/` → Build and start scripts
- `config/` → Webpack and Zenix configs

## Commands

- `npm run build` → Run Zenix bundler
- `npm start` → Start backend server

## Notes

- Any syntax error or missing file may cause a **black screen** or vague errors.
- The bundler enforces strict project structure and config.
