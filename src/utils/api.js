import axios from 'axios';

const API_KEY = process.env.EXPO_PUBLIC_AFTERSHIP_KEY;
const BASE_URL = 'https://api.aftership.com/v4';

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'aftership-api-key': API_KEY,
    'Content-Type': 'application/json',
  },
});

export const detectAndTrack = async (code) => {
  try {
    // Tenta criar o tracking com auto-detecção
    const createRes = await api.post('/trackings', {
      tracking: { tracking_number: code },
    });

    const tracking = createRes.data.data.tracking;
    return formatTracking(tracking);
  } catch (err) {
    // Se já existe, busca direto
    if (err.response?.data?.meta?.code === 4003) {
      return await getTracking(code);
    }
    throw err;
  }
};

export const getTracking = async (code) => {
  try {
    const slug = await detectSlug(code);
    const res = await api.get(`/trackings/${slug}/${code}`);
    return formatTracking(res.data.data.tracking);
  } catch (err) {
    throw err;
  }
};

const detectSlug = async (code) => {
  try {
    const res = await api.post('/couriers/detect', {
      tracking: { tracking_number: code },
    });
    const couriers = res.data.data.couriers;
    if (couriers && couriers.length > 0) return couriers[0].slug;
    return 'correios';
  } catch {
    return 'correios';
  }
};

const formatTracking = (tracking) => {
  if (!tracking) return null;

  const checkpoints = tracking.checkpoints || [];

  // Separa eventos Brasil x Origem
  const brazilEvents = checkpoints
    .filter(c => c.country_iso3 === 'BRA' || c.slug === 'correios' || !c.country_iso3)
    .map(c => ({
      date: formatDate(c.checkpoint_time),
      status: c.message || c.tag,
      location: [c.city, c.state].filter(Boolean).join(' - ') || c.location || '',
      done: true,
    }));

  const chinaEvents = checkpoints
    .filter(c => c.country_iso3 === 'CHN' || c.country_iso3 === 'HKG')
    .map(c => ({
      date: formatDate(c.checkpoint_time),
      status: c.message || c.tag,
      location: c.city || c.location || 'China',
      done: true,
    }));

  // Se não separou, coloca tudo no Brasil
  const allEvents = checkpoints.map(c => ({
    date: formatDate(c.checkpoint_time),
    status: c.message || c.tag || 'Em processamento',
    location: [c.city, c.state].filter(Boolean).join(' - ') || c.location || '',
    done: true,
  }));

  return {
    code: tracking.tracking_number,
    status: translateStatus(tracking.tag),
    carrier: tracking.slug || 'Desconhecido',
    carrierName: tracking.courier_tracking_link ? tracking.slug : (tracking.slug || 'Correios'),
    estimatedDelivery: tracking.expected_delivery
      ? new Date(tracking.expected_delivery).toLocaleDateString('pt-BR')
      : 'Não informado',
    origin: tracking.origin_country_iso3 || 'CN',
    destination: tracking.destination_country_iso3 || 'BR',
    brazilEvents: brazilEvents.length > 0 ? brazilEvents : allEvents,
    chinaEvents: chinaEvents.length > 0 ? chinaEvents : [],
  };
};

const formatDate = (dateStr) => {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  return d.toLocaleDateString('pt-BR') + ' ' +
    d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
};

const translateStatus = (tag) => {
  const map = {
    Pending: 'Aguardando coleta',
    InTransit: 'Em trânsito',
    OutForDelivery: 'Saiu para entrega',
    AttemptFail: 'Tentativa falhou',
    Delivered: 'Entregue',
    Exception: 'Exceção / Problema',
    Expired: 'Expirado',
    InfoReceived: 'Informação recebida',
  };
  return map[tag] || tag || 'Em processamento';
};
n