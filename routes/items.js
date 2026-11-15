const express = require('express');
const router = express.Router();
const {
  getAllItems,
  getItemById,
  addItem,
  updateItem
} = require('../utils/fileHandler');

// Realistic USIU-Africa campus locations & categories
const CAMPUS_LOCATIONS = [
  'Library (Lillian K. Beam)',
  'Freida Brown Student Center',
  'Chandaria School of Business',
  'Science Complex',
  'School of Humanities & Social Sciences (SHSS)',
  'School of Pharmacy & Health Sciences',
  'Cafeteria / Paul Tiyambe Zeleza Hall',
  'Auditorium',
  'Sports Complex / Gym',
  'Hostels / Residence Halls',
  'Main Gate / Parking Lot',
  'Other Campus Location'
];

const ITEM_CATEGORIES = [
  'Electronics',
  'IDs & Cards (Student ID / National ID)',
  'Academic & Stationery',
  'Bags & Wallets',
  'Keys & Access Cards',
  'Clothing & Accessories',
  'Personal Items',
  'Other'
];

// 1. HOME PAGE - Live campus stats & recent items
router.get('/', (req, res) => {
  const items = getAllItems();

  const stats = {
    total: items.length,
    lostOpen: items.filter((i) => i.type === 'lost' && i.status !== 'returned').length,
    foundOpen: items.filter((i) => i.type === 'found' && i.status !== 'returned').length,
    returned: items.filter((i) => i.status === 'returned').length
  };

  const recentItems = items.slice(0, 6);

  res.render('home', {
    title: 'Home | USIU-Africa Lost & Found',
    activePage: 'home',
    stats,
    recentItems,
    locations: CAMPUS_LOCATIONS,
    categories: ITEM_CATEGORIES
  });
});

// 2. BROWSE & SEARCH ITEMS
router.get('/items', (req, res) => {
  let items = getAllItems();
  const { search = '', type = '', category = '', location = '', status = '' } = req.query;

  if (search.trim()) {
    const q = search.trim().toLowerCase();
    items = items.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q) ||
        item.id.toLowerCase().includes(q)
    );
  }

  if (type) {
    items = items.filter((item) => item.type === type);
  }

  if (category) {
    items = items.filter((item) => item.category === category);
  }

  if (location) {
    items = items.filter((item) => item.location === location);
  }

  if (status) {
    items = items.filter((item) => item.status === status);
  }

  res.render('items', {
    title: 'Browse Items | USIU-Africa Lost & Found',
    activePage: 'items',
    items,
    filters: { search, type, category, location, status },
    locations: CAMPUS_LOCATIONS,
    categories: ITEM_CATEGORIES
  });
});

// 3. REPORT LOST OR FOUND ITEM (FORM VIEW)
router.get('/report', (req, res) => {
  const defaultType = req.query.type === 'found' ? 'found' : 'lost';
  res.render('report', {
    title: 'Report an Item | USIU-Africa Lost & Found',
    activePage: 'report',
    defaultType,
    locations: CAMPUS_LOCATIONS,
    categories: ITEM_CATEGORIES
  });
});

// 4. REPORT LOST OR FOUND ITEM (FORM SUBMISSION)
router.post('/report', (req, res) => {
  const {
    type,
    title,
    category,
    description,
    secretDetail,
    location,
    dateOccurred,
    reporterName,
    usiuId,
    email,
    phone
  } = req.body;

  // Basic server-side validation
  if (!title || !location || !reporterName || !email) {
    return res.status(400).render('report', {
      title: 'Report an Item | USIU-Africa Lost & Found',
      activePage: 'report',
      error: 'Please fill in all required fields.',
      formData: req.body,
      locations: CAMPUS_LOCATIONS,
      categories: ITEM_CATEGORIES
    });
  }

  const today = new Date().toISOString().split('T')[0];
  const newItem = {
    id: `ITEM-${Date.now().toString().slice(-5)}`,
    type: type === 'found' ? 'found' : 'lost',
    title: title.trim(),
    category: category || 'Other',
    description: description.trim(),
    secretDetail: secretDetail ? secretDetail.trim() : 'No hidden detail specified.',
    location,
    dateOccurred: dateOccurred || today,
    dateReported: today,
    status: 'open',
    reporter: {
      name: reporterName.trim(),
      usiuId: usiuId ? usiuId.trim() : 'N/A',
      email: email.trim(),
      phone: phone ? phone.trim() : 'N/A'
    },
    claimant: null
  };

  addItem(newItem);
  res.redirect(`/items/${newItem.id}?created=1`);
});

// 5. SINGLE ITEM DETAIL & SAFE CLAIM VIEW
router.get('/items/:id', (req, res) => {
  const item = getItemById(req.params.id);
  if (!item) {
    return res.status(404).redirect('/items');
  }

  res.render('item-detail', {
    title: `${item.title} | USIU-Africa Lost & Found`,
    activePage: 'items',
    item,
    created: req.query.created === '1',
    claimed: req.query.claimed === '1',
    returned: req.query.returned === '1'
  });
});

// 6. SUBMIT CLAIM / FOUND NOTICE (OPTION A SAFE VERIFICATION)
router.post('/items/:id/claim', (req, res) => {
  const item = getItemById(req.params.id);
  if (!item) {
    return res.status(404).redirect('/items');
  }

  const { claimantName, claimantUsiuId, claimantEmail, claimantPhone, verificationNote } = req.body;
  const today = new Date().toISOString().split('T')[0];

  updateItem(item.id, {
    status: 'pending_claim',
    claimant: {
      name: claimantName.trim(),
      usiuId: claimantUsiuId.trim(),
      email: claimantEmail.trim(),
      phone: claimantPhone.trim(),
      verificationNote: verificationNote.trim(),
      dateClaimed: today
    }
  });

  res.redirect(`/items/${item.id}?claimed=1`);
});

// 7. CONFIRM ITEM HAS BEEN SAFELY RETURNED
router.post('/items/:id/return', (req, res) => {
  const item = getItemById(req.params.id);
  if (!item) {
    return res.status(404).redirect('/items');
  }

  updateItem(item.id, { status: 'returned' });
  res.redirect(`/items/${item.id}?returned=1`);
});

module.exports = router;
