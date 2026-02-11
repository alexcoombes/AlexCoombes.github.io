/**
 * API Service - Handles all external API calls
 * Consolidated version for portfolio application
 */

import axios from 'axios';

// API Configuration
const GITHUB_API_BASE = 'https://api.github.com';
const GITHUB_USERNAME = 'alexcoombes';

// Create axios instance for GitHub
const githubAxios = axios.create({
  baseURL: GITHUB_API_BASE
});

/**
 * Fetch GitHub repositories
 */
export const fetchGitHubRepos = async () => {
  try {
    const response = await githubAxios.get(`/users/${GITHUB_USERNAME}/repos`, {
      params: { sort: 'updated', per_page: 30, type: 'owner' }
    });
    return response.data.filter(repo => !repo.fork);
  } catch (error) {
    console.error('Error fetching repos:', error);
    return [];
  }
};

/**
 * Fetch single GitHub repository
 */
export const fetchGitHubRepo = async (repoId) => {
  try {
    const repos = await fetchGitHubRepos();
    const repo = repos.find(r => r.id === parseInt(repoId));
    if (repo) {
      const [languages] = await Promise.all([
        githubAxios.get(`/repos/${repo.owner.login}/${repo.name}/languages`)
          .then(res => res.data)
          .catch(() => ({}))
      ]);
      return { ...repo, languages };
    }
    throw new Error('Repository not found');
  } catch (error) {
    console.error('Error fetching repository:', error);
    throw error;
  }
};

/**
 * Get local photography data
 * Uses images stored in /public/images instead of external API
 */
export const getLocalPhotos = () => {
  const basePath = process.env.PUBLIC_URL || '';
  return [
    { id: 1, title: 'Gyeongbokgung Palace', url: `${basePath}/images/seoul-palace.jpg` },
    { id: 2, title: 'Palace Reflection', url: `${basePath}/images/seoul-palace-water.jpg` },
    { id: 3, title: 'Palace Grounds', url: `${basePath}/images/seoul-palace-view.jpg` },
    { id: 4, title: 'Traditional Room', url: `${basePath}/images/seoul-traditional-room.jpg` },
    { id: 5, title: 'Seoul Café', url: `${basePath}/images/seoul-cafe.jpg` },
    { id: 6, title: 'Modern Art', url: `${basePath}/images/seoul-sculpture.jpg` },
  ];
};

const apiService = { fetchGitHubRepos, fetchGitHubRepo, getLocalPhotos };
export default apiService;
