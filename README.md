# ElimuKwetu Hub

Welcome to ElimuKwetu Hub, a Progressive Web App (PWA) designed to provide personalized education and career support tailored for the Congolese context.

## 🚀 Features

This application offers a suite of tools to empower users in their educational and professional journeys:

- **AI Mentor**: Get personalized educational support on any topic. The AI tutor uses examples relevant to the Congolese context to make learning more effective.
- **CV Analysis**: Upload your CV and receive actionable, AI-driven feedback to improve it for the local job market.
- **Cover Letter Generator**: Automatically create compelling cover letters tailored to specific job descriptions and your unique skills.
- **Job Listings**: Browse, search, and filter job opportunities to find your next career move.
- **Resource Library**: Access a rich library of educational guides, summaries, and materials.
- **User Profile**: Manage your personal information, skills, and professional documents in one place.

## 🛠️ Tech Stack

This project is built with a modern, robust, and scalable technology stack:

- **Framework**: [Next.js](https://nextjs.org/) (using App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **UI**: [React](https://reactjs.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Component Library**: [ShadCN UI](https://ui.shadcn.com/)
- **Generative AI**: [Firebase Genkit](https://firebase.google.com/docs/genkit)
- **Hosting**: [Firebase App Hosting](https://firebase.google.com/docs/app-hosting)

## 🏁 Getting Started

To get the project up and running on your local machine, follow these steps.

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) installed on your system (version 20 or higher is recommended).

### Installation & Running the App

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd <repository-name>
    ```

2.  **Install dependencies:**
    This project uses `npm` for package management.
    ```bash
    npm install
    ```

3.  **Set up environment variables:**
    Create a `.env.local` file in the root of the project by copying the example `.env` file. You will need to add your Firebase and Google AI API keys here.
    ```bash
    cp .env .env.local
    ```
    Your `.env.local` should look like this:
    ```
    GEMINI_API_KEY=your_google_ai_api_key_here
    ```

4.  **Run the development server:**
    This command starts the Next.js development server.
    ```bash
    npm run dev
    ```

5.  **Run the Genkit development server:**
    In a separate terminal, run this command to start the Genkit server for local AI development and testing.
    ```bash
    npm run genkit:dev
    ```

Open [http://localhost:9002](http://localhost:9002) in your browser to see the application. The Genkit developer UI will be available at [http://localhost:4000](http://localhost:4000).
