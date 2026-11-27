$("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  if (!db) {
    msg("loginMessage", "Supabase config missing", true);
    return;
  }

  const { data, error } = await db.auth.signInWithPassword({
    email: $("email").value.trim(),
    password: $("password").value
  });

  if (error) {
    msg("loginMessage", error.message, true);
    return;
  }

  await showDashboard(data.user);
});
