const ContactModel = require("../models/contact.model");

const ContactService = {
  async submit(payload) {
    return ContactModel.create(payload);
  }
};

module.exports = ContactService;
