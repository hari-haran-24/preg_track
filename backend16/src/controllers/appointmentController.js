const Appointment = require('../models/Appointment');

// Create a new appointment
exports.createAppointment = async (req, res) => {
  try {
    const { date, hospitalName, doctorName, appointmentTime } = req.body;
    const userId = req.params.userId;

    const appointment = new Appointment({
      date,
      userId,
      hospitalName,
      doctorName,
      appointmentTime
    });

    await appointment.save();
    res.status(201).json({ message: 'Appointment created successfully', appointment });
  } catch (error) {
    if (error.code === 11000) {
      res.status(400).json({ message: 'You already have an appointment on this date' });
    } else {
      console.error('Error creating appointment:', error);
      res.status(500).json({ message: 'Error creating appointment' });
    }
  }
};

// Get appointments for a user
exports.getUserAppointments = async (req, res) => {
  try {
    const userId = req.params.userId;
    const appointments = await Appointment.find({ userId })
      .sort({ date: 1 });
    res.json(appointments);
  } catch (error) {
    console.error('Error fetching appointments:', error);
    res.status(500).json({ message: 'Error fetching appointments' });
  }
};

// Get appointments for a specific date
exports.getAppointmentsByDate = async (req, res) => {
  try {
    const { date } = req.params;
    const appointments = await Appointment.find({ date })
      .populate('userId', 'fullName email');
    res.json(appointments);
  } catch (error) {
    console.error('Error fetching appointments:', error);
    res.status(500).json({ message: 'Error fetching appointments' });
  }
};

// Update an appointment
exports.updateAppointment = async (req, res) => {
  try {
    const { appointmentId } = req.params;
    const { hospitalName, doctorName, appointmentTime } = req.body;

    const appointment = await Appointment.findById(appointmentId);
    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

    appointment.hospitalName = hospitalName || appointment.hospitalName;
    appointment.doctorName = doctorName || appointment.doctorName;
    appointment.appointmentTime = appointmentTime || appointment.appointmentTime;

    await appointment.save();
    res.json({ message: 'Appointment updated successfully', appointment });
  } catch (error) {
    console.error('Error updating appointment:', error);
    res.status(500).json({ message: 'Error updating appointment' });
  }
};

// Delete an appointment
exports.deleteAppointment = async (req, res) => {
  try {
    const { appointmentId } = req.params;
    const appointment = await Appointment.findByIdAndDelete(appointmentId);
    
    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

    res.json({ message: 'Appointment deleted successfully' });
  } catch (error) {
    console.error('Error deleting appointment:', error);
    res.status(500).json({ message: 'Error deleting appointment' });
  }
}; 