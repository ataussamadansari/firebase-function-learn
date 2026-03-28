const {onRequest} = require("firebase-functions/v2/https");
const admin = require("firebase-admin");

exports.sendNotification = onRequest(async (req, res) => {
  try {
    const {token, title, body} = req.body;

    await admin.messaging().send({
      token,
      notification: {title, body},
    });

    res.json({message: "Notification sent 🔔"});
  } catch (e) {
    res.status(500).json({error: e.message});
  }
});
