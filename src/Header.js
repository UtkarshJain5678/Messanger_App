import { auth } from './firebaseConfig';
import { signOut } from 'firebase/auth';

export default function Header(props) {
  const { userId } = props;

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Error signing out: ", error);
    }
  };

  return (
    <header className="p-4 bg-white dark:bg-gray-800 shadow-md flex justify-between items-center sticky top-0 z-10">
      <h1 className="text-xl font-bold text-indigo-500">
        Messanger App
      </h1>
      <div className="flex items-center space-x-4">
        <span className="text-sm font-medium">
          User ID: {userId.substring(0, 8)}...
        </span>
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500"
        >
          Logout
        </button>
      </div>
    </header>
  );
}