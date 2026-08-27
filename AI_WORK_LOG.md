# AI Work Log

* **Tool Used:** ChatGPT
* **Important Prompt:** "How do I connect my LWC to my Apex controller using @wire and add a search input to filter the accounts?"
* **Problem:** My initial LWC was static. I needed to understand how to pass a dynamic search string from the frontend HTML input to the Apex backend without breaking the component's reactivity.
* **Verification / Correction:** The AI provided the structure for the `@wire` adapter and the SOQL `LIKE` query. I checked the implementation by verifying the deployment in my Org, ensuring I understood the code, and manually testing the search bar to confirm it correctly filtered the Salesforce records and triggered the empty/loading states.