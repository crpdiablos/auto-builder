const fs = require('fs');
const { execSync } = require('child_process');

// === CONFIG ===
const siteName = "asskfans";
const pages = ["index", "login", "signup", "about", "faq", "contact"];
// ==============

// Create folders
if (!fs.existsSync("views")) fs.mkdirSync("views");
if (!fs.existsSync("public")) fs.mkdirSync("public");
if (!fs.existsSync("public/images")) fs.mkdirSync("public/images");

// Basic CSS
fs.writeFileSync("public/style.css", `
body {
  font-family: Arial, sans-serif;
  background: #121212;
  color: white;
  margin: 0;
  padding: 0;
}
header, footer {
  background: #1f1f1f;
  padding: 10px;
  text-align: center;
}
a { color: #ff4081; text-decoration: none; }
a:hover { text-decoration: underline; }
`);

// Basic server file
fs.writeFileSync("server.js", `
const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));

${pages.map(p => `app.get('/${p === 'index' ? '' : p}', (req, res) => res.render('${p}'));`).join("\n")}

app.listen(PORT, () => console.log(\`🚀 ${siteName} running on port \${PORT}\`));
`);

// Page templates
pages.forEach(page => {
  fs.writeFileSync(`views/${page}.ejs`, `
<!DOCTYPE html>
<html>
<head>
  <title>${page.charAt(0).toUpperCase() + page.slice(1)} - ${siteName}</title>
  <link rel="stylesheet" href="/style.css">
</head>
<body>
  <header>
    <h1>${siteName}</h1>
    <nav>
      <a href="/">Home</a> |
      <a href="/login">Login</a> |
      <a href="/signup">Sign Up</a> |
      <a href="/about">About</a> |
      <a href="/faq">FAQ</a> |
      <a href="/contact">Contact</a>
    </nav>
  </header>

  <main>
    <h2>${page.charAt(0).toUpperCase() + page.slice(1)}</h2>
    <p>Welcome to the ${page} page of ${siteName}.</p>
  </main>

  <footer>
    <p>© 2025 ${siteName} — All Rights Reserved | 18+ Only</p>
  </footer>
</body>
</html>
`);
});

// Install dependencies
execSync('npm init -y', { stdio: 'inherit' });
execSync('npm install express ejs', { stdio: 'inherit' });

console.log(`✅ ${siteName} build complete! Run "node server.js" to start.`);