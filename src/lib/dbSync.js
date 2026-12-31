import { supabase } from './supabase';

// Row <-> AppState mappers
const mapAdmin = (r) => ({ id: r.id, name: r.name, username: r.username, password: r.password });
const toAdminRow = (a) => ({ id: a.id, name: a.name, username: a.username, password: a.password });

const mapSettings = (r) => ({
  bankIban: r.bank_iban || '',
  bankName: r.bank_name || '',
  bankAccountHolder: r.bank_account_holder || '',
});

const mapCompany = (r) => ({
  id: r.id,
  name: r.name,
  taxOffice: r.tax_office || '',
  taxNumber: r.tax_number || '',
  plan: r.plan || 'monthly',
  planExpiry: r.plan_expiry,
  status: r.status || 'active',
  ownerEmail: r.owner_email,
  ownerPassword: r.owner_password,
});
const toCompanyRow = (c) => ({
  id: c.id,
  name: c.name,
  tax_office: c.taxOffice || '',
  tax_number: c.taxNumber || '',
  plan: c.plan || 'monthly',
  plan_expiry: c.planExpiry,
  status: c.status || 'active',
  owner_email: c.ownerEmail,
  owner_password: c.ownerPassword,
});

const mapPayment = (r) => ({
  id: Number(r.id),
  companyId: r.company_id,
  plan: r.plan,
  method: r.method || 'bank',
  status: r.status || 'pending',
  date: r.date,
});
const toPaymentRow = (p) => ({
  id: Number(p.id),
  company_id: p.companyId,
  plan: p.plan,
  method: p.method || 'bank',
  status: p.status || 'pending',
  date: p.date,
});

const mapUnit = (r) => ({
  id: Number(r.id),
  companyId: r.company_id,
  name: r.name,
  managerId: r.manager_id || null,
});
const toUnitRow = (u) => ({
  id: Number(u.id),
  company_id: u.companyId,
  name: u.name,
  manager_id: u.managerId || null,
});

const mapPersonnel = (r) => ({
  id: r.id,
  companyId: r.company_id,
  unitId: r.unit_id != null ? Number(r.unit_id) : null,
  name: r.name,
  username: r.username,
  password: r.password,
  status: r.status || 'active',
});
const toPersonnelRow = (p) => ({
  id: p.id,
  company_id: p.companyId || null,
  unit_id: p.unitId != null ? Number(p.unitId) : null,
  name: p.name,
  username: p.username,
  password: p.password,
  status: p.status || 'active',
});

const mapProduct = (r) => ({
  id: Number(r.id),
  companyId: r.company_id,
  unitId: r.unit_id != null ? Number(r.unit_id) : null,
  name: r.name,
  category: r.category || '',
  stock: Number(r.stock) || 0,
  minStock: Number(r.min_stock) || 0,
});
const toProductRow = (p) => ({
  id: Number(p.id),
  company_id: p.companyId,
  unit_id: p.unitId != null ? Number(p.unitId) : null,
  name: p.name,
  category: p.category || '',
  stock: Number(p.stock) || 0,
  min_stock: Number(p.minStock) || 0,
});

const mapMovement = (r) => ({
  id: Number(r.id),
  productId: r.product_id != null ? Number(r.product_id) : null,
  type: r.type,
  quantity: Number(r.quantity) || 0,
  personnelId: r.personnel_id || null,
  note: r.note || '',
  date: r.date,
});
const toMovementRow = (m) => ({
  id: Number(m.id),
  product_id: m.productId != null ? Number(m.productId) : null,
  type: m.type,
  quantity: Number(m.quantity) || 0,
  personnel_id: m.personnelId || null,
  note: m.note || '',
  date: m.date,
});

const mapLog = (r) => ({
  id: Number(r.id),
  type: r.type || 'info',
  title: r.title,
  body: r.body || '',
  date: r.date,
});
const toLogRow = (l) => ({
  id: Number(l.id),
  type: l.type || 'info',
  title: l.title,
  body: l.body || '',
  date: l.date,
});

const mapNotification = (r) => ({
  id: Number(r.id),
  userId: r.user_id || null,
  productId: r.product_id != null ? Number(r.product_id) : null,
  title: r.title,
  body: r.body,
  read: Boolean(r.read),
  date: r.date,
});
const toNotificationRow = (n) => ({
  id: Number(n.id),
  user_id: n.userId || null,
  product_id: n.productId != null ? Number(n.productId) : null,
  title: n.title,
  body: n.body,
  read: Boolean(n.read),
  date: n.date,
});

