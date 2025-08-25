import NewsLetter from '../models/NewsLetter.js'

export const subscribeNewsletter = async (req, res) => {
  const { email } = req.body;

  if (!email) return res.status(400).json({ message: "Email is required" });

  try {
    const existing = await NewsLetter.findOne({ email });
    if (existing) return res.status(400).json({ message: "Email already subscribed" });

    const newSubscriber = await NewsLetter.create({ email });
    res.status(201).json({ message: "Subscribed successfully", subscriber: newSubscriber });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
