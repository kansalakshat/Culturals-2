import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import nodemailer from 'nodemailer';
import path from 'path';
import { db } from './db.js';

dotenv.config();

/* No fallbacks for secrets: a default JWT_SECRET lets anyone forge an admin
   token, and a default mail password ends up committed. Fail loudly instead. */
const required = (name: string): string => {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required env var ${name} — copy .env.example to .env and fill it in`);
  }
  return value;
};

const app = express();
const port = process.env.PORT || 5000;
const JWT_SECRET = required('JWT_SECRET');
const SMTP_USER = required('SMTP_USER');
const SMTP_PASSWORD = required('SMTP_PASSWORD');
const SMTP_SENDER_EMAIL = process.env.SMTP_SENDER_EMAIL || SMTP_USER;

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: SMTP_USER,
    pass: SMTP_PASSWORD,
  },
});

const appUrl = process.env.APP_URL || 'http://localhost:3000';

const sendOtpEmail = async (email: string, code: string) => {
  await transporter.sendMail({
    from: SMTP_SENDER_EMAIL,
    to: email,
    subject: 'Your equipment portal signup OTP',
    text: `Your verification code is ${code}. It expires in 10 minutes.`,
    html: `<p>Your verification code is <strong>${code}</strong>. It expires in 10 minutes.</p>`,
  });
};

const authenticate = (req: any, res: any, next: any) => {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Missing token' });
  }

  try {
    const token = authHeader.split(' ')[1];
    const payload = jwt.verify(token, JWT_SECRET) as any;
    req.user = db.prepare('SELECT id, rollNumber, name, role, email FROM users WHERE id = ?').get(payload.id);
    if (!req.user) {
      return res.status(401).json({ error: 'Invalid user' });
    }
    next();
  } catch {
    res.status(401).json({ error: 'Invalid token' });
  }
};

const adminOnly = (req: any, res: any, next: any) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Admin access required' });
  }
  next();
};

const generateOtp = () => Math.floor(100000 + Math.random() * 900000).toString();

app.use(cors({ origin: true, credentials: true }));
app.use(bodyParser.json());

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, message: 'Equipment system backend is running' });
});

app.post('/api/auth/login', (req, res) => {
  const { rollNumber, password } = req.body;
  if (!rollNumber || !password) {
    return res.status(400).json({ error: 'Roll number and password are required' });
  }

  const user = db.prepare('SELECT * FROM users WHERE rollNumber = ?').get(rollNumber);
  if (!user) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  const valid = bcrypt.compareSync(password, user.passwordHash);
  if (!valid) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  const token = jwt.sign({ id: user.id, rollNumber: user.rollNumber, role: user.role }, JWT_SECRET, { expiresIn: '8h' });
  res.json({ token, user: { id: user.id, rollNumber: user.rollNumber, name: user.name, role: user.role, email: user.email } });
});

app.post('/api/auth/send-otp', async (req, res) => {
  const { email, rollNumber, name } = req.body;
  if (!email || !rollNumber || !name) {
    return res.status(400).json({ error: 'Email, roll number and name are required' });
  }

  if (!email.endsWith('@iitbhilai.ac.in')) {
    return res.status(400).json({ error: 'Signup is only allowed with @iitbhilai.ac.in email addresses' });
  }

  if (!/^B\d{2}[A-Z]{2}\d{3}$/.test(rollNumber)) {
    return res.status(400).json({ error: 'Roll number must match the format B23CS001' });
  }

  const existingUser = db.prepare('SELECT id FROM users WHERE rollNumber = ? OR email = ?').get(rollNumber, email);
  if (existingUser) {
    return res.status(409).json({ error: 'A user with that roll number or email already exists' });
  }

  const code = generateOtp();
  const expiresAt = new Date(Date.now() + 10 * 60 * 1000).toISOString();
  db.prepare(`
    INSERT INTO email_otps (email, code, expiresAt)
    VALUES (?, ?, ?)
  `).run(email, code, expiresAt);

  try {
    await sendOtpEmail(email, code);
    res.json({ ok: true, message: 'OTP sent to your email' });
  } catch (err: any) {
    console.error('OTP send error', err);
    res.status(500).json({ error: 'Failed to send OTP email' });
  }
});

app.post('/api/auth/verify-otp', (req, res) => {
  const { email, code, rollNumber, name, password } = req.body;
  if (!email || !code || !rollNumber || !name || !password) {
    return res.status(400).json({ error: 'Email, code, roll number, name and password are required' });
  }

  const otpRecord = db.prepare('SELECT * FROM email_otps WHERE email = ? AND code = ? AND used = 0 ORDER BY createdAt DESC').get(email, code);
  if (!otpRecord) {
    return res.status(400).json({ error: 'Invalid OTP' });
  }

  if (new Date(otpRecord.expiresAt).getTime() < Date.now()) {
    return res.status(400).json({ error: 'OTP has expired' });
  }

  const existingUser = db.prepare('SELECT id FROM users WHERE rollNumber = ? OR email = ?').get(rollNumber, email);
  if (existingUser) {
    return res.status(409).json({ error: 'A user with that roll number or email already exists' });
  }

  const passwordHash = bcrypt.hashSync(password, 10);
  const inserted = db.prepare(`
    INSERT INTO users (rollNumber, name, email, passwordHash, role)
    VALUES (?, ?, ?, ?, ?)
  `).run(rollNumber, name, email, passwordHash, 'student');

  db.prepare('UPDATE email_otps SET used = 1 WHERE id = ?').run(otpRecord.id);

  const user = db.prepare('SELECT * FROM users WHERE id = ?').get(inserted.lastInsertRowid);
  const token = jwt.sign({ id: user.id, rollNumber: user.rollNumber, role: user.role }, JWT_SECRET, { expiresIn: '8h' });
  res.status(201).json({ token, user: { id: user.id, rollNumber: user.rollNumber, name: user.name, role: user.role, email: user.email } });
});

app.get('/api/auth/me', authenticate, (req: any, res) => {
  res.json({ user: req.user });
});

app.get('/api/equipment', (_req, res) => {
  const items = db.prepare('SELECT * FROM equipment ORDER BY createdAt DESC').all();
  res.json(items);
});

app.post('/api/equipment', authenticate, adminOnly, (req, res) => {
  const { name, category, description, quantity, status } = req.body;
  if (!name || !category) {
    return res.status(400).json({ error: 'Name and category are required' });
  }

  const inserted = db.prepare(`
    INSERT INTO equipment (name, category, description, quantity, status)
    VALUES (?, ?, ?, ?, ?)
  `).run(name, category, description || '', Number(quantity || 1), status || 'available');

  const item = db.prepare('SELECT * FROM equipment WHERE id = ?').get(inserted.lastInsertRowid);
  res.status(201).json(item);
});

app.get('/api/bookings', authenticate, (req: any, res) => {
  // ORDER BY has to stay last — appending a WHERE after it is a syntax error.
  const baseQuery = `
    SELECT b.*, e.name AS equipmentName
    FROM bookings b
    LEFT JOIN equipment e ON e.id = b.equipmentId
  `;
  const orderBy = ' ORDER BY b.slotDate ASC, b.startTime ASC';

  if (req.user.role === 'admin') {
    const bookings = db.prepare(baseQuery + orderBy).all();
    return res.json(bookings);
  }

  const bookings = db
    .prepare(`${baseQuery} WHERE (b.requestStatus = 'open' OR b.studentRollNumber = ?)${orderBy}`)
    .all(req.user.rollNumber);
  res.json(bookings);
});

app.post('/api/bookings', authenticate, adminOnly, (req, res) => {
  const { equipmentId, slotDate, startTime, endTime, notes } = req.body;
  if (!equipmentId || !slotDate || !startTime || !endTime) {
    return res.status(400).json({ error: 'Equipment, date and time are required' });
  }

  const inserted = db.prepare(`
    INSERT INTO bookings (equipmentId, slotDate, startTime, endTime, studentRollNumber, requestStatus, status, notes)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `).run(equipmentId, slotDate, startTime, endTime, null, 'open', 'booked', notes || '');

  const booking = db.prepare(`
    SELECT b.*, e.name AS equipmentName
    FROM bookings b
    LEFT JOIN equipment e ON e.id = b.equipmentId
    WHERE b.id = ?
  `).get(inserted.lastInsertRowid);
  res.status(201).json(booking);
});

app.post('/api/bookings/:id/request', authenticate, (req: any, res) => {
  const { id } = req.params;
  const booking = db.prepare('SELECT * FROM bookings WHERE id = ?').get(id);
  if (!booking) {
    return res.status(404).json({ error: 'Slot not found' });
  }
  if (booking.requestStatus !== 'open') {
    return res.status(400).json({ error: 'Slot is not available for request' });
  }

  db.prepare(`
    UPDATE bookings
    SET studentRollNumber = ?, requestStatus = 'pending'
    WHERE id = ?
  `).run(req.user.rollNumber, id);

  const updated = db.prepare(`
    SELECT b.*, e.name AS equipmentName
    FROM bookings b
    LEFT JOIN equipment e ON e.id = b.equipmentId
    WHERE b.id = ?
  `).get(id);
  res.json(updated);
});

app.put('/api/bookings/:id', authenticate, adminOnly, (req, res) => {
  const { id } = req.params;
  const { requestStatus, status, notes, studentRollNumber } = req.body;
  const booking = db.prepare('SELECT * FROM bookings WHERE id = ?').get(id);
  if (!booking) {
    return res.status(404).json({ error: 'Slot not found' });
  }

  let equipment = db.prepare('SELECT * FROM equipment WHERE id = ?').get(booking.equipmentId);
  if (!equipment) {
    return res.status(404).json({ error: 'Equipment not found' });
  }

  if (requestStatus === 'approved' && booking.requestStatus !== 'approved') {
    if (!booking.studentRollNumber) {
      return res.status(400).json({ error: 'Cannot approve a slot without a requesting student' });
    }
    if (equipment.quantity <= 0) {
      return res.status(400).json({ error: 'Equipment is unavailable' });
    }
    db.prepare('UPDATE equipment SET quantity = ?, status = ? WHERE id = ?').run(
      equipment.quantity - 1,
      equipment.quantity - 1 <= 0 ? 'unavailable' : equipment.status,
      equipment.id
    );
  }

  const updatedStudentRollNumber = req.body.hasOwnProperty('studentRollNumber') ? studentRollNumber : booking.studentRollNumber;
  db.prepare(`
    UPDATE bookings
    SET requestStatus = ?, status = ?, notes = COALESCE(?, notes), studentRollNumber = ?
    WHERE id = ?
  `).run(
    requestStatus || booking.requestStatus,
    status || booking.status,
    notes || null,
    updatedStudentRollNumber,
    id
  );

  const updated = db.prepare(`
    SELECT b.*, e.name AS equipmentName
    FROM bookings b
    LEFT JOIN equipment e ON e.id = b.equipmentId
    WHERE b.id = ?
  `).get(id);
  res.json(updated);
});

app.get('/api/issues', authenticate, (req: any, res) => {
  // ORDER BY has to stay last — appending a WHERE after it is a syntax error.
  const baseQuery = `
    SELECT i.*, e.name AS equipmentName
    FROM issues i
    LEFT JOIN equipment e ON e.id = i.equipmentId
  `;
  const orderBy = ' ORDER BY i.createdAt DESC';

  if (req.user.role === 'admin') {
    const issues = db.prepare(baseQuery + orderBy).all();
    return res.json(issues);
  }

  const issues = db
    .prepare(`${baseQuery} WHERE i.reportedByRollNumber = ?${orderBy}`)
    .all(req.user.rollNumber);
  res.json(issues);
});

app.post('/api/issues', authenticate, (req: any, res) => {
  const { equipmentId, description, severity } = req.body;
  if (!equipmentId || !description) {
    return res.status(400).json({ error: 'Equipment and description are required' });
  }

  const inserted = db.prepare(`
    INSERT INTO issues (equipmentId, reportedByRollNumber, description, severity)
    VALUES (?, ?, ?, ?)
  `).run(equipmentId, req.user.rollNumber, description, severity || 'medium');

  const issue = db.prepare(`
    SELECT i.*, e.name AS equipmentName
    FROM issues i
    LEFT JOIN equipment e ON e.id = i.equipmentId
    WHERE i.id = ?
  `).get(inserted.lastInsertRowid);
  res.status(201).json(issue);
});

app.put('/api/issues/:id', authenticate, adminOnly, (req, res) => {
  const { status, adminComment } = req.body;
  const { id } = req.params;
  db.prepare(`
    UPDATE issues
    SET status = ?, adminComment = ?, resolvedAt = CASE WHEN ? = 'resolved' THEN CURRENT_TIMESTAMP ELSE resolvedAt END
    WHERE id = ?
  `).run(status || 'open', adminComment || '', status || 'open', id);
  const issue = db.prepare(`
    SELECT i.*, e.name AS equipmentName
    FROM issues i
    LEFT JOIN equipment e ON e.id = i.equipmentId
    WHERE i.id = ?
  `).get(id);
  res.json(issue);
});

app.put('/api/auth/password', authenticate, (req: any, res) => {
  const { currentPassword, newPassword } = req.body;
  if (!currentPassword || !newPassword) {
    return res.status(400).json({ error: 'Current and new password are required' });
  }

  const user = db.prepare('SELECT * FROM users WHERE id = ?').get(req.user.id);
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }

  const valid = bcrypt.compareSync(currentPassword, user.passwordHash);
  if (!valid) {
    return res.status(401).json({ error: 'Current password is incorrect' });
  }

  const hashed = bcrypt.hashSync(newPassword, 10);
  db.prepare('UPDATE users SET passwordHash = ? WHERE id = ?').run(hashed, user.id);
  res.json({ ok: true });
});

app.use(express.static(path.resolve(process.cwd(), 'dist')));
app.get('*', (_req, res) => {
  res.sendFile(path.resolve(process.cwd(), 'dist', 'index.html'));
});

app.listen(port, () => {
  console.log(`Equipment system running on port ${port}`);
});
