const CitizenProfile = require('../models/CitizenProfile');
const FamilyMember = require('../models/FamilyMember');
const Property = require('../models/Property');
const CitizenDocument = require('../models/CitizenDocument');
const fs = require('fs');
const path = require('path');

// --- Profile ---
const getProfile = async (req, res) => {
    try {
        const profile = await CitizenProfile.findOne({ userId: req.user._id });
        if (profile) {
            res.json(profile);
        } else {
            res.status(404).json({ message: 'Profile not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const upsertProfile = async (req, res) => {
    try {
        const { gender, dateOfBirth, address, village, taluka, district, state, pincode } = req.body;

        const profile = await CitizenProfile.findOneAndUpdate(
            { userId: req.user._id },
            {
                userId: req.user._id,
                gender,
                dateOfBirth,
                address,
                village,
                taluka,
                district,
                state,
                pincode
            },
            { new: true, upsert: true }
        );
        res.json(profile);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// --- Family ---
const getFamily = async (req, res) => {
    try {
        const family = await FamilyMember.find({ userId: req.user._id });
        res.json(family);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const addFamilyMember = async (req, res) => {
    try {
        const { name, relation, dateOfBirth, aadhaarNumber } = req.body;
        const member = await FamilyMember.create({
            userId: req.user._id,
            name,
            relation,
            dateOfBirth,
            aadhaarNumber
        });
        res.status(201).json(member);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const deleteFamilyMember = async (req, res) => {
    try {
        const member = await FamilyMember.findOne({ _id: req.params.id, userId: req.user._id });
        if (member) {
            await member.deleteOne();
            res.json({ message: 'Family member removed' });
        } else {
            res.status(404).json({ message: 'Family member not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// --- Property ---
const getProperties = async (req, res) => {
    try {
        const properties = await Property.find({ userId: req.user._id });
        res.json(properties);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const addProperty = async (req, res) => {
    try {
        const { propertyType, propertyNumber, area, ownershipType, address } = req.body;
        const property = await Property.create({
            userId: req.user._id,
            propertyType,
            propertyNumber,
            area,
            ownershipType,
            address
        });
        res.status(201).json(property);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const deleteProperty = async (req, res) => {
    try {
        const property = await Property.findOne({ _id: req.params.id, userId: req.user._id });
        if (property) {
            await property.deleteOne();
            res.json({ message: 'Property removed' });
        } else {
            res.status(404).json({ message: 'Property not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// --- Documents ---
const getDocuments = async (req, res) => {
    try {
        const documents = await CitizenDocument.find({ userId: req.user._id });
        res.json(documents);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const uploadDocument = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'No file uploaded' });
        }
        const { documentType } = req.body;

        const document = await CitizenDocument.create({
            userId: req.user._id,
            documentType,
            fileUrl: `/uploads/citizen-documents/${req.file.filename}`
        });
        res.status(201).json(document);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getProfile,
    upsertProfile,
    getFamily,
    addFamilyMember,
    deleteFamilyMember,
    getProperties,
    addProperty,
    deleteProperty,
    getDocuments,
    uploadDocument
};
