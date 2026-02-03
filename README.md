# Scouting
### “Turn complex esports match data into concise, coach-ready scouting reports in seconds.”

---

## 🎯 The Problem

Coaches and analysts struggle with efficiency in a high-stakes environment:
*   **Limited Prep Time:** Coaches don't have hours to dig through raw logs before a match.
*   **Dense, Noisy Data:** Raw esports data is overwhelming and difficult to interpret quickly.
*   **Subjective Insights:** Manual scouting is prone to bias ("I feel like they do X").
*   **Dashboards vs. Decisions:** Most tools show charts; coaches need clear, actionable decisions.


## 💡 The Solution

**Scouting** is an automated intelligence system designed to do the heavy lifting for coaches.
*   **What it does:** Instantly analyzes match history to find repeatable opponent patterns.
*   **How it differs:** It doesn't just show stats; it writes the "Scouting Report" for you in plain English.
*   **Who it's for:** Esports coaches, analysts, and IGLs (In-Game Leaders) who need speed and accuracy.


## 🚀 Key Features

*   **One-Click Report Generation:** Go from rigid data to a full strategy guide in under 5 seconds.
*   **Actionable "Tendencies":** Identifies specific opponent habits (e.g., "Hits B site 71% of pistol rounds").
*   **Counter-Strategy Suggestions:** Automatically recommends plays to exploit detected weaknesses.
*   **Map-Specific Analysis:** Drills down into performance on specific maps (e.g., Ascent, Haven).
*   **Explainable Insights:** Every claim is backed by the specific data points that triggered it.


## ⚙️ How It Works

1.  **Select Opponent:** Choose a team to scout from the dashboard.
2.  **Pattern Recognition:** The engine scans historical match data (simulated GRID-quality data) for repeatable behaviors.
3.  **Insight Synthesis:** Deterministic logic filters for high-confidence patterns (not LLM hallucinations).
4.  **Report Delivery:** A structured, easy-to-read report is generated instantly for the coach.


## 🧠 Responsible AI Usage

This project separates **Logic** from **Language** to ensure trust:
*   **Deterministic Analysis:** We use rule-based algorithms to find patterns (e.g., "Aggression score > 80"). We do *not* use LLMs to "guess" winners or predict match outcomes.
*   **AI as Communicator:** AI is used only to format these hard facts into readable text, ensuring no "hallucinated" stats.
*   **No Performance Shaming:** The tool focuses on *team strategies*, not individual player flaming.


## 🛠️ Tech Stack

**Frontend (Client)**
*   **React 19:** For a responsive, modern UI.
*   **Vite:** Blazing fast build tool.
*   **TailwindCSS:** For a premium, clean aesthetic.
*   **Framer Motion:** For smooth, professional animations.
*   **Recharts:** For visualizing data trends.

**Backend (Server)**
*   **Node.js & Express:** Robust API layer.
*   **Supabase:** Future-proof database integration.
*   **Morgan:** Request logging for debugging.


## 🏗️ Architecture Overview

```mermaid
graph LR
    User[Coach / User] -->|1. Select Team| Client[React Frontend]
    Client -->|2. Request Analysis| API[Express API]
    API -->|3. Query Matches| DB[(Scouting Data JSON)]
    DB -->|4. Raw Data| API
    API -->|5. Pattern Detection Engine| Logic[Analysis Service]
    Logic -->|6. Structured Insights| Client
    Client -->|7. Render Report| User
```
This diagram shows the end-to-end flow of how scouting reports are generated —
from opponent selection to structured, coach-ready insights delivered in the UI.


### Flow Breakdown

1. Coach selects an opponent team in the React frontend  
2. Frontend sends analysis request to the Express API  
3. API queries recent match data from a GRID-style dataset  
4. Raw match data is returned for processing  
5. Analysis engine detects patterns and tendencies  
6. Structured insights are generated  
7. Frontend renders a concise scouting report

## 💻 Demo Instructions

1.  **Clone the Repo:**
    ```bash
    git clone <repo-url>
    cd Scouting
    ```
2.  **Install Dependencies:**
    *   Server: `cd server && npm install`
    *   Client: `cd client && npm install`
3.  **Start the Server:**
    ```bash
    cd server
    npm run dev
    ```
4.  **Start the Client:**
    ```bash
    cd client
    npm run dev
    ```
5.  **Open App:** Go to `http://localhost:5173` (or the port shown in terminal).

## 🎮 Demo Walkthrough
1.  **Landing Page:** See the clean, coach-oriented dashboard.
2.  **Team List:** Click on a team (e.g., "Sentinels" or "Fnatic").
3.  **Generate Report:** Hit the main "Generate Report" button.
4.  **Read Insights:** Note the specific bullet points telling you exactly how they play pistol rounds.
5.  **View Charts:** Toggle to the visual view to see the "Aggression vs. Control" win rates.

## ⚠️ Data Disclaimer
*For the purpose of this hackathon demo, the application uses a `scouting_data.json` file. This dataset is synthetically generated to strictly follow real esports logic and statistical distributions, ensuring a realistic "feel" without requiring live API keys for every judge.*

## 📈 Why This Matters
Esports is a billion-dollar industry where **information is currency**.
*   Teams spend heavily on analysts; this tool democratizes that power.
*   Speed is a competitive advantage; saving 3 hours of prep time allows 3 more hours of practice.
*   Data-driven decisions win championships.

## 🔮 Future Scope
*   **Live Key Integration:** Connect directly to GRID/Riot APIs for real-time tournament data.
*   **Video Integration:** Link timestamped VODs to specific insights (e.g., "Click here to watch them rush B").
*   **Multi-Game Support:** Expand schemas to support League of Legends and Rocket League.

## 👨💻 Developer
**Built by:** Aditya Dubey

**Hackathon:** Cloud9 × JetBrains Global Hackathon

**Built with passion for esports and code.**

