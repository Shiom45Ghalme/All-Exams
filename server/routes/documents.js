import express from 'express';
import multer from 'multer';
import { createClient } from '@supabase/supabase-js';
import { Document } from '../models/index.js';
import { authenticateToken } from '../middleware/auth.js';
import dotenv from 'dotenv';

dotenv.config();

const router = express.Router();

// ─── Supabase Client ────────────────────────────────────────────────────────
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY // service role key — bypasses RLS for server-side ops
);

console.log('Supabase config:', {
  url: process.env.SUPABASE_URL ? 'Set' : 'Not set',
  key: process.env.SUPABASE_SERVICE_ROLE_KEY ? 'Set' : 'Not set'
});

// ─── Multer — store file in memory (we upload manually to Supabase) ─────────
const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
  const allowedTypes = [
    'application/pdf',
    'image/jpeg',
    'image/jpg',
    'image/png',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  ];

  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Invalid file type. Only PDF, JPEG, PNG, and DOCX files are allowed.'), false);
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB
});

// ─── Helper: upload buffer to Supabase Storage ───────────────────────────────
const uploadToSupabase = async (file, userId) => {
  const timestamp = Date.now();
  const sanitizedName = file.originalname.replace(/[^a-zA-Z0-9._-]/g, '_');
  const filePath = `documents/${userId}/${timestamp}-${sanitizedName}`;

  const { data, error } = await supabase.storage
    .from('allexams') // bucket name
    .upload(filePath, file.buffer, {
      contentType: file.mimetype,
      upsert: false
    });

  if (error) throw new Error(`Supabase upload failed: ${error.message}`);

  // Get public URL
  const { data: { publicUrl } } = supabase.storage
    .from('allexams')
    .getPublicUrl(filePath);

  return { filePath, publicUrl };
};

// ─── Helper: delete file from Supabase Storage ───────────────────────────────
const deleteFromSupabase = async (filePath) => {
  const { error } = await supabase.storage
    .from('allexams')
    .remove([filePath]);

  if (error) console.error('Supabase delete error:', error.message);
};

// ─────────────────────────────────────────────────────────────────────────────
// ROUTES
// ─────────────────────────────────────────────────────────────────────────────

// Get user's documents
router.get('/', authenticateToken, async (req, res) => {
  try {
    const { category, page = 1, limit = 20 } = req.query;

    const query = { userId: req.user._id };
    if (category && category !== 'all') {
      query.category = category;
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const documents = await Document.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Document.countDocuments(query);

    res.json({
      success: true,
      data: {
        documents,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total,
          pages: Math.ceil(total / parseInt(limit))
        }
      }
    });
  } catch (error) {
    console.error('Get documents error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch documents' });
  }
});

// Simple test upload route
router.post('/test-upload', authenticateToken, (req, res) => {
  res.json({ success: true, message: 'Test route working', user: req.user._id });
});

// Upload document → Supabase Storage
router.post('/upload', authenticateToken, (req, res, next) => {
  console.log('Upload route starting...');

  upload.single('file')(req, res, (err) => {
    if (err) {
      console.error('Multer error:', err);
      if (err instanceof multer.MulterError) {
        if (err.code === 'LIMIT_FILE_SIZE') {
          return res.status(400).json({ success: false, message: 'File too large. Maximum size is 10MB.' });
        }
        if (err.code === 'LIMIT_UNEXPECTED_FILE') {
          return res.status(400).json({ success: false, message: 'Unexpected field. Use field name "file".' });
        }
      }
      return res.status(500).json({ success: false, message: err.message || 'File upload error' });
    }
    next();
  });
}, async (req, res) => {
  let filePath = null;

  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'No file uploaded' });
    }

    const { category = 'Other Documents', documentName } = req.body;

    if (!documentName || !documentName.trim()) {
      return res.status(400).json({ success: false, message: 'Document name is required' });
    }

    // Upload to Supabase Storage
    const { filePath: uploadedPath, publicUrl } = await uploadToSupabase(req.file, req.user._id.toString());
    filePath = uploadedPath;

    // Save metadata to MongoDB
    const document = new Document({
      userId: req.user._id,
      documentName: documentName.trim(),
      fileName: req.file.originalname,
      fileType: req.file.mimetype,
      fileSize: req.file.size,
      url: publicUrl,           // Supabase public URL
      storagePath: filePath,    // path in bucket (used for deletion)
      category,
      cloudinaryPublicId: null  // no longer used, kept for schema compatibility
    });

    await document.save();

    res.status(201).json({
      success: true,
      message: 'Document uploaded successfully',
      data: { document }
    });
  } catch (error) {
    console.error('Upload error:', error);

    // Clean up Supabase file if DB save failed
    if (filePath) {
      await deleteFromSupabase(filePath);
    }

    res.status(500).json({ success: false, message: error.message || 'Failed to upload document' });
  }
});

