/**
 * The Class 9 Science chapters let a student save observations. Computers are
 * shared in a lab, so each account has its own notebook: otherwise the next
 * student to sit down would read, and add to, the last one's notes.
 */
let owner = 'nobody';

export function openNotebookFor(userId) {
  owner = userId;
}

export const notebook = {
  getItem: (key) => localStorage.getItem(`${key}:${owner}`),
  setItem: (key, value) => localStorage.setItem(`${key}:${owner}`, value),
};
