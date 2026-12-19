
const express = require("express");
const Donation = require("../models/Donation");
const { protect, authorizeRoles } = require("../middleware/authMiddleware");

const router = express.Router();

// 1. CREATE DONATION (Donor only)
router.post(
    "/",
    protect,
    authorizeRoles("donor"),
    async (req, res) => {
        try {
            const {
                itemName,
                description,
                category,
                quantity,
                pickupAddress
            } = req.body;

            if (!itemName || !category || !quantity || !pickupAddress) {
                return res.status(400).json({
                    success: false,
                    message: "Please fill all required fields"
                });
            }

            const donation = await Donation.create({
                donor: req.user.id,
                itemName,
                description,
                category,
                quantity,
                pickupAddress
            });

            res.status(201).json({
                success: true,
                message: "Donation submitted successfully!",
                donation
            });

        } catch (error) {
            res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }
);

// 2. VIEW DONOR'S OWN DONATIONS
router.get(
    "/my",
    protect,
    authorizeRoles("donor"),
    async (req, res) => {
        try {
            const donations = await Donation.find({
                donor: req.user.id
            }).sort({ createdAt: -1 });

            res.json({
                success: true,
                donations
            });

        } catch (error) {
            res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }
);

// 3. NGO VIEW ALL DONATIONS
router.get(
    "/",
    protect,
    authorizeRoles("ngo", "admin"),
    async (req, res) => {
        try {
            const donations = await Donation.find()
                .populate("donor", "name email")
                .sort({ createdAt: -1 });

            res.json({
                success: true,
                donations
            });

        } catch (error) {
            res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }
);

// 4. NGO UPDATE DONATION STATUS
router.patch(
    "/:id/status",
    protect,
    authorizeRoles("ngo", "admin"),
    async (req, res) => {
        try {
            const { status } = req.body;

            const allowedStatuses = [
                "Accepted",
                "Picked Up",
                "Delivered",
                "Rejected"
            ];

            if (!allowedStatuses.includes(status)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid donation status"
                });
            }

            const donation = await Donation.findByIdAndUpdate(
                req.params.id,
                { status },
                { new: true, runValidators: true }
            );

            if (!donation) {
                return res.status(404).json({
                    success: false,
                    message: "Donation not found"
                });
            }

            res.json({
                success: true,
                message: "Donation status updated!",
                donation
            });

        } catch (error) {
            res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }
);

module.exports = router;
