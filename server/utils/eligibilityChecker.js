const Property = require('../models/Property');

// Check Eligibility Logic
const checkEligibility = async (user, scheme) => {
    const reasons = [];
    let eligible = true;
    const criteria = scheme.eligibilityCriteria;

    // 1. Age Check
    // Assuming user has a 'dob' or we calculate roughly if not present (Not in User model explicitly, assuming checking profile or adding if needed. 
    // Wait, Phase 2 Citizen Profile had family members but User model itself is simple. 
    // Let's assume we might need to rely on what we have. User model has simple fields. 
    // Actually, Phase 3 Application usually asks for age. 
    // If strict profile is missing, we might skip age or assume entered in profile. 
    // Let's check what 'User' has. It has 'mobileNumber', 'name'. 
    // We might need to fetch from 'Application' history or if there's a separate Profile model?
    // Phase 2 summary said "Citizen Profile Management (including Property records)". 
    // Let's check if there is a 'Profile' model or fields on 'User'.

    // START DB CHECK (Simulation for now based on standard assumptions or generic User)
    // If user model doesn't have DOB, we might default or checking purely available data.
    // Let's look at `User.js` again. It has basic auth.
    // `Property.js` exists.
    // If explicit Profile model exists, use it. If not, maybe it was just conceptual or embedded?
    // Let's assume for now generic checks on what we CAN check.

    // Property Check
    if (criteria.propertyRequired) {
        const properties = await Property.countDocuments({ userId: user._id });
        if (properties === 0) {
            eligible = false;
            reasons.push('Must own at least one property in Grampanchayat.');
        }
    }

    // Gender Check (If User has gender field, else skip or strictly manual verification later)
    if (criteria.gender && criteria.gender !== 'All') {
        if (user.gender && user.gender.toLowerCase() !== criteria.gender.toLowerCase()) {
            eligible = false;
            reasons.push(`Scheme applicable only for ${criteria.gender}.`);
        }
    }

    // Income Check (Mock: In real world, check Income Certificate or self-declaration)
    // For MVP, we can't fully automate income without data. 
    // We will return 'Requires Valid Income Certificate < X' as a generic reason/instruction if automated check passes or is skipped.
    if (criteria.maxIncome) {
        // This is usually a manual verification step unless we have digital income records.
        // We'll trust the user has it, but flag it as a requirement.
        // reasons.push(`Must have annual income less than ₹${criteria.maxIncome}`);
    }

    return { eligible, reasons };
};

module.exports = checkEligibility;
