import axios from "axios";
import readlineSync from "readline-sync";

async function checkServerHealth(): Promise<boolean> {
  try {
    await axios.get("http://localhost:3000/health");
    return true;
  } catch {
    return false;
  }
}

async function waitForServer(): Promise<void> {
  while (!(await checkServerHealth())) {
    console.log("⏳ Waiting for server...");
    await new Promise((resolve) =>
      setTimeout(resolve, 2000)
    );
  }
}

async function startChat(): Promise<void> {
  console.log("================================");
  console.log("CLI Chatbot Started");
  console.log("Type 'exit' to quit");
  console.log("================================");

  await waitForServer();

  while (true) {
    const question: string =
      readlineSync.question("\nYou: ");

    if (question.toLowerCase() === "exit") {
      console.log("Goodbye!");
      process.exit(0);
    }

    try {
      const response = await axios.post(
        "http://localhost:3000/api/chat",
        { question },
        {
          timeout: 30000,
        }
      );

      console.log("\nBot:");
      console.log(response.data.answer);

    } catch (error: any) {

      if (
        error.code === "ECONNRESET" ||
        error.code === "ECONNREFUSED"
      ) {

        console.log(
          "\n⚠ Server unavailable. Reconnecting..."
        );

        await waitForServer();

        console.log(
          "Server reconnected. Ask again."
        );

      } else if (error.response) {

        console.error(
          "\nServer Error:",
          error.response.data
        );

      } else {

        console.error(
          "\nError:",
          error.message
        );
      }
    }
  }
}

startChat();