const repo = require('../repositories/notesRepository');

// PUBLIC_INTERFACE
/**
 * Validate creation payload
 * @param {any} body
 * @returns {{valid:boolean,errors?:Array<string>}}
 */
function validateCreate(body) {
  const errors = [];
  if (!body || typeof body !== 'object') {
    errors.push('Request body must be a JSON object.');
  } else {
    if (!body.title || typeof body.title !== 'string' || !body.title.trim()) {
      errors.push('title is required and must be a non-empty string.');
    }
    if (!body.content || typeof body.content !== 'string' || !body.content.trim()) {
      errors.push('content is required and must be a non-empty string.');
    }
  }
  return errors.length ? { valid: false, errors } : { valid: true };
}

// PUBLIC_INTERFACE
/**
 * Validate update payload
 * @param {any} body
 * @returns {{valid:boolean,errors?:Array<string>}}
 */
function validateUpdate(body) {
  const errors = [];
  if (!body || typeof body !== 'object') {
    errors.push('Request body must be a JSON object.');
  } else {
    const hasTitle = Object.prototype.hasOwnProperty.call(body, 'title');
    const hasContent = Object.prototype.hasOwnProperty.call(body, 'content');
    if (!hasTitle && !hasContent) {
      errors.push('At least one of title or content must be provided.');
    }
    if (hasTitle && (typeof body.title !== 'string' || !body.title.trim())) {
      errors.push('title must be a non-empty string when provided.');
    }
    if (hasContent && (typeof body.content !== 'string' || !body.content.trim())) {
      errors.push('content must be a non-empty string when provided.');
    }
  }
  return errors.length ? { valid: false, errors } : { valid: true };
}

class NotesService {
  // PUBLIC_INTERFACE
  /**
   * Create a note after validation
   * @param {{title:string,content:string}} body
   */
  create(body) {
    const { valid, errors } = validateCreate(body);
    if (!valid) {
      const err = new Error('Validation failed');
      err.code = 'VALIDATION_ERROR';
      err.details = errors;
      throw err;
    }
    return repo.create({ title: body.title.trim(), content: body.content.trim() });
  }

  // PUBLIC_INTERFACE
  list() {
    return repo.list();
  }

  // PUBLIC_INTERFACE
  get(id) {
    return repo.getById(id);
  }

  // PUBLIC_INTERFACE
  update(id, body) {
    const { valid, errors } = validateUpdate(body);
    if (!valid) {
      const err = new Error('Validation failed');
      err.code = 'VALIDATION_ERROR';
      err.details = errors;
      throw err;
    }
    return repo.update(id, body);
  }

  // PUBLIC_INTERFACE
  delete(id) {
    return repo.delete(id);
  }
}

module.exports = {
  NotesService: new NotesService(),
  validateCreate,
  validateUpdate,
};
