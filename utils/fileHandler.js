const fs = require('fs');
const path = require('path');

const DATA_FILE = path.join(__dirname, '..', 'data', 'items.json');

// Ensure data/items.json exists before reading or writing
function ensureDataFile() {
  const dir = path.dirname(DATA_FILE);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, '[]', 'utf8');
  }
}

// Read all items from data/items.json
function getAllItems() {
  ensureDataFile();
  try {
    const rawData = fs.readFileSync(DATA_FILE, 'utf8');
    return JSON.parse(rawData || '[]');
  } catch (error) {
    console.error('Error reading items.json:', error);
    return [];
  }
}

// Write updated items array back to data/items.json
function saveAllItems(items) {
  ensureDataFile();
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(items, null, 2), 'utf8');
    return true;
  } catch (error) {
    console.error('Error writing to items.json:', error);
    return false;
  }
}

// Find one item by its ID
function getItemById(id) {
  const items = getAllItems();
  return items.find((item) => item.id === id) || null;
}

// Add a new lost or found record at the top of the list
function addItem(newItem) {
  const items = getAllItems();
  items.unshift(newItem);
  saveAllItems(items);
  return newItem;
}

// Update an existing item's fields (status, claimant info, etc.)
function updateItem(id, updatedFields) {
  const items = getAllItems();
  const index = items.findIndex((item) => item.id === id);
  if (index === -1) return null;

  items[index] = { ...items[index], ...updatedFields };
  saveAllItems(items);
  return items[index];
}

module.exports = {
  getAllItems,
  saveAllItems,
  getItemById,
  addItem,
  updateItem
};
