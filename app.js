
const SUPABASE_URL = "https://dretzaggfcpmlaclpxhu.supabase.co";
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
// Login button
const loginButton = document.getElementById("loginBtn");

if (loginButton) {
  loginButton.addEventListener("click", async function () {
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const msg = document.getElementById("loginMsg");

    if (!email || !password) {
      msg.textContent = "ईमेल और पासवर्ड भरें।";
      return;
    }

    loginButton.disabled = true;
    msg.textContent = "लॉगिन हो रहा है...";

    try {
      const result = await adminLogin(email, password);

      if (result && result.user) {
        document.getElementById("loginBox").hidden = true;
        document.getElementById("dashboard").hidden = false;
      }
    } catch (error) {
      msg.textContent = "लॉगिन में समस्या हुई।";
    }

    loginButton.disabled = false;
  });
}

// Logout button
const logoutButton = document.getElementById("logoutBtn");

if (logoutButton) {
  logoutButton.addEventListener("click", adminLogout);
}
const newsForm = document.getElementById("newsForm");

if (newsForm) {
  newsForm.addEventListener("submit", async function(e) {
    e.preventDefault();

    const title = document.getElementById("title").value.trim();
    const content = document.getElementById("body").value.trim();
    const category = document.getElementById("category").value;
    const image = document.getElementById("image").value.trim();

    await addNews(title, content, category, image);
  });
}
document.addEventListener("DOMContentLoaded", function() {
  if (document.getElementById("newsGrid")) {
    loadNews().then(news => {
      const grid = document.getElementById("newsGrid");
      grid.innerHTML = "";

      news.forEach(item => {
        const card = document.createElement("div");
        card.className = "news-card";
        card.innerHTML = `
          <h3>${item.title}</h3>
          <p>${item.content}</p>
          <small>${item.category}</small>
        `;
        grid.appendChild(card);
      });
    });
  }
});
async function showAdminNews() {
  const list = document.getElementById("adminList");
  if (!list) return;

  const news = await loadNews();
  list.innerHTML = "";

  news.forEach(item => {
    const div = document.createElement("div");
    div.innerHTML = `
  <h3>${item.title}</h3>
  <p>${item.content}</p>
  <button onclick="deleteNews(${item.id})">हटाएँ</button>
`;
    list.appendChild(div);
  });
}

document.addEventListener("DOMContentLoaded", showAdminNews);
