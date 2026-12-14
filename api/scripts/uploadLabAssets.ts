/**
 * Upload of the STEM lab diagram/simulation images into the public 'lab-assets'
 * Supabase Storage bucket. Never commit these binaries to git — this script is
 * the only copy path from the source drop into the running app.
 *
 * The bucket key is the path relative to --source, and src/data/biologyRegistry.js
 * resolves `imagePath` against exactly that (see labAssetUrl), so point --source
 * at the drop's public/ root and the keys line up: "Biology/Class 9/foo.png",
 * "class 6/bar.png". Existing keys are skipped, never overwritten.
 *
 * Usage (from api/):
 *   npm run assets:upload-lab -- --source "../Virtual-LAB-master/Virtual-LAB-master/public" --only "Biology,class 6,Class 7,Class 8"
 *
 * --only takes comma-separated path prefixes relative to --source. The labs
 * serve Classes 6-10: Class 9-10 diagrams live under Biology/, Class 6-8 under
 * the drop's "class 6", "Class 7" and "Class 8" folders (note the lowercase
 * "class 6"). The prefixes skip the drop's loose top-level images, which no
 * diagram uses. Drop --only to upload the whole tree.
 *
 * Earlier drop (EducationAI-Games-master/src/assets) used flat "Class 9/..."
 * keys; those rows are superseded, not deleted.
 */
import 'dotenv/config';
import { createClient } from '@supabase/supabase-js';
import { readdirSync, statSync, readFileSync } from 'node:fs';
import { join, relative, extname } from 'node:path';

function arg(name: string): string | undefined {
  const idx = process.argv.indexOf(`--${name}`);
  return idx !== -1 ? process.argv[idx + 1] : undefined;
}

const CONTENT_TYPES: Record<string, string> = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
};

function walk(dir: string): string[] {
  const out: string[] = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const stat = statSync(full);
    if (stat.isDirectory()) out.push(...walk(full));
    else if (CONTENT_TYPES[extname(entry).toLowerCase()]) out.push(full);
  }
  return out;
}

async function main() {
  const sourceRoot = arg('source');
  if (!sourceRoot) throw new Error("--source <path to the drop's public/ root> is required");

  /* The drop ships images for grades the app does not serve. --only keeps the
     bucket to what the registry actually references, without moving --source
     (which would change every bucket key and break the registry's paths). */
  const only = arg('only')?.split(',').map((p) => p.trim()).filter(Boolean) ?? [];

  const supabaseUrl = process.env.SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_KEY;
  if (!supabaseUrl || !serviceKey) throw new Error('SUPABASE_URL / SUPABASE_SERVICE_KEY not set');

  const supabase = createClient(supabaseUrl, serviceKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });

  const allFiles = walk(sourceRoot);
  const files = only.length === 0
    ? allFiles
    : allFiles.filter((f) => {
        const rel = relative(sourceRoot, f).split('\\').join('/');
        return only.some((prefix) => rel === prefix || rel.startsWith(`${prefix}/`));
      });
  console.log(
    `Found ${allFiles.length} image files under ${sourceRoot}` +
    (only.length > 0 ? `; ${files.length} match --only ${only.join(',')}` : ''),
  );
  if (files.length === 0) throw new Error('Nothing to upload — check --source and --only.');

  let uploaded = 0;
  let skipped = 0;
  let failed = 0;

  for (const filePath of files) {
    const relPath = relative(sourceRoot, filePath).split('\\').join('/');
    const contentType = CONTENT_TYPES[extname(filePath).toLowerCase()];

    const { error } = await supabase.storage.from('lab-assets').upload(relPath, readFileSync(filePath), {
      contentType,
      upsert: false,
    });

    if (error) {
      if (error.message?.toLowerCase().includes('already exists')) {
        skipped++;
      } else {
        failed++;
        console.error(`FAILED ${relPath}: ${error.message}`);
      }
    } else {
      uploaded++;
    }
  }

  console.log(`Done. Uploaded ${uploaded}, skipped ${skipped} (already present), failed ${failed}.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
