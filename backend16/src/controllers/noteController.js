const Note = require('../models/Note');

// Create or update a note for a specific date
exports.createOrUpdateNote = async (req, res) => {
  try {
    const { date, content } = req.body;
    const userId = req.params.userId;

    // Find the user's note document
    let note = await Note.findOne({ userId });

    if (!note) {
      // Create new note document if it doesn't exist
      note = new Note({
        userId,
        entries: [{ date, content }]
      });
    } else {
      // Check if an entry for this date already exists
      const existingEntryIndex = note.entries.findIndex(
        entry => entry.date.toISOString().split('T')[0] === new Date(date).toISOString().split('T')[0]
      );

      if (existingEntryIndex !== -1) {
        // Update existing entry
        note.entries[existingEntryIndex].content = content;
      } else {
        // Add new entry
        note.entries.push({ date, content });
      }
    }

    note.updatedAt = new Date();
    await note.save();
    res.status(200).json({ message: 'Note saved successfully', note });
  } catch (error) {
    console.error('Error saving note:', error);
    res.status(500).json({ message: 'Error saving note' });
  }
};

// Get all notes for a user
exports.getUserNotes = async (req, res) => {
  try {
    const userId = req.params.userId;
    const note = await Note.findOne({ userId });
    
    if (!note) {
      return res.json({ entries: [] });
    }

    // Sort entries by date in descending order
    const sortedEntries = note.entries.sort((a, b) => b.date - a.date);
    res.json({ entries: sortedEntries });
  } catch (error) {
    console.error('Error fetching notes:', error);
    res.status(500).json({ message: 'Error fetching notes' });
  }
};

// Get note for a specific date
exports.getNoteByDate = async (req, res) => {
  try {
    const userId = req.params.userId;
    const { date } = req.params;

    const note = await Note.findOne({ userId });
    if (!note) {
      return res.json({ content: '' });
    }

    const entry = note.entries.find(
      entry => entry.date.toISOString().split('T')[0] === new Date(date).toISOString().split('T')[0]
    );

    res.json({ content: entry ? entry.content : '' });
  } catch (error) {
    console.error('Error fetching note:', error);
    res.status(500).json({ message: 'Error fetching note' });
  }
};

// Delete a note for a specific date
exports.deleteNote = async (req, res) => {
  try {
    const userId = req.params.userId;
    const { date } = req.params;

    const note = await Note.findOne({ userId });
    if (!note) {
      return res.status(404).json({ message: 'No notes found' });
    }

    note.entries = note.entries.filter(
      entry => entry.date.toISOString().split('T')[0] !== new Date(date).toISOString().split('T')[0]
    );

    note.updatedAt = new Date();
    await note.save();
    res.json({ message: 'Note deleted successfully' });
  } catch (error) {
    console.error('Error deleting note:', error);
    res.status(500).json({ message: 'Error deleting note' });
  }
}; 