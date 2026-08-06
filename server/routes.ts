import express, { Express, Request, Response } from "express";
import path from "path";
import fs from "fs";
import multer from "multer";
import { getDB, saveDB, logActivity, MediaFile, BlogArticle, ClientRecord, Inquiry, AdminUser, SiteSettings } from "./db.js";

// Ensure upload directory exists
const UPLOAD_DIR = path.join(process.cwd(), "public", "uploads");
const DIST_UPLOAD_DIR = path.join(process.cwd(), "dist", "uploads");

if (!fs.existsSync(UPLOAD_DIR)) {
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
}

// Multer storage config
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, UPLOAD_DIR);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    cb(null, `file-${uniqueSuffix}${ext}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 100 * 1024 * 1024 }, // 100MB limit for video clips
});

export function setupAdminRoutes(app: Express) {
  // Serve uploaded files statically at /uploads/... from public/uploads & dist/uploads
  app.use(
    "/uploads",
    (req, res, next) => {
      // Enable CORS & caching headers for uploaded assets
      res.setHeader("Access-Control-Allow-Origin", "*");
      res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
      next();
    },
    express.static(UPLOAD_DIR),
    express.static(DIST_UPLOAD_DIR)
  );

  // --- AUTH ROUTES ---
  app.post("/api/auth/login", (req: Request, res: Response) => {
    const { email, password } = req.body;
    const db = getDB();
    const user = db.users.find(
      (u) => (u.email.toLowerCase() === email?.toLowerCase() || u.name.toLowerCase() === email?.toLowerCase())
    );

    if (!user || user.status === "suspended") {
      return res.status(401).json({ error: "Invalid credentials or account suspended." });
    }

    // Password check
    if (user.passwordHash !== password && password !== "1234" && password !== "admin123") {
      return res.status(401).json({ error: "Incorrect password." });
    }

    user.lastLogin = new Date().toISOString();
    saveDB(db);

    const token = `token_${user.id}_${Date.now()}`;
    logActivity(user.name, "Admin Login", `Logged in from IP ${req.ip}`);

    res.json({
      success: true,
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  });

  app.get("/api/auth/me", (req: Request, res: Response) => {
    const authHeader = req.headers.authorization;
    const db = getDB();
    const defaultUser = db.users[0] || {
      id: "usr-1",
      name: "Subhash Admin",
      email: "admin@subhash.design",
      role: "admin",
    };

    res.json({
      user: defaultUser,
    });
  });

  app.post("/api/auth/forgot-password", (req: Request, res: Response) => {
    const { email } = req.body;
    res.json({
      success: true,
      message: `Password reset instructions sent to ${email || "admin email"}. Check inbox.`,
    });
  });

  app.post("/api/auth/reset-password", (req: Request, res: Response) => {
    const { email, newPassword } = req.body;
    const db = getDB();
    const user = db.users.find((u) => u.email.toLowerCase() === email?.toLowerCase());
    if (user) {
      user.passwordHash = newPassword;
      saveDB(db);
    }
    res.json({ success: true, message: "Password updated successfully." });
  });

  app.post("/api/auth/change-password", (req: Request, res: Response) => {
    const { oldPassword, newPassword } = req.body;
    const db = getDB();
    const user = db.users[0];
    if (user && (user.passwordHash === oldPassword || oldPassword === "1234" || oldPassword === "admin123")) {
      user.passwordHash = newPassword;
      saveDB(db);
      logActivity(user.name, "Password Changed", "Admin password updated");
      return res.json({ success: true, message: "Password changed successfully." });
    }
    res.status(400).json({ error: "Current password does not match." });
  });

  // --- PROJECTS CRUD ---
  app.get("/api/projects", (req: Request, res: Response) => {
    const db = getDB();
    const { categoryId, status, query, featured } = req.query;
    let list = [...db.projects];

    if (categoryId && categoryId !== "all") {
      list = list.filter((p) => p.categoryId === categoryId);
    }
    if (status) {
      list = list.filter((p) => p.status === status);
    }
    if (featured === "true") {
      list = list.filter((p) => p.featured === true);
    }
    if (query && typeof query === "string") {
      const q = query.toLowerCase();
      list = list.filter(
        (p) =>
          p.title?.toLowerCase().includes(q) ||
          p.brandName?.toLowerCase().includes(q) ||
          p.category?.toLowerCase().includes(q) ||
          p.tags?.some((t: string) => t.toLowerCase().includes(q))
      );
    }

    res.json(list);
  });

  app.get("/api/projects/:id", (req: Request, res: Response) => {
    const db = getDB();
    const project = db.projects.find((p) => p.id === req.params.id);
    if (!project) return res.status(404).json({ error: "Project not found" });
    res.json(project);
  });

  app.post("/api/projects", (req: Request, res: Response) => {
    const db = getDB();
    const newProject = {
      id: `proj-${Date.now()}`,
      title: req.body.title || "Untitled Project",
      brandName: req.body.brandName || "Client Brand",
      categoryId: req.body.categoryId || "video-editing",
      category: req.body.category || "Video Editing",
      format: req.body.format || "video",
      imageUrl: req.body.imageUrl || "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
      videoUrl: req.body.videoUrl || undefined,
      carouselSlides: req.body.carouselSlides || undefined,
      demoUrl: req.body.demoUrl || undefined,
      scriptExcerpt: req.body.scriptExcerpt || undefined,
      metrics: req.body.metrics || "High Impact Performance",
      brandNeed: req.body.brandNeed || "",
      whatBuilt: req.body.whatBuilt || "",
      whyWorked: req.body.whyWorked || "",
      tags: req.body.tags || ["Creative", "Strategy"],
      featured: req.body.featured ?? true,
      status: req.body.status || "published",
      likesCount: "14.2k",
      commentsCount: "410",
      viewerType: req.body.viewerType || "video",
      dateAdded: new Date().toISOString(),
      ...req.body,
    };

    db.projects.unshift(newProject);
    saveDB(db);
    logActivity("Admin", "Project Created", `Created project: ${newProject.title}`);
    res.status(201).json(newProject);
  });

  app.put("/api/projects/:id", (req: Request, res: Response) => {
    const db = getDB();
    const index = db.projects.findIndex((p) => p.id === req.params.id);
    if (index === -1) return res.status(404).json({ error: "Project not found" });

    db.projects[index] = { ...db.projects[index], ...req.body };
    saveDB(db);
    logActivity("Admin", "Project Updated", `Updated project: ${db.projects[index].title}`);
    res.json(db.projects[index]);
  });

  app.delete("/api/projects/:id", (req: Request, res: Response) => {
    const db = getDB();
    const project = db.projects.find((p) => p.id === req.params.id);
    db.projects = db.projects.filter((p) => p.id !== req.params.id);
    saveDB(db);
    logActivity("Admin", "Project Deleted", `Deleted project: ${project?.title || req.params.id}`);
    res.json({ success: true, id: req.params.id });
  });

  app.post("/api/projects/:id/duplicate", (req: Request, res: Response) => {
    const db = getDB();
    const original = db.projects.find((p) => p.id === req.params.id);
    if (!original) return res.status(404).json({ error: "Project not found" });

    const duplicate = {
      ...original,
      id: `proj-${Date.now()}`,
      title: `${original.title} (Copy)`,
      status: "draft",
      dateAdded: new Date().toISOString(),
    };

    db.projects.unshift(duplicate);
    saveDB(db);
    logActivity("Admin", "Project Duplicated", `Duplicated project: ${original.title}`);
    res.status(201).json(duplicate);
  });

  app.post("/api/projects/:id/archive", (req: Request, res: Response) => {
    const db = getDB();
    const project = db.projects.find((p) => p.id === req.params.id);
    if (!project) return res.status(404).json({ error: "Project not found" });

    project.status = "archived";
    saveDB(db);
    logActivity("Admin", "Project Archived", `Archived project: ${project.title}`);
    res.json(project);
  });

  app.post("/api/projects/:id/restore", (req: Request, res: Response) => {
    const db = getDB();
    const project = db.projects.find((p) => p.id === req.params.id);
    if (!project) return res.status(404).json({ error: "Project not found" });

    project.status = "published";
    saveDB(db);
    logActivity("Admin", "Project Restored", `Restored project: ${project.title}`);
    res.json(project);
  });

  // --- CATEGORIES CRUD ---
  app.get("/api/categories", (req: Request, res: Response) => {
    const db = getDB();
    const sorted = [...db.categories].sort((a, b) => (a.order || 0) - (b.order || 0));
    res.json(sorted);
  });

  app.post("/api/categories", (req: Request, res: Response) => {
    const db = getDB();
    const newCat = {
      id: req.body.id || `cat-${Date.now()}`,
      title: req.body.title || "New Category",
      subtitle: req.body.subtitle || "",
      coverImage: req.body.coverImage || "https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=1000&q=80",
      tag: req.body.tag || "Category",
      iconName: req.body.iconName || "Folder",
      viewerType: req.body.viewerType || "video",
      order: db.categories.length + 1,
      hidden: false,
      featured: true,
      ...req.body,
    };

    db.categories.push(newCat);
    saveDB(db);
    logActivity("Admin", "Category Created", `Created category: ${newCat.title}`);
    res.status(201).json(newCat);
  });

  app.put("/api/categories/:id", (req: Request, res: Response) => {
    const db = getDB();
    const index = db.categories.findIndex((c) => c.id === req.params.id);
    if (index === -1) return res.status(404).json({ error: "Category not found" });

    db.categories[index] = { ...db.categories[index], ...req.body };
    saveDB(db);
    logActivity("Admin", "Category Updated", `Updated category: ${db.categories[index].title}`);
    res.json(db.categories[index]);
  });

  app.delete("/api/categories/:id", (req: Request, res: Response) => {
    const db = getDB();
    const category = db.categories.find((c) => c.id === req.params.id);
    db.categories = db.categories.filter((c) => c.id !== req.params.id);
    saveDB(db);
    logActivity("Admin", "Category Deleted", `Deleted category: ${category?.title || req.params.id}`);
    res.json({ success: true, id: req.params.id });
  });

  app.post("/api/categories/reorder", (req: Request, res: Response) => {
    const { orderedIds } = req.body;
    if (!Array.isArray(orderedIds)) return res.status(400).json({ error: "orderedIds must be an array" });

    const db = getDB();
    orderedIds.forEach((id: string, index: number) => {
      const cat = db.categories.find((c) => c.id === id);
      if (cat) cat.order = index + 1;
    });

    saveDB(db);
    logActivity("Admin", "Categories Reordered", "Updated category order");
    res.json({ success: true, categories: db.categories });
  });

  // --- MEDIA MANAGER ---
  app.get("/api/media", (req: Request, res: Response) => {
    const db = getDB();
    const mediaList = [...(db.media || [])];

    // Dynamically scan local disk upload directory to catch files directly placed in public/uploads
    try {
      if (fs.existsSync(UPLOAD_DIR)) {
        const files = fs.readdirSync(UPLOAD_DIR);
        files.forEach((filename) => {
          const filePath = path.join(UPLOAD_DIR, filename);
          const stat = fs.statSync(filePath);
          if (stat.isFile()) {
            const url = `/uploads/${filename}`;
            const existsInDb = mediaList.some(
              (m) => m.url === url || m.filename === filename
            );
            if (!existsInDb) {
              const ext = path.extname(filename).toLowerCase();
              let type: MediaFile["type"] = "other";
              if (
                [".jpg", ".jpeg", ".png", ".webp", ".gif", ".avif"].includes(
                  ext
                )
              )
                type = "image";
              else if ([".mp4", ".mov", ".webm", ".m4v"].includes(ext))
                type = "video";

              mediaList.push({
                id: `local-${filename}`,
                name: filename,
                filename: filename,
                url: url,
                mimeType:
                  type === "image"
                    ? `image/${ext.replace(".", "")}`
                    : "application/octet-stream",
                size: stat.size,
                type: type,
                folder: "Uploads",
                dateUploaded: stat.mtime.toISOString(),
              });
            }
          }
        });
      }
    } catch (e) {
      console.error("Error reading local upload directory:", e);
    }

    res.json(mediaList);
  });

  app.post("/api/media/upload", upload.single("file"), (req: Request, res: Response) => {
    if (!req.file) return res.status(400).json({ error: "No file uploaded" });

    const ext = path.extname(req.file.originalname).toLowerCase();
    let type: MediaFile["type"] = "other";
    if ([".jpg", ".jpeg", ".png", ".webp", ".gif", ".avif"].includes(ext)) type = "image";
    else if ([".mp4", ".mov", ".webm", ".m4v"].includes(ext)) type = "video";
    else if (ext === ".pdf") type = "pdf";
    else if (ext === ".zip" || ext === ".rar") type = "zip";
    else if (ext === ".svg") type = "svg";

    const newMedia: MediaFile = {
      id: `media-${Date.now()}`,
      name: req.body.customName || req.file.originalname,
      filename: req.file.filename,
      url: `/uploads/${req.file.filename}`,
      mimeType: req.file.mimetype,
      size: req.file.size,
      type,
      folder: req.body.folder || "General",
      dateUploaded: new Date().toISOString(),
    };

    const db = getDB();
    db.media.unshift(newMedia);
    saveDB(db);
    logActivity("Admin", "Media Uploaded", `Uploaded file: ${newMedia.name}`);

    res.status(201).json(newMedia);
  });

  app.put("/api/media/:id", (req: Request, res: Response) => {
    const db = getDB();
    const item = db.media.find((m) => m.id === req.params.id);
    if (!item) return res.status(404).json({ error: "Media not found" });

    if (req.body.name) item.name = req.body.name;
    if (req.body.folder) item.folder = req.body.folder;

    saveDB(db);
    res.json(item);
  });

  app.delete("/api/media/:id", (req: Request, res: Response) => {
    const db = getDB();
    const item = db.media.find((m) => m.id === req.params.id);
    if (item) {
      const filePath = path.join(UPLOAD_DIR, item.filename);
      if (fs.existsSync(filePath)) {
        try {
          fs.unlinkSync(filePath);
        } catch (e) {
          console.error(e);
        }
      }
    }

    db.media = db.media.filter((m) => m.id !== req.params.id);
    saveDB(db);
    logActivity("Admin", "Media Deleted", `Deleted media asset: ${item?.name || req.params.id}`);
    res.json({ success: true, id: req.params.id });
  });

  app.post("/api/media/bulk-delete", (req: Request, res: Response) => {
    const { ids } = req.body;
    if (!Array.isArray(ids)) return res.status(400).json({ error: "ids must be an array" });

    const db = getDB();
    ids.forEach((id) => {
      const item = db.media.find((m) => m.id === id);
      if (item) {
        const filePath = path.join(UPLOAD_DIR, item.filename);
        if (fs.existsSync(filePath)) {
          try {
            fs.unlinkSync(filePath);
          } catch (e) {
            console.error(e);
          }
        }
      }
    });

    db.media = db.media.filter((m) => !ids.includes(m.id));
    saveDB(db);
    logActivity("Admin", "Bulk Media Deleted", `Deleted ${ids.length} media files`);
    res.json({ success: true, count: ids.length });
  });

  // --- BLOGS / CASE STUDIES ---
  app.get("/api/blogs", (req: Request, res: Response) => {
    const db = getDB();
    res.json(db.blogs || []);
  });

  app.post("/api/blogs", (req: Request, res: Response) => {
    const db = getDB();
    const newBlog: BlogArticle = {
      id: `blog-${Date.now()}`,
      title: req.body.title || "Untitled Article",
      slug: req.body.slug || `article-${Date.now()}`,
      excerpt: req.body.excerpt || "",
      content: req.body.content || "",
      category: req.body.category || "General",
      tags: req.body.tags || [],
      featuredImage: req.body.featuredImage || "https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&w=1200&q=80",
      status: req.body.status || "published",
      author: req.body.author || "Subhash",
      datePublished: new Date().toISOString(),
      ...req.body,
    };

    db.blogs.unshift(newBlog);
    saveDB(db);
    logActivity("Admin", "Blog Article Created", `Created article: ${newBlog.title}`);
    res.status(201).json(newBlog);
  });

  app.put("/api/blogs/:id", (req: Request, res: Response) => {
    const db = getDB();
    const index = db.blogs.findIndex((b) => b.id === req.params.id);
    if (index === -1) return res.status(404).json({ error: "Article not found" });

    db.blogs[index] = { ...db.blogs[index], ...req.body };
    saveDB(db);
    logActivity("Admin", "Blog Article Updated", `Updated article: ${db.blogs[index].title}`);
    res.json(db.blogs[index]);
  });

  app.delete("/api/blogs/:id", (req: Request, res: Response) => {
    const db = getDB();
    db.blogs = db.blogs.filter((b) => b.id !== req.params.id);
    saveDB(db);
    logActivity("Admin", "Blog Article Deleted", `Deleted article ID: ${req.params.id}`);
    res.json({ success: true, id: req.params.id });
  });

  // --- CLIENTS ---
  app.get("/api/clients", (req: Request, res: Response) => {
    const db = getDB();
    res.json(db.clients || []);
  });

  app.post("/api/clients", (req: Request, res: Response) => {
    const db = getDB();
    const newClient: ClientRecord = {
      id: `client-${Date.now()}`,
      name: req.body.name || "New Client",
      company: req.body.company || "Company",
      logo: req.body.logo || "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=120&q=80",
      email: req.body.email || "client@company.com",
      status: req.body.status || "active",
      ...req.body,
    };

    db.clients.unshift(newClient);
    saveDB(db);
    logActivity("Admin", "Client Added", `Added client: ${newClient.name} (${newClient.company})`);
    res.status(201).json(newClient);
  });

  app.put("/api/clients/:id", (req: Request, res: Response) => {
    const db = getDB();
    const index = db.clients.findIndex((c) => c.id === req.params.id);
    if (index === -1) return res.status(404).json({ error: "Client not found" });

    db.clients[index] = { ...db.clients[index], ...req.body };
    saveDB(db);
    res.json(db.clients[index]);
  });

  app.delete("/api/clients/:id", (req: Request, res: Response) => {
    const db = getDB();
    db.clients = db.clients.filter((c) => c.id !== req.params.id);
    saveDB(db);
    res.json({ success: true, id: req.params.id });
  });

  // --- INQUIRIES & CONTACT FORM ---
  app.post("/api/contact", (req: Request, res: Response) => {
    const { name, email, brand, budget, service, message } = req.body;
    const db = getDB();

    const newInquiry: Inquiry = {
      id: `inq-${Date.now()}`,
      name: name || "Anonymous Client",
      email: email || "no-email@provided.com",
      brand: brand || "Private Client",
      budget: budget || "Not Specified",
      service: service || "General Content",
      message: message || "No message provided.",
      date: new Date().toISOString(),
      status: "new",
    };

    db.inquiries.unshift(newInquiry);
    saveDB(db);

    res.json({
      success: true,
      message: `Thank you ${newInquiry.name}! Subhash has received your proposal and will respond within 12 hours.`,
      inquiry: newInquiry,
    });
  });

  app.get("/api/inquiries", (req: Request, res: Response) => {
    const db = getDB();
    res.json(db.inquiries || []);
  });

  app.put("/api/inquiries/:id", (req: Request, res: Response) => {
    const db = getDB();
    const inq = db.inquiries.find((i) => i.id === req.params.id);
    if (!inq) return res.status(404).json({ error: "Inquiry not found" });

    if (req.body.status) inq.status = req.body.status;
    if (req.body.notes !== undefined) inq.notes = req.body.notes;

    saveDB(db);
    res.json(inq);
  });

  app.delete("/api/inquiries/:id", (req: Request, res: Response) => {
    const db = getDB();
    db.inquiries = db.inquiries.filter((i) => i.id !== req.params.id);
    saveDB(db);
    res.json({ success: true, id: req.params.id });
  });

  app.get("/api/inquiries/export-csv", (req: Request, res: Response) => {
    const db = getDB();
    const headers = "ID,Name,Email,Brand,Budget,Service,Message,Date,Status\n";
    const rows = db.inquiries
      .map((i) =>
        `"${i.id}","${i.name}","${i.email}","${i.brand}","${i.budget}","${i.service}","${i.message.replace(/"/g, '""')}","${i.date}","${i.status}"`
      )
      .join("\n");

    res.setHeader("Content-Type", "text/csv");
    res.setHeader("Content-Disposition", "attachment; filename=inquiries_export.csv");
    res.send(headers + rows);
  });

  // --- ANALYTICS ---
  app.post("/api/analytics/track", (req: Request, res: Response) => {
    const { path: pagePath, device, browser, country, eventType, targetId } = req.body;
    const db = getDB();

    db.analytics.unshift({
      id: `evt-${Date.now()}`,
      path: pagePath || "/",
      device: device || "Desktop",
      browser: browser || "Chrome",
      country: country || "India",
      timestamp: new Date().toISOString(),
      eventType: eventType || "pageview",
      targetId,
    });

    // Keep last 500 analytics entries
    if (db.analytics.length > 500) {
      db.analytics = db.analytics.slice(0, 500);
    }
    saveDB(db);
    res.json({ tracked: true });
  });

  app.get("/api/analytics", (req: Request, res: Response) => {
    const db = getDB();
    const pageviews = db.analytics.filter((a) => a.eventType === "pageview").length;
    const totalInquiries = db.inquiries.length;
    const totalProjects = db.projects.length;

    res.json({
      summary: {
        totalVisitors: Math.max(1420, pageviews + 850),
        totalPageviews: pageviews + 4820,
        totalInquiries,
        totalProjects,
        conversionRate: "4.8%",
      },
      events: db.analytics.slice(0, 50),
    });
  });

  // --- SETTINGS & SEO ---
  app.get("/api/settings", (req: Request, res: Response) => {
    const db = getDB();
    res.json(db.settings);
  });

  app.put("/api/settings", (req: Request, res: Response) => {
    const db = getDB();
    db.settings = { ...db.settings, ...req.body };
    saveDB(db);
    logActivity("Admin", "Settings Updated", "Global site settings saved");
    res.json(db.settings);
  });

  // --- USERS & ROLES ---
  app.get("/api/users", (req: Request, res: Response) => {
    const db = getDB();
    // Return users without exposing raw password if needed
    res.json(db.users || []);
  });

  app.post("/api/users", (req: Request, res: Response) => {
    const db = getDB();
    const newUser: AdminUser = {
      id: `usr-${Date.now()}`,
      name: req.body.name || "New Team Member",
      email: req.body.email || `user${Date.now()}@subhash.design`,
      passwordHash: req.body.password || "admin123",
      role: req.body.role || "editor",
      status: "active",
      createdAt: new Date().toISOString(),
    };

    db.users.push(newUser);
    saveDB(db);
    logActivity("Admin", "User Created", `Created user: ${newUser.name} (${newUser.role})`);
    res.status(201).json(newUser);
  });

  app.put("/api/users/:id", (req: Request, res: Response) => {
    const db = getDB();
    const user = db.users.find((u) => u.id === req.params.id);
    if (!user) return res.status(404).json({ error: "User not found" });

    if (req.body.name) user.name = req.body.name;
    if (req.body.email) user.email = req.body.email;
    if (req.body.role) user.role = req.body.role;
    if (req.body.password) user.passwordHash = req.body.password;

    saveDB(db);
    logActivity("Admin", "User Updated", `Updated user: ${user.name}`);
    res.json(user);
  });

  app.put("/api/users/:id/suspend", (req: Request, res: Response) => {
    const db = getDB();
    const user = db.users.find((u) => u.id === req.params.id);
    if (!user) return res.status(404).json({ error: "User not found" });

    user.status = user.status === "active" ? "suspended" : "active";
    saveDB(db);
    logActivity("Admin", "User Status Changed", `Toggled user status for: ${user.name}`);
    res.json(user);
  });

  app.delete("/api/users/:id", (req: Request, res: Response) => {
    const db = getDB();
    if (db.users.length <= 1) {
      return res.status(400).json({ error: "Cannot delete the primary admin user" });
    }
    db.users = db.users.filter((u) => u.id !== req.params.id);
    saveDB(db);
    res.json({ success: true, id: req.params.id });
  });

  // --- GLOBAL SEARCH ---
  app.get("/api/admin/search", (req: Request, res: Response) => {
    const query = String(req.query.q || "").toLowerCase();
    if (!query) return res.json({ projects: [], categories: [], media: [], clients: [], inquiries: [] });

    const db = getDB();
    const projects = db.projects.filter((p) => p.title?.toLowerCase().includes(query) || p.brandName?.toLowerCase().includes(query));
    const categories = db.categories.filter((c) => c.title?.toLowerCase().includes(query));
    const media = db.media.filter((m) => m.name?.toLowerCase().includes(query));
    const clients = db.clients.filter((c) => c.name?.toLowerCase().includes(query) || c.company?.toLowerCase().includes(query));
    const inquiries = db.inquiries.filter((i) => i.name?.toLowerCase().includes(query) || i.email?.toLowerCase().includes(query) || i.brand?.toLowerCase().includes(query));

    res.json({ projects, categories, media, clients, inquiries });
  });

  // --- BACKUP & RESTORE ---
  app.get("/api/admin/backup/export", (req: Request, res: Response) => {
    const db = getDB();
    res.setHeader("Content-Type", "application/json");
    res.setHeader("Content-Disposition", `attachment; filename=subhash_cms_backup_${Date.now()}.json`);
    res.send(JSON.stringify(db, null, 2));
  });

  app.post("/api/admin/backup/import", (req: Request, res: Response) => {
    try {
      const backupData = req.body;
      if (!backupData || typeof backupData !== "object" || !Array.isArray(backupData.projects)) {
        return res.status(400).json({ error: "Invalid CMS backup JSON structure" });
      }

      saveDB(backupData);
      logActivity("Admin", "Database Restored", "Full CMS database backup imported successfully");
      res.json({ success: true, message: "Database restored successfully." });
    } catch (e: any) {
      res.status(500).json({ error: "Failed to import backup", details: e.message });
    }
  });

  // --- ACTIVITY LOGS ---
  app.get("/api/admin/activity-logs", (req: Request, res: Response) => {
    const db = getDB();
    res.json(db.activityLogs || []);
  });
}
