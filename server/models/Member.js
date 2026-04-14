const mongoose = require('mongoose');

const memberSchema = mongoose.Schema({
    name: { type: String, required: true },
    designation: { type: String, required: true },
    phone: { type: String },
    photoUrl: { type: String },
    termStart: { type: Date },
    termEnd: { type: Date },
}, {
    timestamps: true,
});

const Member = mongoose.model('Member', memberSchema);
module.exports = Member;
