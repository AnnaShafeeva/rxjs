interface GithubRepository {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string;
  stargazers_count: number;
  forks_count: number;
  language: string;
}

interface GitlabRepository {
  id: number;
  name: string;
  path: string;
  web_url: string;
  description: string;
  star_count: number;
  forks_count: number;
}

interface GithubApiResponse {
  items: GithubRepository[];
}