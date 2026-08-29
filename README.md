# Professional Readiness Sprint - SF Vibe Lab

## Overview
This repository contains the individual deliverables for the SF Vibe Lab sprint. The project demonstrates an enterprise-professional development workflow, featuring an Account Explorer component built natively in Salesforce and a local React application replicating the same behavior.

## What Was Built

### 1. Salesforce App (Lightning Web Component)
* A fully functional `Account Explorer` LWC deployed to a Lightning page.
* Uses `@wire` to connect to an Apex controller and queries real Account records directly from the Org (Name, Industry, Phone).
* Includes dynamic rendering for loading states, empty states, and a search input to filter accounts instantly.

### 2. React Account Explorer
* A local web application built with React and Vite for optimal performance.
* Implements Clean Architecture principles, isolating the UI components (like `AccountCard`) from the search state logic.
* Reads strictly from a local JSON file (`Account_Sample_Data.json`) with no live Salesforce integration.
* Features a modern, minimalist UI with glassmorphism effects and fully implemented empty states based on Nielsen's usability heuristics.

## Demo Video
[Click here to watch the Project Demo on YouTube](https://youtu.be/v4gSDcBZIZ4)

## How to Install and Run

### Running the Salesforce App
1. Clone this repository.
2. Navigate to the `salesforce-app` directory.
3. Authenticate your Salesforce Org: `sf org login web --set-default --alias my-org`
4. Deploy the source code: `sf project deploy start --target-org my-org`
5. Open your Org: `sf org open`
6. Go to the Lightning App Builder, edit a page, and drag the `accountExplorer` component onto the canvas.

### Running the React App
1. Open a new terminal and navigate to the React directory: `cd react-app`
2. Install the necessary dependencies: `npm install`
3. Start the local development server: `npm run dev`
4. Open your browser and navigate to the provided localhost URL (usually `http://localhost:5173`).

## AI Work Log
* **Tool Used:** Chat GPT and Gemini
* **Problem 1 (UI/UX):** Needed to implement a modern, Apple-inspired UI with a glassmorphism top navigation bar and responsive empty states for the React app.
* **Prompt/Interaction:** Requested CSS guidance to apply a blur effect and structure the grid layout using standard UI heuristics.
* **Verification 1:** Tested the CSS variables and `backdrop-filter` properties locally, adjusting padding and margins to ensure the interface rendered correctly and cleanly on the browser.
* **Problem 2 (Git/Deployment):** Encountered an authentication error when attempting to push the local repository to GitHub via the CLI due to deprecated password authentication.
* **Prompt/Interaction:** Provided the fatal authentication error log to the assistant to find the current standard protocol for GitHub CLI pushes.
* **Verification 2:** Followed the generated steps to create a Personal Access Token (PAT) in GitHub Developer Settings, successfully authenticated the CLI, and pushed the repository to the `main` branch.

## Screenshots
Check the `/screenshots` folder for evidence of the connected org, Account query, deployment, and the running LWC and React App.
