export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método no permitido' });
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    return res.status(500).json({ ok: false, error: 'Faltan variables de entorno' });
  }

  try {
    const { pareja, ultimaAccion } = req.body || {};
    const texto = [
      `💌 Nueva respuesta — ${pareja || 'Regalo'}`,
      `• Sección: ${ultimaAccion?.type || 'Interacción'}`,
      `• Acción: ${ultimaAccion?.detail || ''}`,
      `• Hora: ${ultimaAccion?.time || ''}`
    ].join('\n');

    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: texto
      })
    });

    if (!response.ok) {
      const errText = await response.text();
      return res.status(500).json({ ok: false, error: errText });
    }

    return res.status(200).json({ ok: true });
  } catch (err) {
    return res.status(500).json({ ok: false, error: err.message });
  }
}