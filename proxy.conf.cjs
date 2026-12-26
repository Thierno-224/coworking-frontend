const target = process.env.COWORKING_API_TARGET || 'http://127.0.0.1:8080';
module.exports = {
  '/api/**': { target },
  '/uploads/rooms/**': { target },
};
