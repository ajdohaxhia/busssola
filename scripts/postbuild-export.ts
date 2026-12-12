/**
 * Finalizza l'export statico `out/` dopo `next build`:
 * - Copia `out/404/index.html` -> `out/404.html` (così la 404 root usa il layout `(it)` con `lang="it"`).
 * - Copia `out/en/404/index.html` -> `out/en/404.html`.
 */
import fs from 'node:fs'
import path from 'node:path'

const OUT_DIR = path.join(process.cwd(), 'out')

const pairs = [
    { src: path.join(OUT_DIR, '404', 'index.html'), dest: path.join(OUT_DIR, '404.html'), label: 'out/404.html' },
    { src: path.join(OUT_DIR, 'en', '404', 'index.html'), dest: path.join(OUT_DIR, 'en', '404.html'), label: 'out/en/404.html' },
]

for (const { src, dest, label } of pairs) {
    if (fs.existsSync(src)) {
        fs.copyFileSync(src, dest)
        console.log(`✅ postbuild: creato ${label}`)
    } else {
        console.warn(`⚠️ postbuild: ${src} non trovato`)
    }
}
