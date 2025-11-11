const { NotesService } = require('../services/notes');

function parseId(param) {
  const id = Number(param);
  if (!Number.isInteger(id) || id <= 0) {
    const err = new Error('Invalid id parameter. id must be a positive integer.');
    err.code = 'BAD_REQUEST';
    throw err;
  }
  return id;
}

class NotesController {
  // PUBLIC_INTERFACE
  /**
   * Create Note endpoint
   * Body: { title: string, content: string }
   */
  async create(req, res) {
    try {
      const note = await NotesService.create(req.body);
      return res.status(201).json({ status: 'success', data: note });
    } catch (e) {
      if (e.code === 'VALIDATION_ERROR') {
        return res.status(400).json({ status: 'error', message: e.message, errors: e.details });
      }
      return res.status(500).json({ status: 'error', message: 'Internal Server Error' });
    }
  }

  // PUBLIC_INTERFACE
  /**
   * List Notes endpoint
   */
  async list(req, res) {
    try {
      const notes = await NotesService.list();
      return res.status(200).json({ status: 'success', data: notes });
    } catch (e) {
      return res.status(500).json({ status: 'error', message: 'Internal Server Error' });
    }
  }

  // PUBLIC_INTERFACE
  /**
   * Get Note by id
   */
  async get(req, res) {
    try {
      const id = parseId(req.params.id);
      const note = await NotesService.get(id);
      if (!note) {
        return res.status(404).json({ status: 'error', message: 'Note not found' });
      }
      return res.status(200).json({ status: 'success', data: note });
    } catch (e) {
      if (e.code === 'BAD_REQUEST') {
        return res.status(400).json({ status: 'error', message: e.message });
      }
      return res.status(500).json({ status: 'error', message: 'Internal Server Error' });
    }
  }

  // PUBLIC_INTERFACE
  /**
   * Update Note by id
   */
  async update(req, res) {
    try {
      const id = parseId(req.params.id);
      const updated = await NotesService.update(id, req.body);
      if (!updated) {
        return res.status(404).json({ status: 'error', message: 'Note not found' });
      }
      return res.status(200).json({ status: 'success', data: updated });
    } catch (e) {
      if (e.code === 'BAD_REQUEST') {
        return res.status(400).json({ status: 'error', message: e.message });
      }
      if (e.code === 'VALIDATION_ERROR') {
        return res.status(400).json({ status: 'error', message: e.message, errors: e.details });
      }
      return res.status(500).json({ status: 'error', message: 'Internal Server Error' });
    }
  }

  // PUBLIC_INTERFACE
  /**
   * Delete Note by id
   */
  async remove(req, res) {
    try {
      const id = parseId(req.params.id);
      const ok = await NotesService.delete(id);
      if (!ok) {
        return res.status(404).json({ status: 'error', message: 'Note not found' });
      }
      return res.status(204).send();
    } catch (e) {
      if (e.code === 'BAD_REQUEST') {
        return res.status(400).json({ status: 'error', message: e.message });
      }
      return res.status(500).json({ status: 'error', message: 'Internal Server Error' });
    }
  }
}

module.exports = new NotesController();
