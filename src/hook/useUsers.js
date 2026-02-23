import { useEffect, useState } from "react";
import api from "../api/axios";
import { showInfo, showSuccess, showError } from "../utils/Toast";

export default function useUsers() {
  const [users, setUsers] = useState([]);
  const[isLoading,setIsLoading]=useState(false);

  useEffect(() => {
    async function fetchUsers() {
      setIsLoading(true);
      try {
        showInfo("Fetching users...");
        const response = await api.get("/users");
        setUsers(response.data);
        showSuccess("Users fetched successfully!");
      } catch (error) {
        showError("Failed to fetch users");
        console.error("Error fetching users:", error);
      }
      finally{
        setIsLoading(false);
      }
    }

    fetchUsers();
  }, []);
  return {users,isLoading};

}