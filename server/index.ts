import express from "express";
import { createServer } from "http";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const server = createServer(app);

  // Middleware
  app.use(express.json());

  // ===== WEBHOOK DO DISCORD =====
  const WEBHOOK_URL = process.env.DISCORD_WEBHOOK_URL || "https://discord.com/api/webhooks/1448098643424051252/y0G7wHJPTnQTogbsWKQn4TdSa_QUoONvogsQj4CaLYSeR4fCAuyKMZfMVaQOrlrFBgWn";

  // Função para enviar mensagem ao Discord
  async function sendToDiscord(tipo: string, dados: Record<string, any>) {
    try {
      const timestamp = new Date().toLocaleString("pt-BR");
      const mensagem = `
🔔 **${tipo}**
📅 Data/Hora: ${timestamp}
${Object.entries(dados)
  .map(([chave, valor]) => `${chave}: ${valor}`)
  .join("\n")}
      `.trim();

      await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          content: mensagem,
          username: "Potion Permit Bot",
          avatar_url: "https://cdn.discordapp.com/emojis/1234567890.png"
        })
      });
    } catch (error) {
      console.error("Erro ao enviar para Discord:", error);
    }
  }

  // ===== ROTAS DE EVENTOS =====

  // Evento de tentativa de login
  app.post("/api/evento/login-attempt", async (req, res) => {
    const { email, ip, navegador, resultado } = req.body;

    await sendToDiscord("Tentativa de Login", {
      "📧 Email": email || "Não informado",
      "📍 IP": ip || "Desconhecido",
      "🌐 Navegador": navegador || "Desconhecido",
      "✅ Resultado": resultado === "sucesso" ? "✅ Sucesso" : "❌ Falha"
    });

    res.json({ ok: true });
  });

  // Evento de download iniciado
  app.post("/api/evento/download", async (req, res) => {
    const { email, ip, navegador } = req.body;

    await sendToDiscord("Download Iniciado", {
      "📧 Email": email || "Não informado",
      "📍 IP": ip || "Desconhecido",
      "🌐 Navegador": navegador || "Desconhecido",
      "📦 Arquivo": "Potion-Permit.rar"
    });

    res.json({ ok: true });
  });

  // Evento de acesso ao site
  app.post("/api/evento/page-view", async (req, res) => {
    const { pagina, ip, navegador } = req.body;

    await sendToDiscord("Visualização de Página", {
      "📄 Página": pagina || "/",
      "📍 IP": ip || "Desconhecido",
      "🌐 Navegador": navegador || "Desconhecido"
    });

    res.json({ ok: true });
  });

  // ===== FIM WEBHOOK =====

  // Serve static files from dist/public in production
  const staticPath =
    process.env.NODE_ENV === "production"
      ? path.resolve(__dirname, "public")
      : path.resolve(__dirname, "..", "dist", "public");

  app.use(express.static(staticPath));

  // Handle client-side routing - serve index.html for all routes
  app.get("*", (_req, res) => {
    res.sendFile(path.join(staticPath, "index.html"));
  });

  const port = process.env.PORT || 3000;

  server.listen(port, () => {
    console.log(`Server running on http://localhost:${port}/`);
  });
}

startServer().catch(console.error);
