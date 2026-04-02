const { nanoid } = require('nanoid');
const Url = require('../models/Url');

const validateUrl = (url) => {
  const urlPattern = /^(https?:\/\/)?([\w\-]+\.)+[\w\-]+(\/[\w\-._~:/?#[\]@!$&'()*+,;=]*)?$/;
  return urlPattern.test(url);
};

exports.shortenUrl = async (req, res) => {
  const { originalUrl } = req.body;

  if (!originalUrl) {
    return res.status(400).json({ error: 'Missing URL' });
  }

  if (!validateUrl(originalUrl)) {
    return res.status(400).json({ error: 'Invalid URL' });
  }

  try {
    const shortId = nanoid(6);
    await Url.create({ shortId, originalUrl });
    const shortUrl = `${process.env.BASE_URL}/${shortId}`;
    res.json({ shortUrl });
  } catch (err) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

exports.redirectUrl = async (req, res) => {
  const { shortId } = req.params;

  try {
    const url = await Url.findOne({ shortId });
    
    if (!url) {
      return res.status(404).json({ error: 'Short URL not found' });
    }

    url.clicks += 1;
    url.lastAccessed = new Date();
    await url.save();

    res.redirect(url.originalUrl);
  } catch (err) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

exports.getAnalytics = async (req, res) => {
  const { shortId } = req.params;

  try {
    const url = await Url.findOne({ shortId });

    if (!url) {
      return res.status(404).json({ error: 'Short URL not found' });
    }

    res.json({
      originalUrl: url.originalUrl,
      clicks: url.clicks,
      createdAt: url.createdAt,
      lastAccessed: url.lastAccessed
    });
  } catch (err) {
    res.status(500).json({ error: 'Internal server error' });
  }
};
