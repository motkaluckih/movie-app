import { defineConfig } from "orval";

export default defineConfig({
  tmdb: {
    input: {
      target: "https://developer.themoviedb.org/openapi/tmdb-api.json",
    },
    output: {
      mode: "tags-split",
      target: "src/shared/api/generated",
      schemas: "src/shared/api/models",
      client: "react-query",
      httpClient: "fetch",
      override: {
        mutator: {
          path: "./src/shared/api/custom-instance.ts",
          name: "customInstance",
        },
      },
    },
  },
});
