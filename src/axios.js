import Axios from "axios";

const axios = Axios.create({
  baseURL: import.meta.env.VITE_API_LINK, 
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${localStorage.getItem("token")}`
  },
});
export default axios;