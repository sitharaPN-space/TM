import axios from "axios";

// Separate base URLs (demo APIs)
export const authClient = axios.create({
  baseURL: "https://reqres.in/api",
  headers: {
    "x-api-key": "reqres-free-v1",
  },
});

export const todoClient = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
});
