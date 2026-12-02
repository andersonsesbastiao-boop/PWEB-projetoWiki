"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.supabase = exports.STORAGE_BUCKET = void 0;
require("dotenv/config");
const supabase_js_1 = require("@supabase/supabase-js");
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SECRET_KEY;
if (!supabaseUrl || !supabaseKey) {
    throw new Error("SUPABASE_URL e SUPABASE_SECRET_KEY precisam estar no .env");
}
exports.STORAGE_BUCKET = process.env.SUPABASE_BUCKET || "wiki-images";
exports.supabase = (0, supabase_js_1.createClient)(supabaseUrl, supabaseKey);
