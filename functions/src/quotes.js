const admin = require("firebase-admin");
const {onRequest} = require("firebase-functions/v2/https");
const {withAuth} = require("./utils");

// ✅ POST: Create Quote
exports.createQuote = onRequest(withAuth(async (req, res) => {
  try {
    // 🔒 Only allow POST
    if (req.method !== "POST") {
      return res.status(405).json({
        error: "Method Not Allowed",
      });
    }

    const {text, author} = req.body || {};

    if (!text || !author) {
      return res.status(400).json({
        error: "Text and Author are required",
      });
    }

    const docRef = await admin.firestore().collection("quotes").add({
      text,
      author,
      createdAt: new Date(),
    });

    return res.json({
      message: "Quote saved in DB ✅",
      id: docRef.id,
    });
  } catch (error) {
    return res.status(500).json({
      error: error.message,
    });
  }
}));

// ✅ GET: Fetch Quotes
exports.getQuotes = onRequest(async (req, res) => {
  try {
    const snapshot = await admin.firestore()
        .collection("quotes")
        .orderBy("createdAt", "desc")
        .get();

    const quotes = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    res.json({
      success: true,
      count: quotes.length,
      data: quotes,
    });
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
});

// ✅ UPDATE: Update Quote
exports.updateQuote = onRequest(async (req, res) =>{
  try {
    if (req.method !== "PUT" && req.method !== "PATCH") {
      return res.status(405).json({
        error: "Method Not Allowed",
      });
    }

    const id = req.query.id;
    const {text, author} = req.body || {};

    if (!id) {
      return res.status(400).json({
        error: "Quote ID required",
      });
    }

    if (!text && !author) {
      return res.status(400).json({
        error: "At least one field (text or author) required",
      });
    }

    const updateData = {
      ...(text && {text}),
      ...(author && {author}),
      updatedAt: new Date(),
    };

    await admin.firestore().collection("quotes").doc(id).update(updateData);

    return res.json({
      message: "Quote updated successfully ✏️",
      id,
      updateData,
    });
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
});

// ✅ DELETE: Delete Quote
exports.deleteQuote = onRequest(async (req, res) => {
  try {
    // 🔒 Only DELETE method allow
    if (req.method !== "DELETE") {
      return res.status(405).json({
        error: "Method Not Allowed",
      });
    }

    const id = req.query.id;

    if (!id) {
      return res.status(400).json({
        error: "Quote ID required",
      });
    }

    await admin.firestore().collection("quotes").doc(id).delete();

    return res.json({
      message: "Quote deleted successfully 🗑️",
    });
  } catch (error) {
    return res.status(500).json({
      error: error.message,
    });
  }
});
