import React, { useState, useEffect } from 'react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isToday, isSameDay } from 'date-fns';

// Helper functions
function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}
function getFirstDayOfMonth(year, month) {
  return new Date(year, month, 1).getDay();
}
const monthNames = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];
const daysShort = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const today = new Date();

// Icons
const ChevronLeft = () => (
  <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path d="m15 18-6-6 6-6"/>
  </svg>
);
const ChevronRight = () => (
  <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path d="m9 18 6-6-6-6"/>
  </svg>
);
const CalendarIcon = () => (
  <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <rect width="18" height="18" x="3" y="4" rx="2" ry="2"/>
    <line x1="16" x2="16" y1="2" y2="6"/>
    <line x1="8" x2="8" y1="2" y2="6"/>
    <line x1="3" x2="21" y1="10" y2="10"/>
  </svg>
);
const PlusIcon = () => (
  <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path d="M12 5v14M5 12h14"/>
  </svg>
);

const Calendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [tabletSchedules, setTabletSchedules] = useState([]);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [isTabletModalOpen, setIsTabletModalOpen] = useState(false);
  const [bookingForm, setBookingForm] = useState({
    hospitalName: '',
    doctorName: '',
    appointmentTime: ''
  });
  const [tabletForm, setTabletForm] = useState({
    tabletName: '',
    frequency: 'Daily',
    duration: 1,
    timeSlot: 'Morning'
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Fetch appointments and tablet schedules
  useEffect(() => {
    const fetchData = async () => {
      try {
        const userData = localStorage.getItem('user');
        if (!userData) return;

        const { id } = JSON.parse(userData);
        
        // Fetch appointments
        const appointmentsResponse = await fetch(`http://localhost:5000/api/appointments/user/${id}`);
        const appointmentsData = await appointmentsResponse.json();
        setAppointments(appointmentsData);

        // Fetch tablet schedules
        const schedulesResponse = await fetch(`http://localhost:5000/api/tablet-schedules/user/${id}`);
        const schedulesData = await schedulesResponse.json();
        setTabletSchedules(schedulesData);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchData();
  }, []);

  const days = eachDayOfInterval({
    start: startOfMonth(currentDate),
    end: endOfMonth(currentDate)
  });

  const handleDateClick = (date) => {
    setSelectedDate(date);
    setIsBookingModalOpen(true);
  };

  const handleTabletClick = (date) => {
    setSelectedDate(date);
    setIsTabletModalOpen(true);
  };

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      const userData = localStorage.getItem('user');
      if (!userData) {
        setError('Please log in to book an appointment');
        return;
      }

      const { id } = JSON.parse(userData);
      const response = await fetch(`http://localhost:5000/api/appointments/user/${id}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          date: selectedDate,
          hospitalName: bookingForm.hospitalName,
          doctorName: bookingForm.doctorName,
          appointmentTime: bookingForm.appointmentTime
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setSuccess('Appointment booked successfully!');
        setBookingForm({ hospitalName: '', doctorName: '', appointmentTime: '' });
        setIsBookingModalOpen(false);
        // Refresh appointments
        const updatedResponse = await fetch(`http://localhost:5000/api/appointments/user/${id}`);
        const updatedData = await updatedResponse.json();
        setAppointments(updatedData);
      } else {
        setError(data.message || 'Failed to book appointment');
      }
    } catch (error) {
      setError('Error booking appointment');
      console.error('Error booking appointment:', error);
    }
  };

  const handleTabletSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      const userData = localStorage.getItem('user');
      if (!userData) {
        setError('Please log in to schedule tablets');
        return;
      }

      const { id } = JSON.parse(userData);
      const response = await fetch(`http://localhost:5000/api/tablet-schedules/user/${id}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          date: selectedDate,
          tabletName: tabletForm.tabletName,
          frequency: tabletForm.frequency,
          duration: tabletForm.duration,
          timeSlot: tabletForm.timeSlot
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setSuccess('Tablet schedule created successfully!');
        setTabletForm({ tabletName: '', frequency: 'Daily', duration: 1, timeSlot: 'Morning' });
        setIsTabletModalOpen(false);
        // Refresh tablet schedules
        const updatedResponse = await fetch(`http://localhost:5000/api/tablet-schedules/user/${id}`);
        const updatedData = await updatedResponse.json();
        setTabletSchedules(updatedData);
      } else {
        setError(data.message || 'Failed to create tablet schedule');
      }
    } catch (error) {
      setError('Error creating tablet schedule');
      console.error('Error creating tablet schedule:', error);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setBookingForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleTabletInputChange = (e) => {
    const { name, value } = e.target;
    setTabletForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const hasAppointment = (date) => {
    return appointments.some(appointment => 
      isSameDay(new Date(appointment.date), date)
    );
  };

  const hasTabletSchedule = (date) => {
    return tabletSchedules.some(schedule => 
      isSameDay(new Date(schedule.date), date)
    );
  };

    return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-blue-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Calendar Section */}
          <div className="bg-white rounded-2xl shadow-xl p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800">
                {format(currentDate, 'MMMM yyyy')}
              </h2>
              <div className="space-x-2">
                <button
                  onClick={() => setCurrentDate(prev => new Date(prev.getFullYear(), prev.getMonth() - 1))}
                  className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  ←
                </button>
                <button
                  onClick={() => setCurrentDate(prev => new Date(prev.getFullYear(), prev.getMonth() + 1))}
                  className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  →
                </button>
              </div>
            </div>

            <div className="grid grid-cols-7 gap-2">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                <div key={day} className="text-center font-semibold text-gray-600 py-2">
                  {day}
                </div>
              ))}
              {days.map(day => {
                const isCurrentMonth = isSameMonth(day, currentDate);
                const isCurrentDay = isToday(day);
                const hasAppointmentOnDay = hasAppointment(day);
                const hasTabletOnDay = hasTabletSchedule(day);

                return (
                  <div
                    key={day.toString()}
                    className={`
                      p-2 rounded-lg text-center relative
                      ${isCurrentMonth ? 'hover:bg-pink-50' : 'text-gray-400'}
                      ${isCurrentDay ? 'bg-pink-500 text-white' : ''}
                      ${hasAppointmentOnDay ? 'border-2 border-pink-500' : ''}
                      ${hasTabletOnDay ? 'border-2 border-blue-500' : ''}
                    `}
                  >
                    <button
                      onClick={() => handleDateClick(day)}
                      className="w-full h-full"
                    >
                      {format(day, 'd')}
                    </button>
                    <button
                      onClick={() => handleTabletClick(day)}
                      className="absolute bottom-1 right-1 text-xs text-blue-500 hover:text-blue-700"
                    >
                      + Tablet
                    </button>
                    {hasAppointmentOnDay && (
                      <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-pink-500 rounded-full"></div>
                    )}
                    {hasTabletOnDay && (
                      <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-blue-500 rounded-full"></div>
        )}
      </div>
    );
              })}
            </div>
          </div>

          {/* Appointments and Tablet Schedules List */}
          <div className="space-y-6">
            {/* Appointments List */}
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Your Appointments</h3>
              {appointments.length === 0 ? (
                <p className="text-gray-500">No appointments scheduled</p>
              ) : (
                <div className="space-y-4">
                  {appointments.map(appointment => (
                    <div
                      key={appointment._id}
                      className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                    >
                      <div>
                        <p className="font-semibold text-gray-800">
                          {format(new Date(appointment.date), 'MMMM d, yyyy')}
                        </p>
                        <p className="text-gray-600">{appointment.hospitalName}</p>
                        <p className="text-gray-600">Dr. {appointment.doctorName}</p>
                        <p className="text-gray-600">{appointment.appointmentTime}</p>
                      </div>
            <button 
                        onClick={async () => {
                          try {
                            const response = await fetch(`http://localhost:5000/api/appointments/${appointment._id}`, {
                              method: 'DELETE'
                            });
                            if (response.ok) {
                              setAppointments(prev => prev.filter(a => a._id !== appointment._id));
                            }
                          } catch (error) {
                            console.error('Error deleting appointment:', error);
                          }
                        }}
                        className="text-red-500 hover:text-red-700"
                      >
                        Cancel
            </button>
          </div>
                  ))}
                </div>
              )}
        </div>

            {/* Tablet Schedules List */}
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Your Tablet Schedules</h3>
              {tabletSchedules.length === 0 ? (
                <p className="text-gray-500">No tablet schedules</p>
              ) : (
                <div className="space-y-4">
                  {tabletSchedules.map(schedule => (
                    <div
                      key={schedule._id}
                      className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                    >
                      <div>
                        <p className="font-semibold text-gray-800">
                          {format(new Date(schedule.date), 'MMMM d, yyyy')}
                        </p>
                        <p className="text-gray-600">{schedule.tabletName}</p>
                        <p className="text-gray-600">Time: {schedule.timeSlot}</p>
                        <p className="text-gray-600">Frequency: {schedule.frequency}</p>
                        <p className="text-gray-600">Duration: {schedule.duration} {schedule.frequency === 'Daily' ? 'days' : schedule.frequency === 'Weekly' ? 'weeks' : 'days'}</p>
                      </div>
                      <button
                        onClick={async () => {
                          try {
                            const response = await fetch(`http://localhost:5000/api/tablet-schedules/${schedule._id}`, {
                              method: 'DELETE'
                            });
                            if (response.ok) {
                              setTabletSchedules(prev => prev.filter(s => s._id !== schedule._id));
                            }
                          } catch (error) {
                            console.error('Error deleting tablet schedule:', error);
                          }
                        }}
                        className="text-red-500 hover:text-red-700"
                      >
                        Cancel
                      </button>
              </div>
            ))}
                </div>
              )}
            </div>
        </div>
      </div>

        {/* Appointment Booking Modal */}
        {isBookingModalOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl p-6 max-w-md w-full">
              <h3 className="text-xl font-bold text-gray-800 mb-4">
                Book Appointment for {format(selectedDate, 'MMMM d, yyyy')}
              </h3>

              {error && (
                <div className="mb-4 bg-red-50 text-red-600 px-4 py-3 rounded-lg text-sm">
                  {error}
                </div>
              )}

              {success && (
                <div className="mb-4 bg-green-50 text-green-600 px-4 py-3 rounded-lg text-sm">
                  {success}
            </div>
              )}

              <form onSubmit={handleBookingSubmit} className="space-y-4">
              <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Hospital Name
                  </label>
                <input
                  type="text"
                    name="hospitalName"
                    value={bookingForm.hospitalName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
                    required
                />
              </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Doctor Name
                  </label>
                <input
                  type="text"
                    name="doctorName"
                    value={bookingForm.doctorName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Appointment Time
                  </label>
                  <input
                    type="time"
                    name="appointmentTime"
                    value={bookingForm.appointmentTime}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
                    required
                  />
                </div>

                <div className="flex justify-end space-x-3">
                  <button
                    type="button"
                    onClick={() => setIsBookingModalOpen(false)}
                    className="px-4 py-2 text-gray-600 hover:text-gray-800"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition-colors"
                  >
                    Book Appointment
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Tablet Schedule Modal */}
        {isTabletModalOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl p-6 max-w-md w-full">
              <h3 className="text-xl font-bold text-gray-800 mb-4">
                Schedule Tablet for {format(selectedDate, 'MMMM d, yyyy')}
              </h3>

              {error && (
                <div className="mb-4 bg-red-50 text-red-600 px-4 py-3 rounded-lg text-sm">
                  {error}
                </div>
              )}

              {success && (
                <div className="mb-4 bg-green-50 text-green-600 px-4 py-3 rounded-lg text-sm">
                  {success}
                </div>
              )}

              <form onSubmit={handleTabletSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Tablet Name
                  </label>
                  <input
                    type="text"
                    name="tabletName"
                    value={tabletForm.tabletName}
                    onChange={handleTabletInputChange}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Time Slot
                  </label>
                  <select
                    name="timeSlot"
                    value={tabletForm.timeSlot}
                    onChange={handleTabletInputChange}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
                    required
                  >
                    <option value="Morning">Morning</option>
                    <option value="Afternoon">Afternoon</option>
                    <option value="Night">Night</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Frequency
                  </label>
                  <select
                    name="frequency"
                    value={tabletForm.frequency}
                    onChange={handleTabletInputChange}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
                    required
                  >
                    <option value="Daily">Daily</option>
                    <option value="Alternate Days">Alternate Days</option>
                    <option value="Weekly">Weekly</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Duration ({tabletForm.frequency === 'Weekly' ? 'Weeks' : 'Days'})
                  </label>
                  <input
                    type="number"
                    name="duration"
                    min="1"
                    value={tabletForm.duration}
                    onChange={handleTabletInputChange}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
                    required
                  />
              </div>

                <div className="flex justify-end space-x-3">
                <button
                  type="button"
                    onClick={() => setIsTabletModalOpen(false)}
                    className="px-4 py-2 text-gray-600 hover:text-gray-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                    className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                >
                    Schedule Tablet
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
        </div>
    </div>
  );
};

export default Calendar;
