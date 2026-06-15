import axios from "axios";

const API_URL =
  "http://localhost:3000";

export async function askAI(
  question: string
): Promise<string> {
  const sessionId =
    localStorage.getItem("sessionId")
    || crypto.randomUUID();

  localStorage.setItem(
    "sessionId",
    sessionId
  );


  const response =
    await axios.post(
      `${API_URL}/api/chat`,
      {
        question,
        sessionId
      }
    );

  return response.data.answer;
}