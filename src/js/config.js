// Configuración de la página.
export const config = {
  githubUser: "codequestapk",
  githubRepo: "CodeQuest-Releases",
};

export function isConfigured() {
  return config.githubUser !== "TU-USUARIO";
}

const repo = () => `${config.githubUser}/${config.githubRepo}`;

export function releasesPage() {
  return `https://github.com/${repo()}/releases/latest`;
}

export function releasesAll() {
  return `https://github.com/${repo()}/releases`;
}

export function releasesApi() {
  return `https://api.github.com/repos/${repo()}/releases?per_page=100`;
}

// El historial de descargas sigue guardándose en codequest-web.
export function historyUrl() {
  return "https://raw.githubusercontent.com/codequestapk/codequest-web/main/data/downloads.json";
}
