const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    // Google accounts have no password
    required: function () { return !this.googleId; }
  },
  googleId: {
    type: String,
    required: false
  },
  isAdmin: {
    type: Boolean,
    required: false
  }
});

const User = mongoose.model('User', userSchema);

module.exports = User;