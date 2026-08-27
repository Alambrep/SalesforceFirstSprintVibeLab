# Professional Readiness Sprint - SF Vibe Lab

## Overview
This repository contains the individual deliverables for the SF Vibe Lab sprint. 

## What Was Built
* **Salesforce App:** A fully functional `Account Explorer` Lightning Web Component (LWC). 
* It uses `@wire` to connect to an Apex controller and queries real Account records from the Org.
* Includes dynamic rendering for Loading states, Empty states, and a search input to filter accounts by Name.

## Missing Work
* **React Account Explorer:** The local React application was not completed due to time constraints prior to the verification session. The `react-app` folder is currently empty. My focus was on ensuring the Salesforce DX environment, the Apex controller, and the LWC were 100% functional and deployed.

## How to Install and Run
1. Clone this repository.
2. Navigate to the `salesforce-app` directory.
3. Authenticate your Salesforce Org: `sf org login web --set-default --alias my-org`
4. Deploy the source code: `sf project deploy start --target-org my-org`
5. Open your Org: `sf org open`
6. Go to the Lightning App Builder, edit a page, and drag the `accountExplorer` component onto the canvas.

## Screenshots
Check the `/screenshots` folder for evidence of the connected org, Account query, deployment, and the running LWC.