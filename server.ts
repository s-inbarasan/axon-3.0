import express from "express";
import path from "path";
import { createClient } from "@supabase/supabase-js";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;
  const requestWindows = new Map<string, { count: number; resetAt: number }>();

  app.use(express.json({ limit: '50mb' }));
  app.use(express.urlencoded({ extended: true, limit: '50mb' }));

  // API routes
  app.get("/api/health", (req, res) => {
    console.log("Health check env status:", {
      GOOGLE_API_KEY: !!process.env.GOOGLE_API_KEY,
      GEMINI: !!process.env.GEMINI_API_KEY,
      SUPABASE_URL: !!process.env.VITE_SUPABASE_URL,
      SUPABASE_ANON: !!process.env.VITE_SUPABASE_ANON_KEY
    });
    res.json({ 
      status: "ok", 
      config: {
        gemini: !!(process.env.GOOGLE_API_KEY || process.env.GEMINI_API_KEY),
        supabaseUrl: !!process.env.VITE_SUPABASE_URL,
        supabaseAnonKey: !!process.env.VITE_SUPABASE_ANON_KEY,
      }
    });
  });

  // Proxy for Gemini to keep the API key on the server
  app.post("/api/ai/generate", async (req, res) => {
    try {
      const authorization = req.headers.authorization || "";
      const accessToken = authorization.startsWith("Bearer ") ? authorization.slice(7) : "";
      if (!accessToken) return res.status(401).json({ error: "Sign in is required to use AXON AI." });

      const supabaseUrl = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
      const supabaseAnonKey = process.env.SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY;
      if (!supabaseUrl || !supabaseAnonKey) {
        return res.status(503).json({ error: "Supabase authentication is not configured on the server." });
      }

      const authClient = createClient(supabaseUrl, supabaseAnonKey, {
        auth: { persistSession: false, autoRefreshToken: false }
      });
      const { data: { user }, error: authError } = await authClient.auth.getUser(accessToken);
      if (authError || !user) return res.status(401).json({ error: "Your session is invalid or expired. Sign in again." });

      const now = Date.now();
      const windowState = requestWindows.get(user.id);
      if (!windowState || now >= windowState.resetAt) {
        requestWindows.set(user.id, { count: 1, resetAt: now + 60_000 });
      } else if (windowState.count >= 30) {
        return res.status(429).json({ error: "AI request limit reached. Wait a minute and try again." });
      } else {
        windowState.count += 1;
      }

      const { model, contents, config, systemInstruction } = req.body || {};
      if (!model || !contents) return res.status(400).json({ error: "Model and prompt contents are required." });
      const apiKey = process.env.GOOGLE_API_KEY || process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(500).json({ error: "GEMINI_API_KEY is not configured on the server." });
      }

      const ai = new GoogleGenAI({ apiKey });
      const response = await ai.models.generateContent({
        model: model,
        contents: contents,
        config: {
          ...config,
          systemInstruction: systemInstruction,
        }
      });

      // Extract only the needed data to avoid circular references/unserializable fields
      const result = {
        text: response.text,
        candidates: response.candidates,
        usageMetadata: response.usageMetadata
      };

      res.json(result);
    } catch (error) {
      console.error("Gemini Proxy Error:", error);
      res.status(500).json({
        error: error instanceof Error ? error.message : "Internal Server Error"
      });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(__dirname, 'dist');
    app.use(express.static(distPath));
    app.use((req, res, next) => {
      // Only serve index.html for non-API routes
      if (!req.path.startsWith('/api/')) {
        res.sendFile(path.join(distPath, 'index.html'));
      } else {
        next();
      }
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer().catch(console.error);