const mapTicket = (r) => ({
  id: Number(r.id),
  companyId: r.company_id,
  ownerName: r.owner_name,
  title: r.title,
  status: r.status || 'open',
  date: r.date,
  messages: Array.isArray(r.messages) ? r.messages : [],
});
const toTicketRow = (t) => ({
  id: Number(t.id),
  company_id: t.companyId || null,
  owner_name: t.ownerName,
  title: t.title,
  status: t.status || 'open',
  date: t.date,
  messages: Array.isArray(t.messages) ? t.messages : [],
});

export async function loadAllFromSupabase() {
  const [
    adminsRes,
    settingsRes,
    companiesRes,
    paymentsRes,
    unitsRes,
    personnelRes,
    productsRes,
    movementsRes,
    logsRes,
    notifsRes,
    ticketsRes,
  ] = await Promise.all([
    supabase.from('super_admins').select('*'),
    supabase.from('system_settings').select('*').eq('id', 1).maybeSingle(),
    supabase.from('companies').select('*'),
    supabase.from('payment_requests').select('*').order('id', { ascending: false }),
    supabase.from('units').select('*'),
    supabase.from('personnel').select('*'),
    supabase.from('products').select('*'),
    supabase.from('stock_movements').select('*').order('id', { ascending: false }),
    supabase.from('system_logs').select('*').order('id', { ascending: false }),
    supabase.from('notifications').select('*').order('id', { ascending: false }),
    supabase.from('support_tickets').select('*').order('id', { ascending: false }),
  ]);

  const firstError = [
    adminsRes, settingsRes, companiesRes, paymentsRes, unitsRes,
    personnelRes, productsRes, movementsRes, logsRes, notifsRes, ticketsRes,
  ].find(r => r.error)?.error;

  if (firstError) {
    throw firstError;
  }

  return {
    superAdmins: (adminsRes.data || []).map(mapAdmin),
    ...(settingsRes.data ? { systemSettings: mapSettings(settingsRes.data) } : {}),
    companies: (companiesRes.data || []).map(mapCompany),
    paymentRequests: (paymentsRes.data || []).map(mapPayment),
    units: (unitsRes.data || []).map(mapUnit),
    personnel: (personnelRes.data || []).map(mapPersonnel),
    products: (productsRes.data || []).map(mapProduct),
    stockMovements: (movementsRes.data || []).map(mapMovement),
    systemLogs: (logsRes.data || []).map(mapLog),
    notifications: (notifsRes.data || []).map(mapNotification),
    supportTickets: (ticketsRes.data || []).map(mapTicket),
  };
}

