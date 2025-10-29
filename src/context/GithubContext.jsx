import { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

const GithubContext = createContext();

export const useGithub = () => {
  const context = useContext(GithubContext);
  if (!context) {
    throw new Error("useGithub must be used within GithubProvider");
  }
  return context;
};

export const GithubProvider = ({ children }) => {
  const [userData, setUserData] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [reposPage, setReposPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("theme");
    return saved || "light";
  });

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const fetchUser = async (username) => {
    if (!username.trim()) {
      setError("Please enter a username");
      return;
    }

    const cached = localStorage.getItem(`user_${username}`);
    if (cached) {
      const cachedData = JSON.parse(cached);
      const cacheAge = Date.now() - cachedData.timestamp;
      if (cacheAge < 5 * 60 * 1000) {
        setUserData(cachedData.user);
        setRepos(cachedData.repos);
        setError(null);
        return;
      }
    }

    setLoading(true);
    setError(null);

    try {
      const [userResponse, reposResponse] = await Promise.all([
        axios.get(`https://api.github.com/users/${username}`),
        axios.get(
          `https://api.github.com/users/${username}/repos?per_page=10&page=1&sort=updated`
        ),
      ]);

      setUserData(userResponse.data);
      setRepos(reposResponse.data);
      setReposPage(1);
      setHasMore(reposResponse.data.length === 10);

      localStorage.setItem(
        `user_${username}`,
        JSON.stringify({
          user: userResponse.data,
          repos: reposResponse.data,
          timestamp: Date.now(),
        })
      );
    } catch (err) {
      if (err.response?.status === 404) {
        setError("User not found");
      } else if (err.response?.status === 403) {
        setError("API rate limit exceeded. Please try again later.");
      } else {
        setError("Failed to fetch user data");
      }
      setUserData(null);
      setRepos([]);
    } finally {
      setLoading(false);
    }
  };

  const loadMoreRepos = async () => {
    if (!userData || loading || !hasMore) return;

    setLoading(true);
    try {
      const response = await axios.get(
        `https://api.github.com/users/${
          userData.login
        }/repos?per_page=10&page=${reposPage + 1}&sort=updated`
      );

      if (response.data.length < 10) {
        setHasMore(false);
      }

      setRepos((prev) => [...prev, ...response.data]);
      setReposPage((prev) => prev + 1);
    } catch (err) {
      setError("Failed to load more repositories");
    } finally {
      setLoading(false);
    }
  };

  const clearUser = () => {
    setUserData(null);
    setRepos([]);
    setError(null);
    setReposPage(1);
    setHasMore(true);
  };

  const value = {
    userData,
    repos,
    loading,
    error,
    theme,
    hasMore,
    fetchUser,
    clearUser,
    toggleTheme,
    loadMoreRepos,
  };

  return (
    <GithubContext.Provider value={value}>{children}</GithubContext.Provider>
  );
};
