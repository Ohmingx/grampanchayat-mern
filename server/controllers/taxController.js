const TaxRate = require('../models/TaxRate');
const TaxAssessment = require('../models/TaxAssessment');
const TaxPayment = require('../models/TaxPayment');
const Property = require('../models/Property');

// Set Tax Rate (Admin)
const setTaxRate = async (req, res) => {
    try {
        const { taxType, propertyType, ratePerUnit, unit, effectiveYear } = req.body;

        let rate = await TaxRate.findOne({ taxType, propertyType, effectiveYear });

        if (rate) {
            rate.ratePerUnit = ratePerUnit;
            rate.unit = unit;
            await rate.save();
        } else {
            rate = await TaxRate.create({ taxType, propertyType, ratePerUnit, unit, effectiveYear });
        }
        res.json(rate);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get Tax Rates
const getTaxRates = async (req, res) => {
    try {
        const rates = await TaxRate.find({ effectiveYear: req.query.year || new Date().getFullYear() });
        res.json(rates);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Generate Assessments (Admin)
const generateAssessments = async (req, res) => {
    try {
        const { year } = req.body; // e.g., 2026
        // 1. Fetch properties
        const properties = await Property.find({}).populate('userId');
        // 2. Fetch rates for that year
        const rates = await TaxRate.find({ effectiveYear: year });

        let count = 0;

        for (const prop of properties) {
            // Find applicable rate
            const rate = rates.find(r => r.propertyType.toLowerCase() === prop.propertyType.toLowerCase() && r.taxType === 'property');

            if (rate) {
                let amount = 0;
                if (rate.unit === 'sq_ft') {
                    amount = (prop.size || 0) * rate.ratePerUnit;
                } else {
                    amount = rate.ratePerUnit;
                }

                // Avoid duplicates
                const exists = await TaxAssessment.findOne({ propertyId: prop._id, assessmentYear: year, taxType: 'property' });

                if (!exists) {
                    await TaxAssessment.create({
                        userId: prop.userId,
                        propertyId: prop._id,
                        ownerName: prop.ownerName,
                        taxType: 'property',
                        assessmentYear: year,
                        amount: Math.ceil(amount),
                        dueDate: new Date(`${year}-03-31`)
                    });
                    count++;
                }
            }
        }
        res.json({ message: `Generated ${count} assessments for ${year}` });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
};

// Get My Taxes (Citizen)
const getMyTaxes = async (req, res) => {
    try {
        const taxes = await TaxAssessment.find({ userId: req.user._id }).sort({ assessmentYear: -1 });
        res.json(taxes);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get Pending Taxes (Staff/Admin)
const getPendingTaxes = async (req, res) => {
    try {
        const taxes = await TaxAssessment.find({ status: 'unpaid' }).populate('userId', 'name mobileNumber');
        res.json(taxes);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Pay Tax
const payTax = async (req, res) => {
    try {
        const { assessmentId, paymentMode, transactionId } = req.body;
        const assessment = await TaxAssessment.findById(assessmentId);

        if (!assessment) return res.status(404).json({ message: 'Assessment not found' });
        if (assessment.status === 'paid') return res.status(400).json({ message: 'Already Paid' });

        // Ensure citizen pays their own, unless staff
        if (req.user.role === 'citizen' && assessment.userId.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'Not authorized' });
        }

        // Generate Receipt No
        const receiptNumber = `RCPT/${new Date().getFullYear()}/${Math.floor(10000 + Math.random() * 90000)}`;

        const payment = await TaxPayment.create({
            assessmentId,
            userId: req.user._id, // Payer (could be staff collecting)
            amountPaid: assessment.amount,
            paymentMode,
            transactionId: transactionId || `CASH-${Date.now()}`,
            receiptNumber,
            collectedBy: req.user.role === 'staff' ? req.user._id : null
        });

        assessment.status = 'paid';
        await assessment.save();

        res.json({ message: 'Payment Successful', receipt: payment });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get Revenue Report
const getRevenueReport = async (req, res) => {
    try {
        const payments = await TaxPayment.find({}).populate('assessmentId');
        const assessments = await TaxAssessment.find({});

        const totalRevenue = payments.reduce((acc, curr) => acc + curr.amountPaid, 0);
        const totalPending = assessments.filter(a => a.status === 'unpaid').reduce((acc, curr) => acc + curr.amount, 0);

        res.json({ totalRevenue, totalPending, totalTransactions: payments.length });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { setTaxRate, getTaxRates, generateAssessments, getMyTaxes, getPendingTaxes, payTax, getRevenueReport };
