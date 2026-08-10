const express = require('express');
const router = express.Router();
const prisma = require('../lib/prisma');
const { generateFlashcards } = require('../lib/ai');

// GET /api/notes
router.get('/', async (req, res) => {
  try {
    const notes = await prisma.note.findMany({
      include: { flashcards: true },
      orderBy: { createdAt: 'desc' }
    });
    res.json(notes);
  } catch (error) {
    console.error('Error fetching notes:', error);
    res.status(500).json({ error: 'Failed to fetch notes' });
  }
});

// POST /api/notes
router.post('/', async (req, res) => {
  const { title, content, cardCount } = req.body;
  if (!title) {
    return res.status(400).json({ error: 'Title is required' });
  }

  try {
    const safeContent = content || '';
    const safeCardCount = cardCount || 5;
    const flashcardsData = await generateFlashcards(title, safeContent, safeCardCount);

    const note = await prisma.note.create({
      data: {
        title,
        content: safeContent,
        flashcards: {
          create: flashcardsData
        }
      },
      include: {
        flashcards: true
      }
    });

    res.status(201).json(note);
  } catch (error) {
    console.error('Error creating note:', error);
    res.status(500).json({ error: 'Failed to create note' });
  }
});

// DELETE /api/notes/:id
router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await prisma.note.delete({
      where: { id }
    });
    res.status(204).send();
  } catch (error) {
    console.error('Error deleting note:', error);
    res.status(500).json({ error: 'Failed to delete note' });
  }
});

module.exports = router;
