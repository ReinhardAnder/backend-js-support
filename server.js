const http = require("http");

const port = process.env.PORT || 3000;
const namaLayanan = process.env.NAMA_LAYANAN || "IT-Support-Backend-JS";
const startTime = Date.now();

const server = http.createServer((req, res) => {
  if (req.url === "/health") {
    const uptimeDetik = Math.floor((Date.now() - startTime) / 1000);
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    res.end(
      JSON.stringify({
        status: "OK",
        service: namaLayanan,
        uptime_seconds: uptimeDetik,
      }) + "\n"
    );
    return;
  }

  if (req.url === "/info") {
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    res.end(
      JSON.stringify({
        service: namaLayanan,
        node_version: process.version,
        timestamp: new Date().toISOString(),
      }) + "\n"
    );
    return;
  }

  res.writeHead(404, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify({ error: "Endpoint tidak ditemukan" }) + "\n");
});

server.listen(port, "0.0.0.0", () => {
  console.log(`[${namaLayanan}] Berjalan di port ${port}`);
});
