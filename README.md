# 👨‍🍳 CookGen: AI-Enhanced Recipe API

## ✨ Overview

**CookGen** is a unique backend API built with **Express.js** designed to serve cooking recipes and manage user ratings, with a strong emphasis on a **Service Layer** to simulate **AI-driven enhancements**.

The core innovation is the isolation of complex business logic, such as calculating recipe difficulty based on ingredient list length and step count, into a dedicated `aiService.js`. This architecture demonstrates how a modern backend can integrate logic that might otherwise belong to a machine learning microservice.

## 💡 Core Features

* **Recipe Management:** CRUD operations for adding, updating, and fetching recipes.
* **User Rating Submission:** Endpoint for users to rate specific recipes.
* **AI Difficulty Assessment:** Recipes are dynamically tagged with a difficulty level ("Easy," "Medium," "Hard") by the simulated AI service upon retrieval.
* **Top Rated Recipes:** Aggregation endpoint to list recipes based on average user ratings.

## 🛠️ Tech Stack

* **Backend:** Node.js, Express.js
* **Database:** MongoDB (using Mongoose ODM)
* **Architecture:** Clear separation of concerns using **Controller/Service/Model** layers.

## 📦 Installation & Setup

### Prerequisites

* Node.js (LTS version recommended)
* MongoDB Instance (Local or cloud-hosted via MongoDB Atlas)

### Steps

1.  **Clone the repository:**
    then

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Configure Environment Variables:**
    Create a `.env` file in the root directory and add your configuration:
    ```
    PORT=5000
    MONGO_URI=your_mongodb_connection_string
    # You can add a placeholder API key for external services if needed
    EXTERNAL_AI_API_KEY=mock-api-key-12345
    ```

4.  **Run the server:**
    ```bash
    npm start # Or `node server.js`
    ```
    The API will be available at `http://localhost:`.

## 📌 API Endpoints

| Method | Endpoint | Description | Notes |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/recipes` | Creates a new recipe. | Requires recipe details. |
| `GET` | `/api/recipes/:id` | Retrieves a single recipe. | Includes AI difficulty rating. |
| `POST` | `/api/ratings` | Submits a rating (1-5) for a recipe. | Requires `recipeId` and `score`. |
| `GET` | `/api/recipes/top` | Fetches the highest-rated recipes. | Aggregation logic handled by `ratingService`. |

### Example Response (`GET /api/recipes/123`)

```json
{
  "_id": "6566c7b94...",
  "title": "Spicy Peanut Noodles",
  "ingredients": ["Noodles", "Peanut Butter", "Chili Oil", "..."],
  "steps": ["Boil...", "Mix...", "Serve..."],
  "ai_difficulty": "Medium",
  "average_rating": 4.5
}
