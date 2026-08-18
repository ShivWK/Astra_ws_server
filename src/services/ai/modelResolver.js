function resolveModel(modelKey) {
  switch (modelKey) {
    case "fast":
      return {
        provider: "groq",
        model_id: "openai/gpt-oss-20b",
      };

    case "smart":
      return {
        provider: "groq",
        model_id: "openai/gpt-oss-120b",
      };

    case "powerful":
      return {
        provider: "gemini",
        model_id: "gemini-flash-latest",
      };

    case "logic":
      return {
        provider: "openrouter",
        model_id: "z-ai/glm-4.5-air:free"
      };

    case "conversational":
      return {
        provider: "openrouter",
        model_id: "google/gemma-3-12b-it",
      };

    default:
      return {
        provider: "groq",
        model_id: "llama-3.1-8b-instant",
      };
  }
}

export default resolveModel;