const express = require("express");
const router = express.Router();
const urlController = require("../controllers/urlController");

// API routes
router.post("/shorturls", urlController.createShortUrl);
router.get("/shorturls/:shortcode", urlController.getShortUrlStats);

// Redirection route (must be last to not interfere with other routes)
router.get("/:shortcode", urlController.redirectToUrl);

module.exports = router;
