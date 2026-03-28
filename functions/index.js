const admin = require("firebase-admin");
admin.initializeApp();

// import files

const hello = require("./src/hello");
const auth = require("./src/auth");
const quotes = require("./src/quotes");
const notification = require("./src/notification");

// export all
exports.helloWorld = hello.helloWorld;
exports.greetUser = hello.greetUser;

exports.verifyToken = auth.verifyToken;

exports.createQuote = quotes.createQuote;
exports.getQuotes = quotes.getQuotes;
exports.updateQuote = quotes.updateQuote;
exports.deleteQuote = quotes.deleteQuote;

exports.sendNotification = notification.sendNotification;
