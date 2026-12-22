// Nombres que nadie puede registrar. El guion bajo evita que Vercel lo publique como función.
// Bloqueados aunque vayan combinados con guiones (pagos-seguros, mi-login).
const SENSIBLES = 'login signin logon acceso cuenta cuentas account pago pagos pay payment paypal mercadopago banco bank bbva banamex santander banorte hsbc azteca spei factura sat soporte support ayuda seguridad security secure verificar verificacion verify password clave admin oficial whatsapp telegram facebook instagram google apple microsoft netflix amazon'.split(' ');
// Bloqueados solo tal cual: son del sitio o de sus servicios.
const PROPIOS = 'www mail correo email smtp imap pop ftp ns1 ns2 dns api app web panel dashboard root webhooks hola info contacto tienda store tv catalogo deportes ideas espectro pizarra flota cv blog cdn status test dev demo tecnosofia'.split(' ');

export const esReservado = (nombre) =>
    PROPIOS.includes(nombre) || nombre.split('-').some((parte) => SENSIBLES.includes(parte));
