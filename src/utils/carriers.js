export const identifyCarrier = (code) => {
  code = code.trim().toUpperCase();

  // Correios Brasil
  if (/^[A-Z]{2}\d{9}BR$/.test(code)) {
    return {
      brazil: { name: 'Correios', code: 'correios', country: 'BR' },
      china: detectChinaCarrier(code),
    };
  }

  // Shopee / Shopee Express
  if (/^SPX[A-Z0-9]{10,}$/.test(code) || /^\d{18,22}$/.test(code)) {
    return {
      brazil: { name: 'Correios', code: 'correios', country: 'BR' },
      china: { name: 'Shopee Express', code: 'shopee', country: 'CN' },
    };
  }

  // AliExpress / Cainiao
  if (/^LP\d{13,18}$/.test(code) || /^CNJP\d{10,}$/.test(code)) {
    return {
      brazil: { name: 'Correios', code: 'correios', country: 'BR' },
      china: { name: 'Cainiao / AliExpress', code: 'cainiao', country: 'CN' },
    };
  }

  // SHEIN / Roadbull
  if (/^SHEIN[A-Z0-9]{6,}$/.test(code) || /^RB[A-Z0-9]{10,}$/.test(code)) {
    return {
      brazil: { name: 'Correios', code: 'correios', country: 'BR' },
      china: { name: 'SHEIN Logistics', code: 'shein', country: 'CN' },
    };
  }

  // Sequência numérica longa (Shopee/genérico)
  if (/^\d{15,22}$/.test(code)) {
    return {
      brazil: { name: 'Correios', code: 'correios', country: 'BR' },
      china: { name: 'Shopee Express', code: 'shopee', country: 'CN' },
    };
  }

  // Código desconhecido mas parece internacional
  if (code.length >= 10) {
    return {
      brazil: { name: 'Correios', code: 'correios', country: 'BR' },
      china: { name: 'China Post / EMS', code: 'chinapost', country: 'CN' },
    };
  }

  return null;
};

const detectChinaCarrier = (code) => {
  const prefix = code.substring(0, 2);
  const map = {
    EE: { name: 'EMS China', code: 'ems' },
    EM: { name: 'EMS China', code: 'ems' },
    CP: { name: 'China Post', code: 'chinapost' },
    RP: { name: 'China Post', code: 'chinapost' },
    RR: { name: 'China Post Registered', code: 'chinapost' },
    UE: { name: 'UBI Smart Parcel', code: 'ubi' },
    LX: { name: 'Yanwen', code: 'yanwen' },
    LP: { name: 'Cainiao / AliExpress', code: 'cainiao' },
    AA: { name: 'China Post ePacket', code: 'epacket' },
    AE: { name: 'China Post ePacket', code: 'epacket' },
  };
  return map[prefix] || { name: 'China Post', code: 'chinapost', country: 'CN' };
};

export const getMockTracking = (code, carrier) => {
  const now = new Date();
  const day = (d) => {
    const dt = new Date(now);
    dt.setDate(dt.getDate() - d);
    return dt.toLocaleDateString('pt-BR') + ' ' +
      dt.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  };

  const brazilEvents = [
    { date: day(0), status: 'Objeto entregue ao destinatário', location: 'São Paulo - SP', done: true },
    { date: day(1), status: 'Objeto saiu para entrega', location: 'São Paulo - SP', done: true },
    { date: day(2), status: 'Objeto em transferência para unidade de entrega', location: 'Centro de Distribuição - São Paulo', done: true },
    { date: day(4), status: 'Liberado pela Receita Federal', location: 'Curitiba - PR', done: true },
    { date: day(6), status: 'Chegada ao Brasil - Fiscalização aduaneira', location: 'Curitiba - PR', done: true },
  ];

  const chinaEvents = [
    { date: day(8), status: 'Partiu em voo internacional', location: 'Guangzhou International Airport', done: true },
    { date: day(9), status: 'Processado no centro de exportação', location: 'Guangzhou, China', done: true },
    { date: day(10), status: 'Coletado pelo transportador', location: 'Shenzhen, China', done: true },
    { date: day(11), status: 'Pedido confirmado e em separação', location: 'Warehouse - Shenzhen', done: true },
  ];

  return {
    code,
    status: 'Entregue',
    estimatedDelivery: day(0).split(' ')[0],
    route: 'Guangzhou, China → São Paulo, Brasil',
    brazilEvents,
    chinaEvents,
  };
};
