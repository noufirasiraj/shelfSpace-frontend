import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000",   // ✅ base URL only
});

export default api;
