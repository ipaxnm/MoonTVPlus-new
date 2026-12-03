#!/usr/bin/env bash
# Patch _worker.js to serve static assets via env.ASSETS.fetch()
set -euo pipefail

PATCH_FILE=".open-next/assets/_worker.js"

python3 - <<'PYEOF'
from pathlib import Path
p = Path(".open-next/assets/_worker.js")
s = p.read_text()

anchor = "            // - `Request`s are handled by the Next server"
patch = """            // Serve static assets directly from Pages edge network (skip API routes)
            if (!url.pathname.startsWith('/api/')) {
                try {
                    const assetResponse = await env.ASSETS.fetch(request);
                    if (assetResponse.status !== 404) {
                        return assetResponse;
                    }
                } catch {
                    // Fall through to Next.js handler
                }
            }
"""

if patch not in s:
    s = s.replace(anchor, patch + anchor, 1)
    p.write_text(s)
    print("Patched _worker.js for static asset serving")
else:
    print("Already patched")
PYEOF
