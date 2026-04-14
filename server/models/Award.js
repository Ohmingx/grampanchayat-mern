const mongoose = require('mongoose');

const awardSchema = mongoose.Schema({
    title: { type: String, required: true },
    year: { type: String, required: true },
    description: { type: String, required: true },
    imageUrl: { type: String },
}, {
    timestamps: true,
});

const Award = mongoose.model('Award', awardSchema);
module.exports = Award;
