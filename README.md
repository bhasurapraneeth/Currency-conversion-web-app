# Currency App

A simple currency conversion web application with a React frontend and an Express backend.

## Repository structure

- `client/` - React frontend
- `server/` - Express API backend

## Features

- Convert between supported currencies
- Date-based rate lookup for historical values
- Backend provider fallback for broader currency support

## Supported currencies

- USD, EUR, GBP, JPY, AUD, CAD, CHF, INR, LKR

## Setup

### 1. Install dependencies

From the root of the project:

```powershell
cd D:\currency_app\client
npm install

cd ..\server
npm install
```

### 2. Run the backend

From `server/`:

```powershell
npm start
```

The backend listens on `http://localhost:5000`.

### 3. Run the frontend

From `client/`:

```powershell
npm start
```

The React app will open in your browser, usually at `http://localhost:3000`.

## Usage

1. Open the app in the browser.
2. Enter a date, source currency, target currency, and amount.
3. Click **Get the target currency**.
4. Result and rate details appear below the form.

## Notes

- The backend calls an external exchange rate provider and may fall back to alternate rates when needed.
- If the selected date or currency pair is unsupported, the backend returns a helpful error.

## Push to GitHub

### 1. Initialize Git

From the root of the project:

```powershell
cd D:\currency_app
git init
git add .
git commit -m "Initial commit"
```

### 2. Create a GitHub repository

1. Go to https://github.com and sign in.
2. Click **New repository**.
3. Enter a repository name, for example `currency_app`.
4. Do not initialize with a README, `.gitignore`, or license if you already created them locally.

### 3. Add the GitHub remote and push

Replace `<USERNAME>` and `<REPO>` with your GitHub username and repository name:

```powershell
git remote add origin https://github.com/<USERNAME>/<REPO>.git
git branch -M main
git push -u origin main
```

### 4. Verify

Open your GitHub repository page to confirm the code is uploaded.

## Optional

If you later want to add an `.env` file for API keys or other secrets, do not commit it. Add it to `.gitignore`.
