const {onRequest} = require("firebase-functions/v2/https");

// ✅ Hello World
exports.helloWorld = onRequest((req, res) => {
  res.send("Hello bhai 🚀");
});

// ✅ GET with query
exports.greetUser = onRequest((req, res) => {
  const name = req.query.name || "Guest";
  res.send(`Hello, ${name} 👋`);
});
