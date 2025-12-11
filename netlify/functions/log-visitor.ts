import { Handler } from "@netlify/functions";
import axios from "axios";

// O URL do webhook do Discord fornecido pelo usuário
const DISCORD_WEBHOOK_URL = "https://canary.discord.com/api/webhooks/1448098643424051252/y0G7wHJPTNQTogbsWKQn4TdSa_QUoONvogsQj4CaLYSeR4fCAuyKMZfMVaQOrlrFBgWn";

// Em um ambiente de produção, esta lógica de IP único DEVE ser substituída por um banco de dados
// (como Upstash Redis, FaunaDB, ou outro serviço de persistência)
// para garantir que o estado seja mantido entre as invocações da função serverless.
// Para fins de demonstração e implementação no sandbox, usaremos um Set em memória,
// que NÃO persistirá em um ambiente real de Netlify Functions.
// O usuário será avisado sobre isso na entrega final.
const loggedIPs = new Set<string>();

const handler: Handler = async (event, context) => {
  // 1. Obter informações do visitante
  const ip = event.headers["x-nf-client-connection-ip"] || "IP Desconhecido";
  const userAgent = event.headers["user-agent"] || "Browser Desconhecido";
  
  let email = "Não Fornecido";
  if (event.body) {
    try {
      const data = JSON.parse(event.body);
      email = data.email || "Não Fornecido";
    } catch (e) {
      console.error("Erro ao parsear o corpo da requisição:", e);
    }
  }

  // 2. Lógica de verificação de IP único (Simulação)
  // **ATENÇÃO**: Esta lógica é apenas para demonstração. Em produção, use um banco de dados persistente.
  if (loggedIPs.has(ip)) {
    console.log(`IP ${ip} já registrado. Ignorando.`);
    return {
      statusCode: 200,
      body: JSON.stringify({ message: "Visitante já registrado." }),
    };
  }
  
  loggedIPs.add(ip); // Adiciona o IP ao Set (apenas para simulação)

  // 3. Formatação do Webhook do Discord
  const embed = {
    title: "✨ Novo Visitante no Site Potion Log ✨",
    description: `Um novo usuário acessou o site.`,
    color: 3447003, // Cor azul Discord
    fields: [
      {
        name: "🌐 IP do Visitante",
        value: `\`${ip}\``,
        inline: true,
      },
      {
        name: "📧 E-mail (Se Fornecido)",
        value: `\`${email}\``,
        inline: true,
      },
      {
        name: "💻 Browser/User Agent",
        value: `\`${userAgent}\``,
        inline: false,
      },
      {
        name: "⏰ Horário do Acesso",
        value: new Date().toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" }),
        inline: false,
      },
    ],
    footer: {
      text: "Sistema de Log Automático",
      icon_url: "https://i.imgur.com/wSTFkRM.png", // Exemplo de ícone
    },
  };

  const payload = {
    username: "Potion Log Bot",
    avatar_url: "https://i.imgur.com/wSTFkRM.png", // Exemplo de avatar
    embeds: [embed],
  };

  // 4. Envio do Webhook
  try {
    await axios.post(DISCORD_WEBHOOK_URL, payload);
    console.log("Webhook do Discord enviado com sucesso.");
    
    return {
      statusCode: 200,
      body: JSON.stringify({ message: "Visitante logado e webhook enviado." }),
    };
  } catch (error) {
    console.error("Erro ao enviar o webhook do Discord:", error);
    
    return {
      statusCode: 500,
      body: JSON.stringify({ message: "Erro ao processar o log do visitante." }),
    };
  }
};

export { handler };
