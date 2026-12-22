// /api/check-dns?subdomain=x → { available }. Solo consulta; create-dns sigue rechazando duplicados.
import { esReservado } from './_reservados.js';

export default async function handler(req, res) {
    const sub = String(req.query?.subdomain ?? '').toLowerCase();
    if (!/^[a-z0-9][a-z0-9-]{1,28}[a-z0-9]$/.test(sub) || esReservado(sub)) {
        return res.status(200).json({ available: false });
    }
    try {
        const r = await fetch(
            `https://api.cloudflare.com/client/v4/zones/${process.env.CLOUDFLARE_ZONE_ID}/dns_records?name=${sub}.tecnosofia.xyz`,
            { headers: { Authorization: `Bearer ${process.env.CLOUDFLARE_API_TOKEN}` } }
        );
        const data = await r.json();
        if (!data.success) throw new Error(data.errors?.[0]?.message);
        return res.status(200).json({ available: data.result.length === 0 });
    } catch (err) {
        console.error('Error en check-dns:', err);
        // Si Cloudflare falla no se bloquea al usuario: el paso final vuelve a validar.
        return res.status(200).json({ available: true });
    }
}
