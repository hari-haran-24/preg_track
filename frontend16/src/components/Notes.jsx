import React, { useState, useEffect } from 'react';
import { format } from 'date-fns';

const Notes = () => {
  const [notes, setNotes] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [noteContent, setNoteContent] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchNotes();
  }, []);

  useEffect(() => {
    fetchNoteForDate(selectedDate);
  }, [selectedDate]);

  const fetchNotes = async () => {
    try {
      const userData = localStorage.getItem('user');
      if (!userData) return;

      const { id } = JSON.parse(userData);
      const response = await fetch(`http://localhost:5000/api/notes/user/${id}`);
      const data = await response.json();

      if (response.ok) {
        setNotes(data.entries);
      }
    } catch (error) {
      console.error('Error fetching notes:', error);
    }
  };

  const fetchNoteForDate = async (date) => {
    try {
      const userData = localStorage.getItem('user');
      if (!userData) return;

      const { id } = JSON.parse(userData);
      const formattedDate = format(date, 'yyyy-MM-dd');
      const response = await fetch(`http://localhost:5000/api/notes/user/${id}/date/${formattedDate}`);
      const data = await response.json();

      if (response.ok) {
        setNoteContent(data.content);
      }
    } catch (error) {
      console.error('Error fetching note:', error);
    }
  };

  const handleSaveNote = async () => {
    try {
      const userData = localStorage.getItem('user');
      if (!userData) {
        setError('Please log in to save notes');
        return;
      }

      const { id } = JSON.parse(userData);
      const formattedDate = format(selectedDate, 'yyyy-MM-dd');
      const response = await fetch(`http://localhost:5000/api/notes/user/${id}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          date: formattedDate,
          content: noteContent
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setSuccess('Note saved successfully!');
        fetchNotes(); // Refresh the notes list
        setTimeout(() => setSuccess(''), 3000);
      } else {
        setError(data.message || 'Failed to save note');
        setTimeout(() => setError(''), 3000);
      }
    } catch (error) {
      setError('Error saving note');
      console.error('Error saving note:', error);
      setTimeout(() => setError(''), 3000);
    }
  };

  const handleDeleteNote = async () => {
    try {
      const userData = localStorage.getItem('user');
      if (!userData) return;

      const { id } = JSON.parse(userData);
      const formattedDate = format(selectedDate, 'yyyy-MM-dd');
      const response = await fetch(`http://localhost:5000/api/notes/user/${id}/date/${formattedDate}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        setNoteContent('');
        setSuccess('Note deleted successfully!');
        fetchNotes(); // Refresh the notes list
        setTimeout(() => setSuccess(''), 3000);
      }
    } catch (error) {
      setError('Error deleting note');
      console.error('Error deleting note:', error);
      setTimeout(() => setError(''), 3000);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-blue-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">My Pregnancy Diary</h2>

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

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Calendar for selecting dates */}
            <div className="md:col-span-1">
              <h3 className="text-lg font-semibold text-gray-700 mb-4">Select Date</h3>
              <input
                type="date"
                value={format(selectedDate, 'yyyy-MM-dd')}
                onChange={(e) => setSelectedDate(new Date(e.target.value))}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
              />

              {/* List of dates with notes */}
              <div className="mt-6">
                <h3 className="text-lg font-semibold text-gray-700 mb-4">Previous Entries</h3>
                <div className="space-y-2 max-h-96 overflow-y-auto">
                  {notes.map((note) => (
                    <button
                      key={note.date}
                      onClick={() => setSelectedDate(new Date(note.date))}
                      className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                        format(new Date(note.date), 'yyyy-MM-dd') === format(selectedDate, 'yyyy-MM-dd')
                          ? 'bg-pink-100 text-pink-700'
                          : 'hover:bg-gray-100'
                      }`}
                    >
                      {format(new Date(note.date), 'MMMM d, yyyy')}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Note editor */}
            <div className="md:col-span-2">
              <h3 className="text-lg font-semibold text-gray-700 mb-4">
                Entry for {format(selectedDate, 'MMMM d, yyyy')}
              </h3>
              <textarea
                value={noteContent}
                onChange={(e) => setNoteContent(e.target.value)}
                placeholder="Write your thoughts, feelings, or any important notes for today..."
                className="w-full h-64 px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-pink-500 focus:border-pink-500 resize-none"
              />
              <div className="flex justify-end space-x-3 mt-4">
                {noteContent && (
                  <button
                    onClick={handleDeleteNote}
                    className="px-4 py-2 text-red-600 hover:text-red-700"
                  >
                    Delete
                  </button>
                )}
                <button
                  onClick={handleSaveNote}
                  className="px-4 py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition-colors"
                >
                  Save Note
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Notes; 