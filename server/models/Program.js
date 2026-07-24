const mongoose = require('mongoose');

const ProgramSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 100,
    },
    description: {
      type: String,
      required: true,
      trim: true,
      minlength: 20,
      maxlength: 2000,
    },
    imageUrl: {
      type: String,
      required: true,
      trim: true,
      default: '',
      validate: {
        validator: function (v) {
          // Simple image URL validation (.jpg/.png/.jpeg)
          return /^https?:\/\/.+\.(jpg|jpeg|png|webp)$/i.test(v);
        },
        message: 'Invalid image URL.'
      }
    }
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Program', ProgramSchema);