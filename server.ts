import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { JSONFilePreset } from "lowdb/node";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const JWT_SECRET = process.env.JWT_SECRET || "flipbook-secret-key";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Initialize simulated DB
  const defaultData = { 
    users: [], 
    books: [], 
    progress: [] 
  };
  const db = await JSONFilePreset('database.json', defaultData);

  app.use(express.json());

  // Middleware to authenticate JWT
  const authenticateToken = (req: any, res: any, next: any) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) return res.sendStatus(401);

    jwt.verify(token, JWT_SECRET, (err: any, user: any) => {
      if (err) return res.sendStatus(403);
      req.user = user;
      next();
    });
  };

  // Auth Routes
  app.post("/api/auth/signup", async (req, res) => {
    const { username, email, password } = req.body;
    const existingUser = db.data.users.find(u => u.email === email);
    if (existingUser) return res.status(400).json({ error: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = { id: Date.now().toString(), username, email, password: hashedPassword, isAdmin: false };
    
    db.data.users.push(newUser);
    await db.write();

    const token = jwt.sign({ id: newUser.id, username, isAdmin: newUser.isAdmin }, JWT_SECRET);
    res.json({ token, user: { id: newUser.id, username, isAdmin: newUser.isAdmin } });
  });

  app.post("/api/auth/login", async (req, res) => {
    const { email, password } = req.body;
    const user = db.data.users.find(u => u.email === email);
    if (!user) return res.status(400).json({ error: "User not found" });

    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) return res.status(400).json({ error: "Invalid password" });

    const token = jwt.sign({ id: user.id, username: user.username, isAdmin: user.isAdmin }, JWT_SECRET);
    res.json({ token, user: { id: user.id, username: user.username, isAdmin: user.isAdmin } });
  });

  // Book Routes (Admin protected normally, but open for trial)
  app.get("/api/books", (req, res) => {
    res.json(db.data.books);
  });

  app.post("/api/books", authenticateToken, async (req, res) => {
    if (!(req as any).user.isAdmin) return res.status(403).json({ error: "Admin access required" });
    const book = { ...req.body, id: Date.now().toString(), createdAt: new Date().toISOString() };
    db.data.books.push(book);
    await db.write();
    res.json(book);
  });

  // Progress Routes
  app.get("/api/progress/:bookId", authenticateToken, (req, res) => {
    const progress = db.data.progress.find(p => p.userId === (req as any).user.id && p.bookId === req.params.bookId);
    res.json(progress || { page: 0 });
  });

  app.post("/api/progress", authenticateToken, async (req, res) => {
    const { bookId, page } = req.body;
    const index = db.data.progress.findIndex(p => p.userId === (req as any).user.id && p.bookId === bookId);
    
    if (index > -1) {
      db.data.progress[index].page = page;
      db.data.progress[index].updatedAt = new Date().toISOString();
    } else {
      db.data.progress.push({ userId: (req as any).user.id, bookId, page, updatedAt: new Date().toISOString() });
    }
    
    await db.write();
    res.json({ status: "success" });
  });

  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
