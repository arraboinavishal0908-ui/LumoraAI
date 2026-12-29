const API_BASE_URL = "http://127.0.0.1:8000";


// -----------------------------------------
// Get stored authentication token
// -----------------------------------------

function getToken() {
  return localStorage.getItem("access_token");
}


// -----------------------------------------
// Generic authenticated request
// -----------------------------------------

async function authenticatedFetch(url, options = {}) {
  const token = getToken();

  if (!token) {
    throw new Error("You are not logged in. Please sign in again.");
  }

  const headers = {
    ...(options.headers || {}),
    Authorization: `Bearer ${token}`,
  };

  const response = await fetch(url, {
    ...options,
    headers,
  });

  // Token expired / invalid
  if (response.status === 401) {
    localStorage.removeItem("access_token");
    throw new Error("Your session has expired. Please sign in again.");
  }

  return response;
}


// -----------------------------------------
// Get learning session
// -----------------------------------------

export async function getLearningSession() {
  const response = await authenticatedFetch(
    `${API_BASE_URL}/learning/session`
  );

  if (!response.ok) {
    const data = await response.json().catch(() => ({}));

    throw new Error(
      data.detail || "Failed to fetch learning session"
    );
  }

  return response.json();
}


// -----------------------------------------
// Get questions
// -----------------------------------------

export async function getQuestions() {
  const response = await authenticatedFetch(
    `${API_BASE_URL}/questions/`
  );

  if (!response.ok) {
    const data = await response.json().catch(() => ({}));

    throw new Error(
      data.detail || "Failed to load questions"
    );
  }

  return response.json();
}


// -----------------------------------------
// Submit an answer
// -----------------------------------------

export async function submitAttempt(questionId, selectedAnswer) {
  const response = await authenticatedFetch(
    `${API_BASE_URL}/attempts/`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        question_id: questionId,
        selected_answer: selectedAnswer,
      }),
    }
  );

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(
      data.detail || "Failed to submit answer"
    );
  }

  return data;
}