export async function syncActionToSupabase(action, nextState) {
  try {
    switch (action.type) {
      case 'ADD_SUPER_ADMIN': {
        const item = nextState.superAdmins[nextState.superAdmins.length - 1];
        if (item) await supabase.from('super_admins').upsert(toAdminRow(item));
        break;
      }
      case 'UPDATE_SUPER_ADMIN': {
        const item = nextState.superAdmins.find(a => a.id === action.payload.id);
        if (item) await supabase.from('super_admins').upsert(toAdminRow(item));
        break;
      }
      case 'UPDATE_SYSTEM_SETTINGS': {
        await supabase.from('system_settings').upsert({
          id: 1,
          bank_iban: nextState.systemSettings.bankIban || '',
          bank_name: nextState.systemSettings.bankName || '',
          bank_account_holder: nextState.systemSettings.bankAccountHolder || '',
        });
        break;
      }
      case 'ADD_COMPANY': {
        const item = nextState.companies[nextState.companies.length - 1];
        if (item) await supabase.from('companies').upsert(toCompanyRow(item));
        break;
      }
      case 'UPDATE_COMPANY':
      case 'TOGGLE_COMPANY_STATUS':
      case 'RESET_OWNER_PASSWORD': {
        const cid = typeof action.payload === 'string' ? action.payload : action.payload?.id;
        const item = nextState.companies.find(c => c.id === cid);
        if (item) await supabase.from('companies').upsert(toCompanyRow(item));
        break;
      }
      case 'CREATE_PAYMENT_REQUEST': {
        const item = nextState.paymentRequests[nextState.paymentRequests.length - 1];
        if (item) await supabase.from('payment_requests').upsert(toPaymentRow(item));
        break;
      }
      case 'APPROVE_PAYMENT': {
        await supabase.from('payment_requests').delete().eq('id', Number(action.payload));
        const compIds = nextState.companies.map(toCompanyRow);
        if (compIds.length) await supabase.from('companies').upsert(compIds);
        const latestLog = nextState.systemLogs[0];
        if (latestLog) await supabase.from('system_logs').upsert(toLogRow(latestLog));
        break;
      }
      case 'ADD_UNIT': {
        const item = nextState.units[nextState.units.length - 1];
        if (item) await supabase.from('units').upsert(toUnitRow(item));
        break;
      }
      case 'UPDATE_UNIT_MANAGER': {
        const item = nextState.units.find(u => u.id === action.payload.unitId);
        if (item) await supabase.from('units').upsert(toUnitRow(item));
        break;
      }
      case 'ADD_PERSONNEL': {
        const item = nextState.personnel[nextState.personnel.length - 1];
        if (item) await supabase.from('personnel').upsert(toPersonnelRow(item));
        break;
      }
      case 'DELETE_PERSONNEL': {
        await supabase.from('personnel').delete().eq('id', action.payload);
        break;
      }
      case 'DELETE_ACCOUNT': {
        const { role, id, companyId } = action.payload || {};
        if (role === 'owner') {
          const targetCompanyId = companyId || id;
          if (targetCompanyId) {
            await supabase.from('products').delete().eq('company_id', targetCompanyId);
            await supabase.from('personnel').delete().eq('company_id', targetCompanyId);
            await supabase.from('units').delete().eq('company_id', targetCompanyId);
            await supabase.from('payment_requests').delete().eq('company_id', targetCompanyId);
            await supabase.from('support_tickets').delete().eq('company_id', targetCompanyId);
            await supabase.from('companies').delete().eq('id', targetCompanyId);
          }
        } else if (id) {
          await supabase.from('personnel').delete().eq('id', id);
        }
        break;
      }
      case 'RESET_PERSONNEL_PASSWORD': {
        const item = nextState.personnel.find(p => p.id === action.payload);
        if (item) await supabase.from('personnel').upsert(toPersonnelRow(item));
        break;
      }
      case 'UPDATE_USER_PASSWORD': {
        const { role, id } = action.payload;
        if (role === 'owner') {
          const item = nextState.companies.find(c => c.id === id);
          if (item) await supabase.from('companies').upsert(toCompanyRow(item));
        } else {
          const item = nextState.personnel.find(p => p.id === id);
          if (item) await supabase.from('personnel').upsert(toPersonnelRow(item));
        }
        break;
      }
      case 'ADD_PRODUCT': {
        const item = nextState.products[nextState.products.length - 1];
        if (item) await supabase.from('products').upsert(toProductRow(item));
        const latestMove = nextState.stockMovements[0];
        if (latestMove && item && latestMove.productId === item.id) {
          await supabase.from('stock_movements').upsert(toMovementRow(latestMove));
        }
        break;
      }
      case 'DELETE_PRODUCT': {
        const pid = typeof action.payload === 'object' ? action.payload.id : action.payload;
        await supabase.from('products').delete().eq('id', Number(pid));
        break;
      }
      case 'ADJUST_STOCK': {
        const prod = nextState.products.find(p => p.id === action.payload.productId);
        if (prod) await supabase.from('products').upsert(toProductRow(prod));
        const move = nextState.stockMovements[0];
        if (move) await supabase.from('stock_movements').upsert(toMovementRow(move));
        const notif = nextState.notifications[0];
        if (notif && notif.productId === action.payload.productId) {
          await supabase.from('notifications').upsert(toNotificationRow(notif));
        }
        break;
      }
      case 'CREATE_TICKET': {
        const item = nextState.supportTickets[0];
        if (item) await supabase.from('support_tickets').upsert(toTicketRow(item));
        break;
      }
      case 'REPLY_TICKET': {
        const item = nextState.supportTickets.find(t => t.id === action.payload.ticketId);
        if (item) await supabase.from('support_tickets').upsert(toTicketRow(item));
        break;
      }
      case 'CLOSE_TICKET': {
        const item = nextState.supportTickets.find(t => t.id === action.payload);
        if (item) await supabase.from('support_tickets').upsert(toTicketRow(item));
        break;
      }
      default:
        break;
    }
  } catch (err) {
    console.warn('Supabase sync error:', err?.message || err);
  }
}
