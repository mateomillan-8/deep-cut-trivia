const http = require("http");
const fs = require("fs");
const path = require("path");

// App Service tells the app which port to listen on through PORT.
const port = process.env.PORT || 8080;
const environment = process.env.ENVIRONMENT || "local";

const page = fs.readFileSync(path.join(__dirname, "index.html"), "utf8")
  .replace("<h1>Deep Cut</h1>", `<h1>Deep Cut</h1><div class="best">Environment: <strong>${environment}</strong></div>`);

const server = http.createServer((req, res) => {
  if (req.url === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(JSON.stringify({ status: "ok", environment }));
  }
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  res.end(page);
});

server.listen(port, () => {
  console.log(`Listening on port ${port} (${environment})`);
});
