const jwt = require('jsonwebtoken');
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRE || '7d' });
};
const generateCSV = (data, fields) => {
  const header = fields.join(',');
  const rows = data.map(item => 
    fields.map(field => {
      let val = field.split('.').reduce((obj, key) => obj?.[key], item);
      if (val instanceof Date) val = val.toISOString();
      if (typeof val === 'string' && val.includes(',')) val = `"${val}"`;
      return val ?? '';
    }).join(',')
  );
  return [header, ...rows].join('\n');
};
const getPagination = (query) => {
  const page = parseInt(query.page) || 1;
  const limit = parseInt(query.limit) || 10;
  const skip = (page - 1) * limit;
  return { page, limit, skip };
};
module.exports = { generateToken, generateCSV, getPagination };
