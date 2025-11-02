import Lead from "../models/leadModel.js";

// ✅ Create Lead
export const createLead = async (req, res) => {
  try {
    const lead = await Lead.create({
      ...req.body,
      createdBy: req.user._id,
    });
    res.status(201).json(lead);
  } catch (error) {
    res.status(500).json({ message: "Failed to create lead", error: error.message });
  }
};

// ✅ Get All Leads (admin-specific)
export const getLeads = async (req, res) => {
  try {
    const leads = await Lead.find({ createdBy: req.user._id });
    res.json(leads);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch leads", error: error.message });
  }
};

// ✅ Get Single Lead by ID
export const getLeadById = async (req, res) => {
  try {
    const lead = await Lead.findOne({ _id: req.params.id, createdBy: req.user._id });
    if (!lead) return res.status(404).json({ message: "Lead not found" });
    res.json(lead);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch lead", error: error.message });
  }
};

// ✅ Update Lead
export const updateLead = async (req, res) => {
  try {
    const lead = await Lead.findOneAndUpdate(
      { _id: req.params.id, createdBy: req.user._id },
      req.body,
      { new: true }
    );
    if (!lead) return res.status(404).json({ message: "Lead not found" });
    res.json({ message: "Lead updated successfully", lead });
  } catch (error) {
    res.status(500).json({ message: "Failed to update lead", error: error.message });
  }
};

// ✅ Delete Lead
export const deleteLead = async (req, res) => {
  try {
    const lead = await Lead.findOneAndDelete({
      _id: req.params.id,
      createdBy: req.user._id,
    });
    if (!lead) return res.status(404).json({ message: "Lead not found" });
    res.json({ message: "Lead deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete lead", error: error.message });
  }
};
