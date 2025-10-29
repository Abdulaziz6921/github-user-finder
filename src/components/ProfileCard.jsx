import { useGithub } from '../context/GithubContext';

const ProfileCard = () => {
  const { userData } = useGithub();

  if (!userData) return null;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 transition-colors duration-200">
      <div className="flex flex-col md:flex-row gap-8 items-start">
        <div className="flex-shrink-0">
          <img
            src={userData.avatar_url}
            alt={userData.name || userData.login}
            className="w-32 h-32 rounded-full border-4 border-blue-500 dark:border-blue-400 shadow-lg"
          />
        </div>

        <div className="flex-grow w-full">
          <div className="mb-4">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              {userData.name || userData.login}
            </h2>
            <a
              href={userData.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 hover:underline text-lg"
            >
              @{userData.login}
            </a>
          </div>

          {userData.bio && (
            <p className="text-gray-700 dark:text-gray-300 mb-4 text-lg leading-relaxed">
              {userData.bio}
            </p>
          )}

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <StatItem
              label="Followers"
              value={userData.followers?.toLocaleString() || 0}
            />
            <StatItem
              label="Following"
              value={userData.following?.toLocaleString() || 0}
            />
            <StatItem
              label="Public Repos"
              value={userData.public_repos?.toLocaleString() || 0}
            />
            <StatItem
              label="Public Gists"
              value={userData.public_gists?.toLocaleString() || 0}
            />
          </div>

          <div className="flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-400">
            {userData.company && (
              <InfoItem icon="🏢" text={userData.company} />
            )}
            {userData.location && (
              <InfoItem icon="📍" text={userData.location} />
            )}
            {userData.blog && (
              <InfoItem
                icon="🔗"
                text={
                  <a
                    href={userData.blog.startsWith('http') ? userData.blog : `https://${userData.blog}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-blue-600 dark:hover:text-blue-400"
                  >
                    {userData.blog}
                  </a>
                }
              />
            )}
            {userData.twitter_username && (
              <InfoItem
                icon="🐦"
                text={
                  <a
                    href={`https://twitter.com/${userData.twitter_username}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-blue-600 dark:hover:text-blue-400"
                  >
                    @{userData.twitter_username}
                  </a>
                }
              />
            )}
          </div>

          {userData.created_at && (
            <p className="text-gray-500 dark:text-gray-500 text-sm mt-4">
              Joined {new Date(userData.created_at).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

const StatItem = ({ label, value }) => (
  <div className="text-center">
    <div className="text-2xl font-bold text-gray-900 dark:text-white">
      {value}
    </div>
    <div className="text-sm text-gray-600 dark:text-gray-400">
      {label}
    </div>
  </div>
);

const InfoItem = ({ icon, text }) => (
  <div className="flex items-center gap-2">
    <span>{icon}</span>
    <span>{text}</span>
  </div>
);

export default ProfileCard;
