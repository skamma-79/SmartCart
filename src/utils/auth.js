/**
 * SmartCart – Browser-only demo authentication helpers
 *
 * SECURITY NOTICE
 * ───────────────
 * This is a purely client-side demo with no backend.
 * Passwords are hashed with a simple djb2-style algorithm for obfuscation ONLY.
 * This is NOT cryptographically secure – a real app must use bcrypt/Argon2 on a
 * server and must never store passwords (even hashed) in localStorage.
 * Anyone with DevTools access can read the stored data.  This implementation is
 * intentionally labelled "demo" throughout and is suitable only for a prototype.
 */

const USERS_KEY = "smartcart_demo_users";
const SESSION_KEY = "smartcart_demo_session";

// --- Minimal deterministic hash (obfuscation only, NOT cryptographic) ---
function hashPassword(password) {
  let hash = 5381;
  for (let i = 0; i < password.length; i++) {
    hash = ((hash << 5) + hash + password.charCodeAt(i)) >>> 0;
  }
  return hash.toString(16).padStart(8, "0");
}

// --- ID generator ---
function generateUserId() {
  const random =
    globalThis.crypto?.randomUUID?.()?.replaceAll("-", "").slice(0, 12) ??
    Math.random().toString(36).slice(2, 14);
  return `sc_user_${Date.now().toString(36)}_${random}`;
}

// --- Raw storage helpers ---
function readUsers() {
  try {
    const raw = window.localStorage.getItem(USERS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeUsers(users) {
  try {
    window.localStorage.setItem(USERS_KEY, JSON.stringify(users));
  } catch (err) {
    console.error("SmartCart: could not persist users:", err);
  }
}

// --- Address shape ---
export function emptyAddress() {
  return {
    recipientName: "",
    phone: "",
    houseNumber: "",
    street: "",
    city: "",
    state: "",
    pinCode: "",
  };
}

// --- Signup ---
export function signUp({ username, email, password, address }) {
  const users = readUsers();
  const lowerEmail = email.trim().toLowerCase();
  const lowerUsername = username.trim().toLowerCase();

  if (users.some((u) => u.email === lowerEmail)) {
    return { ok: false, error: "An account with this email already exists." };
  }
  if (users.some((u) => u.username.toLowerCase() === lowerUsername)) {
    return { ok: false, error: "This username is already taken." };
  }

  const newUser = {
    id: generateUserId(),
    username: username.trim(),
    email: lowerEmail,
    passwordHash: hashPassword(password),
    address: address ?? emptyAddress(),
    createdAt: new Date().toISOString(),
  };

  writeUsers([...users, newUser]);

  // Start session immediately after signup
  const sessionUser = { id: newUser.id, username: newUser.username, email: newUser.email, address: newUser.address };
  try {
    window.localStorage.setItem(SESSION_KEY, JSON.stringify(sessionUser));
  } catch (err) {
    console.error("SmartCart: could not write session:", err);
  }

  return { ok: true, user: sessionUser };
}

// --- Login (email or username) ---
export function logIn({ identifier, password }) {
  const users = readUsers();
  const lowerIdentifier = identifier.trim().toLowerCase();
  const hash = hashPassword(password);

  const match = users.find(
    (u) =>
      (u.email === lowerIdentifier || u.username.toLowerCase() === lowerIdentifier) &&
      u.passwordHash === hash,
  );

  if (!match) {
    return { ok: false, error: "Incorrect email/username or password." };
  }

  const sessionUser = { id: match.id, username: match.username, email: match.email, address: match.address };
  try {
    window.localStorage.setItem(SESSION_KEY, JSON.stringify(sessionUser));
  } catch (err) {
    console.error("SmartCart: could not write session:", err);
  }

  return { ok: true, user: sessionUser };
}

// --- Logout ---
export function logOut() {
  try {
    window.localStorage.removeItem(SESSION_KEY);
  } catch (err) {
    console.error("SmartCart: could not remove session:", err);
  }
}

// --- Read current session ---
export function readSession() {
  try {
    const raw = window.localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed?.id || !parsed?.email) return null;
    return parsed;
  } catch {
    return null;
  }
}

// --- Update address in both user record and active session ---
export function updateAddress(userId, address) {
  const users = readUsers();
  const idx = users.findIndex((u) => u.id === userId);
  if (idx === -1) return false;

  users[idx] = { ...users[idx], address };
  writeUsers(users);

  try {
    const raw = window.localStorage.getItem(SESSION_KEY);
    if (raw) {
      const session = JSON.parse(raw);
      if (session?.id === userId) {
        window.localStorage.setItem(SESSION_KEY, JSON.stringify({ ...session, address }));
      }
    }
  } catch (err) {
    console.error("SmartCart: could not update session address:", err);
  }

  return true;
}
