const NewsletterModel = require("../models/newsletter.model");

const NewsletterService = {
  async subscribe(email) {
    const existing = await NewsletterModel.findByEmail(email);

    if (existing.data) {
      return { error: "Email already exists" };
    }

    const save = await NewsletterModel.create(email);
    return save;
  }
};

module.exports = NewsletterService;
