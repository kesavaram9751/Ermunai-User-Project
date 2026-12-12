// Shared admin chrome: fills the sidebar user card and proxies header logout buttons.
// Imports the same "./supabase-compat.js" URL as every admin page so one auth client is shared.
import { getAuth, onAuthStateChanged, getSupabase, doc, getDoc } from "./supabase-compat.js";

const LEGACY_ADMIN = "ermunaiorganicfarm@gmail.com";
const roleEl = document.getElementById("adminUserRole");
const emailEl = document.getElementById("adminUserEmail");
const avatarEl = document.getElementById("adminUserAvatar");

document.querySelectorAll("[data-logout-proxy]").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector("#logoutBtn, .sidebar .logoutBtn")?.click();
  });
});

onAuthStateChanged(getAuth(), async user => {
  if (!user || !emailEl) return;
  const email = String(user.email || "");
  emailEl.textContent = email;
  emailEl.title = email;
  if (avatarEl) avatarEl.textContent = (email[0] || "A").toUpperCase();
  if (!roleEl) return;
  if (email.toLowerCase() === LEGACY_ADMIN) {
    roleEl.textContent = "Super Admin";
    return;
  }
  try {
    const snap = await getDoc(doc(getSupabase(), "users", user.uid));
    const role = snap.exists() ? snap.data().role : "";
    if (role) roleEl.textContent = role;
  } catch {
    /* role label is cosmetic; page guards handle access */
  }
});
