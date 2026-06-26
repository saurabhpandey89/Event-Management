import Contact from '../models/Contact.js';

// @desc   Create a new contact submission
// @route  POST /api/contact
// @access Public
export const createContact = async (req, res, next) => {
  try {
    const { name, email, phone, subject, message } = req.body;

    // Validate input
    if (!name || !email || !subject || !message) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields (name, email, subject, message)',
      });
    }

    // Create new contact
    const contact = new Contact({
      name,
      email,
      phone,
      subject,
      message,
      ipAddress: req.ip,
      userAgent: req.get('user-agent'),
    });

    await contact.save();

    res.status(201).json({
      success: true,
      message: 'Your message has been sent successfully!',
      data: {
        id: contact._id,
        email: contact.email,
        createdAt: contact.createdAt,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc   Get all contact submissions
// @route  GET /api/contact
// @access Private (Admin only)
export const getAllContacts = async (req, res, next) => {
  try {
    const contacts = await Contact.find()
      .sort({ createdAt: -1 })
      .limit(100);

    res.status(200).json({
      success: true,
      count: contacts.length,
      data: contacts,
    });
  } catch (error) {
    next(error);
  }
};

// @desc   Get contact by ID
// @route  GET /api/contact/:id
// @access Private (Admin only)
export const getContactById = async (req, res, next) => {
  try {
    const contact = await Contact.findById(req.params.id);

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'Contact not found',
      });
    }

    res.status(200).json({
      success: true,
      data: contact,
    });
  } catch (error) {
    next(error);
  }
};

// @desc   Update contact status
// @route  PUT /api/contact/:id
// @access Private (Admin only)
export const updateContactStatus = async (req, res, next) => {
  try {
    const { status } = req.body;

    if (!['new', 'read', 'responded'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status. Must be: new, read, or responded',
      });
    }

    const contact = await Contact.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'Contact not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Contact status updated',
      data: contact,
    });
  } catch (error) {
    next(error);
  }
};

// @desc   Delete contact
// @route  DELETE /api/contact/:id
// @access Private (Admin only)
export const deleteContact = async (req, res, next) => {
  try {
    const contact = await Contact.findByIdAndDelete(req.params.id);

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'Contact not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Contact deleted successfully',
      data: contact,
    });
  } catch (error) {
    next(error);
  }
};

// @desc   Get contact statistics
// @route  GET /api/contact/stats/overview
// @access Private (Admin only)
export const getContactStats = async (req, res, next) => {
  try {
    const total = await Contact.countDocuments();
    const newCount = await Contact.countDocuments({ status: 'new' });
    const readCount = await Contact.countDocuments({ status: 'read' });
    const respondedCount = await Contact.countDocuments({ status: 'responded' });

    res.status(200).json({
      success: true,
      stats: {
        total,
        new: newCount,
        read: readCount,
        responded: respondedCount,
      },
    });
  } catch (error) {
    next(error);
  }
};
