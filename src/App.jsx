import useUsers from "./hook/useUsers";
import {Toaster} from "react-hot-toast";


import { useEffect, useState } from "react";

function App() {
  const { users, isLoading } = useUsers();
  const [showLoading, setShowLoading] = useState(true);

  useEffect(() => {
    if (!isLoading) {
      const timer = setTimeout(() => setShowLoading(false), 2000);
      return () => clearTimeout(timer);
    } else {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setShowLoading(true);
    }
  }, [isLoading]);

  return (
    <div className='h-screen flex flex-col justify-center items-center gap-4'>
      <Toaster position='top-right' />

      {showLoading ? (
        <div className='bg-gray-300 h-72 w-72 rounded-xl animate-pulse'></div>
      ) : (
        <ul className='flex flex-col gap-2 p-4 text-center'>
          {users.map((user) => (
            <li key={user.id}>{user.name}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;