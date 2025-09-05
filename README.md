# Beacon: AI-Powered Test Automation Tool Navigator

Beacon is an enterprise-grade decision engine designed to demystify test automation tool selection. It provides data-driven recommendations, comparisons, and effort estimations to help QA and engineering teams optimize their testing processes and accelerate delivery.

This application is built with Next.js, Genkit (for AI), and shadcn/ui.

## Key Features

- **AI-Powered Recommendations**: Get intelligent tool suggestions based on detailed project criteria.
- **Side-by-Side Comparison**: Compare up to three tools against key metrics like setup time, maintenance overhead, and cost.
- **Effort Estimation**: Use the AI estimator to project person-days required for test automation projects.
- **In-Depth Analysis**: Search for and view detailed analyses of various testing tools, including their strengths, weaknesses, and ideal use cases.
- **AI Chat Assistant**: Get instant answers to your test automation questions from a Gemini-powered chatbot.
- **Modern, Responsive UI**: A clean, modern interface built with shadcn/ui and Tailwind CSS.

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

- Node.js (v18 or later recommended)
- npm or another package manager

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-repo/beacon.git
    cd beacon
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Set up environment variables:**
    Copy the example environment file and add your API key.
    ```bash
    cp .env.example .env
    ```
    Open the `.env` file and add your Google AI (Gemini) API key. You can get one from [Google AI Studio](https://aistudio.google.com/app/apikey).
    ```
    GEMINI_API_KEY="YOUR_API_KEY_HERE"
    ```

4.  **Run the development server:**
    The application consists of the Next.js frontend and the Genkit AI flows. You'll need to run both concurrently in separate terminals.

    -   **Terminal 1: Start the Next.js app:**
        ```bash
        npm run dev
        ```
        This will start the web server, usually on `http://localhost:3000`.

    -   **Terminal 2: Start the Genkit AI flows:**
        ```bash
        npm run genkit:watch
        ```
        This starts the Genkit development server, which makes the AI flows available to the Next.js application.

5.  **Open the application:**
    Open [http://localhost:3000](http://localhost:3000) in your browser to see the running application.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
