export default function Header(props) {
  const { userId } = props;
  return (
    <header className="p-4 bg-white dark:bg-gray-800 shadow-sm flex items-center justify-between sticky top-0">
        <h1 className="text-xl font-bold flex items-center space-x-2">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
          </svg>
          <span className="text-indigo-600 dark:text-indigo-400">Messenger App</span>
        </h1>
        <div className="text-sm text-gray-500 dark:text-gray-400">
            User ID: <span className="font-mono text-xs">{userId}</span>
        </div>
    </header>
  );
}