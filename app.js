
const SUPABASE_URL = "https://dretzaggfcpmlaclpxhu.supabase.co/rest/v1/";
const SUPABASE_ANON_KEY = "sb_publishable_oI5x9I7eoHATY5GaOxQ5tw_IdZktS0y";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY
);

// Load news from database
async function loadNews() {
  const { data, error } = await supabaseClient
    .from("news")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("News loading error:", error);
    return [];
  }

  return data || [];
}

// Add news
async function addNews(title, content, category, image_url) {
  const { data, error } = await supabaseClient
    .from("news")
    .insert([{ title, content, category, image_url }])
    .select();

  if (error) {
    console.error("News add error:", error);
    alert("News add नहीं हुई: " + error.message);
    return null;
  }

  alert("News सफलतापूर्वक जोड़ दी गई!");
  return data;
}

// Delete news
async function deleteNews(id) {
  const { error } = await supabaseClient
    .from("news")
    .delete()
    .eq("id", id);

  if (error) {
    alert("News delete नहीं हुई: " + error.message);
    return false;
  }

  alert("News delete हो गई!");
  return true;
}

// Admin login
async function adminLogin(email, password) {
  const { data, error } = await supabaseClient.auth.signInWithPassword({
    email,
    password
  });

  if (error) {
    alert("Login नहीं हुआ: " + error.message);
    return null;
  }

  return data;
}

// Admin logout
async function adminLogout() {
  await supabaseClient.auth.signOut();
  window.location.href = "admin.html";
}
