// Mock latency to simulate API delays
const MOCK_API_DELAY = 600;

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const storageService = {
  // --- USERS ---
  async getUsers() {
    await delay(MOCK_API_DELAY);
    const users = localStorage.getItem('users');
    return users ? JSON.parse(users) : [];
  },

  async saveUsers(users) {
    await delay(MOCK_API_DELAY);
    localStorage.setItem('users', JSON.stringify(users));
  },

  // --- TICKETS ---
  async getTickets() {
    await delay(MOCK_API_DELAY);
    const tickets = localStorage.getItem('tickets');
    return tickets ? JSON.parse(tickets) : [];
  },

  async saveTickets(tickets) {
    await delay(MOCK_API_DELAY);
    localStorage.setItem('tickets', JSON.stringify(tickets));
  },

  // --- CURRENT USER (SESSION) ---
  getCurrentUser() {
    // Synchronous for initial load context to avoid flicker, though we can make it async
    const user = localStorage.getItem('currentUser');
    return user ? JSON.parse(user) : null;
  },

  async setCurrentUser(user) {
    await delay(MOCK_API_DELAY);
    if (user) {
      localStorage.setItem('currentUser', JSON.stringify(user));
    } else {
      localStorage.removeItem('currentUser');
    }
  },

  async logout() {
    await delay(MOCK_API_DELAY);
    localStorage.removeItem('currentUser');
  }
};
