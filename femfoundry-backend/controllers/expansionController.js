import ExpansionRequest from '../models/ExpansionRequest.js';
import Application from '../models/Application.js';
import StartupTeam from '../models/StartupTeam.js';

// Create Expansion Request
export const createExpansionRequest = async (req, res) => {
  try {
    const { startupName, hqCity, targetCity, description, roles } = req.body;
    
    // In a real app we'd get founderId and startupId from Auth token
    const newRequest = new ExpansionRequest({
      startupName,
      hqCity,
      targetCity,
      description,
      roles
    });

    const savedRequest = await newRequest.save();
    res.status(201).json(savedRequest);
  } catch (error) {
    res.status(500).json({ message: "Error creating request", error: error.message });
  }
};

// Get all Expansion Opportunities
export const getExpansionList = async (req, res) => {
  try {
    const requests = await ExpansionRequest.find().sort({ createdAt: -1 });
    res.status(200).json(requests);
  } catch (error) {
    res.status(500).json({ message: "Error fetching requests", error: error.message });
  }
};

// Apply for a Role
export const applyForRole = async (req, res) => {
  try {
    const { requestId, name, city, skills, experience, message } = req.body;
    
    const newApplication = new Application({
      requestId,
      name,
      city,
      skills,
      experience,
      message,
      status: 'pending'
    });

    const savedApp = await newApplication.save();
    res.status(201).json(savedApp);
  } catch (error) {
    res.status(500).json({ message: "Error submitting application", error: error.message });
  }
};

// View Applications (For Founder)
export const getApplicationsForFounder = async (req, res) => {
  try {
    // In a real app, verify req.user.id == founderId of the request
    // Alternatively, just fetch by requestId (we'll fetch by requestId for now since auth is mocked)
    const { requestId } = req.params;
    let query = {};
    if (requestId) query.requestId = requestId;
    
    const applications = await Application.find(query).populate('requestId').sort({ appliedAt: -1 });
    res.status(200).json(applications);
  } catch (error) {
    res.status(500).json({ message: "Error fetching applications", error: error.message });
  }
};

// Accept Applicant
export const acceptApplicant = async (req, res) => {
  try {
    const { applicationId, roleTitle } = req.body; // Assume frontend passes the role they are hired for
    
    const application = await Application.findById(applicationId).populate('requestId');
    if (!application) return res.status(404).json({ message: "Application not found" });

    // 1. Update Application Status
    application.status = 'accepted';
    await application.save();

    // 2. Add to team
    const newMember = new StartupTeam({
      requestId: application.requestId._id,
      startupId: application.requestId.startupId,
      memberId: application.applicantId,
      name: application.name,
      role: roleTitle || "Team Member",
      location: application.city
    });
    
    await newMember.save();

    res.status(200).json({ message: "Applicant accepted", teamMember: newMember });
  } catch (error) {
    res.status(500).json({ message: "Error accepting applicant", error: error.message });
  }
};

// Reject Applicant
export const rejectApplicant = async (req, res) => {
  try {
    const { applicationId } = req.body;
    const application = await Application.findById(applicationId);
    if (!application) return res.status(404).json({ message: "Application not found" });

    application.status = 'rejected';
    await application.save();

    res.status(200).json({ message: "Applicant rejected" });
  } catch (error) {
    res.status(500).json({ message: "Error rejecting applicant", error: error.message });
  }
};

// Get the Team configuration for a Founder
export const getStartupTeam = async (req, res) => {
  try {
     const teams = await StartupTeam.find().sort({ joinedAt: 1 });
     res.status(200).json(teams);
  } catch (error) {
     res.status(500).json({ message: "Error fetching team", error: error.message });
  }
};
