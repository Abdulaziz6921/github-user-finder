import { useGithub } from "./context/GithubContext";
import SearchBar from "./components/SearchBar";
import Tabs from "./components/Tabs";
import ThemeToggle from "./components/ThemeToggle";

function App() {
  const { userData, loading, error } = useGithub();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
      <ThemeToggle />

      <div className="container mx-auto px-4 py-12 max-w-6xl">
        <header className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
            GitHub User Finder
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Search for any GitHub user and explore their profile
          </p>
        </header>

        <SearchBar />

        {error && (
          <div className="mt-8 max-w-2xl mx-auto">
            <div
              className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800
                          rounded-xl p-4 flex items-center gap-3"
            >
              <svg
                className="w-6 h-6 text-red-600 dark:text-red-400 flex-shrink-0"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                  clipRule="evenodd"
                />
              </svg>
              <p className="text-red-800 dark:text-red-200 font-medium">
                {error}
              </p>
            </div>
          </div>
        )}

        {loading && !userData && (
          <div className="mt-12 flex flex-col items-center justify-center">
            <div
              className="w-16 h-16 border-4 border-blue-600 dark:border-blue-400 border-t-transparent
                          rounded-full animate-spin mb-4"
            ></div>
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              Loading user data...
            </p>
          </div>
        )}

        {userData && (
          <div className="mt-12 animate-fadeIn">
            <Tabs />
          </div>
        )}

        {!userData && !loading && !error && (
          <div className="mt-20 text-center">
            <div className="inline-block p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-lg">
              <svg
                className="w-24 h-24 mx-auto mb-4 text-gray-400 dark:text-gray-600"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z"
                  clipRule="evenodd"
                />
              </svg>
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-2">
                Start Your Search
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Enter a GitHub username above to view their profile and
                repositories
              </p>
            </div>
          </div>
        )}
      </div>

      <footer className="text-center py-8 text-gray-500 dark:text-gray-400 text-sm border-t border-gray-200 dark:border-gray-700">
        <p>
          Built with{" "}
          <span className="font-medium text-gray-700 dark:text-gray-300">
            React
          </span>
          ,{" "}
          <span className="font-medium text-gray-700 dark:text-gray-300">
            Vite
          </span>{" "}
          &{" "}
          <span className="font-medium text-gray-700 dark:text-gray-300">
            Tailwind CSS
          </span>
        </p>
        <p className="mt-1">Powered by the GitHub REST API</p>
        <p className="mt-2">
          © {new Date().getFullYear()}{" "}
          <a
            href="https://github.com/Abdulaziz6921"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-500 hover:underline font-medium"
          >
            Abdulaziz Tojiboev
          </a>
        </p>
      </footer>
    </div>
  );
}

export default App;