// Get document by ID
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const document = await Document.findOne({ _id: req.params.id, userId: req.user._id });
    if (!document) return res.status(404).json({ success: false, message: 'Document not found' });
    res.json({ success: true, data: { document } });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch document' });
  }
});

// Update document
router.patch('/:id', authenticateToken, async (req, res) => {
  try {
    const { category, fileName } = req.body;
    const document = await Document.findOne({ _id: req.params.id, userId: req.user._id });
    if (!document) return res.status(404).json({ success: false, message: 'Document not found' });

    if (category !== undefined) document.category = category;
    if (fileName !== undefined) document.fileName = fileName;

    await document.save();
    res.json({ success: true, message: 'Document updated successfully', data: { document } });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to update document' });
  }
});

// Delete document → remove from Supabase + MongoDB
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const document = await Document.findOne({ _id: req.params.id, userId: req.user._id });
    if (!document) return res.status(404).json({ success: false, message: 'Document not found' });

    // Delete from Supabase Storage
    if (document.storagePath) {
      await deleteFromSupabase(document.storagePath);
    }

    // Delete from MongoDB
    await Document.findByIdAndDelete(document._id);

    res.json({ success: true, message: 'Document deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to delete document' });
  }
});

// Get document categories
router.get('/meta/categories', authenticateToken, async (req, res) => {
  try {
    const categories = [
      'Certificates', 'Identity Documents', 'Academic Records',
      'Exam Documents', 'Admit Cards', 'Result Documents',
      'Marksheets', 'Transcripts', 'Character Certificates',
      'Migration Certificates', 'Provisional Certificates', 'Degree Certificates',
      'Professional Documents', 'Medical Certificates', 'Income Certificates',
      'Residence Proof', 'Employment Documents', 'Legal Documents',
      'Financial Documents', 'Insurance Documents', 'Other Documents'
    ];
    res.json({ success: true, data: { categories } });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch categories' });
  }
});

// Get documents by category
router.get('/category/:category', authenticateToken, async (req, res) => {
  try {
    const documents = await Document.find({
      userId: req.user._id,
      category: req.params.category
    }).sort({ createdAt: -1 });

    res.json({ success: true, data: { documents } });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch documents' });
  }
});

// View document — redirect to Supabase public URL
router.get('/view/:id', authenticateToken, async (req, res) => {
  try {
    const document = await Document.findOne({ _id: req.params.id, userId: req.user._id });
    if (!document) return res.status(404).json({ success: false, message: 'Document not found' });
    res.redirect(document.url);
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to view document' });
  }
});

// Download document
router.get('/download/:id', authenticateToken, async (req, res) => {
  try {
    const document = await Document.findOne({ _id: req.params.id, userId: req.user._id });
    if (!document) return res.status(404).json({ success: false, message: 'Document not found' });

    res.setHeader('Content-Disposition', `attachment; filename="${document.fileName}"`);
    res.setHeader('Content-Type', document.fileType);
    res.redirect(document.url);
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to download document' });
  }
});

export default router;
