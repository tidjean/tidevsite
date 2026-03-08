import React, { useEffect, useRef } from "react";

/**
 * Returns a realistic inter-character delay that mimics a fast human typist:
 *  - Base 15–45 ms per character
 *  - Slightly slower after structural chars ({ } ( ) ; ,)
 *  - Slightly slower before shift-key symbols
 *  - Rare 100–350 ms "micro-hesitation" bursts (thinking pause)
 */
function humanCharDelay(prevChar: string, nextChar: string): number {
    let ms = 15 + Math.random() * 30;

    // Pause after structural / punctuation chars
    if (prevChar && "{}();".includes(prevChar)) ms += 20 + Math.random() * 45;
    if (prevChar === ",") ms += 10 + Math.random() * 20;

    // Symbols that require Shift are slightly slower to reach
    if (nextChar && "<>!@#$%*|?:+=&^".includes(nextChar)) ms += 10 + Math.random() * 20;

    // ~7 % chance of a micro-hesitation (wrong key, lookup, etc.)
    if (Math.random() < 0.07) ms += 100 + Math.random() * 250;

    return ms;
}

const CODE_LINES = [
    "// TypeScript",
    "interface ApiResponse<T> {",
    "  data: T;",
    "  status: number;",
    "  message: string;",
    "}",
    "",
    "async function fetchUser(id: string): Promise<User> {",
    "  const res = await fetch(`/api/users/${id}`);",
    "  if (!res.ok) throw new Error('Not found');",
    "  return res.json();",
    "}",
    "",
    "type Handler<T = Event> = (e: T) => void;",
    "",
    "// React",
    "const [data, setData] = useState<User | null>(null);",
    "const [loading, setLoading] = useState(true);",
    "",
    "useEffect(() => {",
    "  fetchUser(userId)",
    "    .then(setData)",
    "    .finally(() => setLoading(false));",
    "}, [userId]);",
    "",
    "return loading ? <Spinner /> : <UserCard user={data} />;",
    "",
    "// JavaScript",
    "const debounce = (fn, delay) => {",
    "  let timer;",
    "  return (...args) => {",
    "    clearTimeout(timer);",
    "    timer = setTimeout(() => fn(...args), delay);",
    "  };",
    "};",
    "",
    "const sum = arr.reduce((acc, n) => acc + n, 0);",
    "const unique = [...new Set(items)];",
    "const flat = matrix.flat().filter(Boolean);",
    "",
    "// Node.js / Express",
    "import express from 'express';",
    "import { authenticate } from './middleware';",
    "",
    "const app = express();",
    "app.use(express.json());",
    "",
    "app.get('/users/:id', authenticate, async (req, res) => {",
    "  const user = await db.users.findById(req.params.id);",
    "  res.json({ success: true, data: user });",
    "});",
    "",
    "app.listen(3000, () => console.log('Server ready'));",
    "",
    "// SQL",
    "SELECT u.name, COUNT(o.id) AS order_count,",
    "       SUM(o.amount) AS total_spent",
    "FROM users u",
    "LEFT JOIN orders o ON o.user_id = u.id",
    "WHERE u.active = 1",
    "GROUP BY u.id",
    "ORDER BY total_spent DESC",
    "LIMIT 50;",
    "",
    "// Python",
    "def process_batch(items: list[dict]) -> list:",
    "    return [",
    "        {**item, 'score': compute_score(item)}",
    "        for item in items",
    "        if item.get('active', False)",
    "    ]",
    "",
    "# Shell / DevOps",
    "docker build -t myapp:latest --no-cache .",
    "docker run -d -p 3000:3000 --env-file .env myapp",
    "kubectl apply -f k8s/deployment.yaml",
    "git commit -m 'feat(auth): implement JWT refresh tokens'",
    "npm run build && npm run test -- --coverage",
    "",
    "// PHP",
    "foreach ($items as $key => $item) {",
    "    echo htmlspecialchars($item['name']);",
    "}",
    "",
    "$response = json_decode($body, true);",
    "$pdo->prepare('SELECT * FROM users WHERE id = ?');",
    "",
    "// CSS / Tailwind",
    "className='flex items-center gap-4 p-6'",
    "className='text-2xl font-bold text-primary'",
    "className='grid grid-cols-3 gap-8 mt-12'",
    "",
];

function lineColor(line: string): string {
    const t = line.trim();
    if (!t) return "#d4d4d4";
    if (t.startsWith("//") || t.startsWith("#")) return "#f472b6";
    if (/^(docker |git |kubectl |npm |yarn |pip )/.test(t)) return "#f472b6";
    if (/^SELECT|^FROM|^LEFT|^RIGHT|^JOIN|^WHERE|^GROUP|^ORDER|^LIMIT|^HAVING|^INSERT|^UPDATE|^DELETE/.test(t)) return "#60a5fa";
    if (/^(interface|type|const|let|var|function|async|return|if|else|for|while|import|export|class|await|new|throw|enum)\b/.test(t)) return "#569cd6";
    if (/^(def |class )\b/.test(t)) return "#569cd6";
    if (/^(app\.|res\.|req\.|db\.)/.test(t)) return "#4ec9b0";
    if (/^foreach|^\$/.test(t)) return "#c586c0";
    if (/^className=/.test(t)) return "#ce9178";
    return "#d4d4d4";
}

interface ColState {
    x: number;
    lineStart: number;
    lineIdx: number;
    charIdx: number;
    done: string[];
    partial: string;
    elapsed: number;
    delay: number;
    speed: number;
    alpha: number;
    maxLines: number;
}

const FONT_SIZE = 13;
const LINE_HEIGHT = 21;
const COL_WIDTH = 370;

function buildCols(width: number, height: number): ColState[] {
    const n = Math.ceil(width / COL_WIDTH) + 1;
    return Array.from({ length: n }, (_, i): ColState => {
        const maxLines = Math.floor((height - 60) / LINE_HEIGHT);
        const lineStart = (i * 17 + 5) % CODE_LINES.length;

        // Pre-fill a random number of already-typed lines so each column
        // appears to be mid-way through the code rather than starting at row 0.
        const preFilled = Math.floor(Math.random() * maxLines);
        const done: string[] = [];
        for (let l = 0; l < preFilled; l++) {
            done.push(CODE_LINES[(lineStart + l) % CODE_LINES.length]);
        }

        return {
            x: i * COL_WIDTH + 24,
            lineStart,
            lineIdx: preFilled,
            charIdx: 0,
            done,
            partial: "",
            elapsed: 0,
            delay: Math.random() * 300,   // small stagger, not column-index-scaled
            speed: humanCharDelay("", ""),
            alpha: 0.28 + Math.random() * 0.18,
            maxLines,
        };
    });
}

export const TypewriterBg: React.FC = () => {
    const ref = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = ref.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let raf: number;
        let cols: ColState[] = [];

        const FONT = `${FONT_SIZE}px 'Fira Code', 'Courier New', monospace`;

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            cols = buildCols(canvas.width, canvas.height);
        };

        resize();
        window.addEventListener("resize", resize);

        let last = 0;

        const tick = (ts: number) => {
            const dt = Math.min(ts - last, 50);
            last = ts;

            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.font = FONT;
            ctx.textBaseline = "top";

            for (const col of cols) {
                if (col.delay > 0) {
                    col.delay -= dt;
                } else {
                    col.elapsed += dt;

                    // Advance typing: emit characters based on elapsed time
                    while (col.elapsed >= col.speed) {
                        col.elapsed -= col.speed;

                        const realIdx = (col.lineStart + col.lineIdx) % CODE_LINES.length;
                        const currentLine = CODE_LINES[realIdx];

                        if (col.charIdx < currentLine.length) {
                            col.partial += currentLine[col.charIdx];
                            col.charIdx++;

                            // Recompute per-character delay → human-like rhythm
                            const prevCh = col.partial[col.partial.length - 1];
                            const nextCh = col.charIdx < currentLine.length
                                ? currentLine[col.charIdx]
                                : "";
                            col.speed = humanCharDelay(prevCh, nextCh);
                        } else {
                            // Line complete — push to done list
                            col.done.push(col.partial);
                            col.partial = "";
                            col.charIdx = 0;
                            col.lineIdx++;

                            // Column full — reset and restart with a brief pause
                            if (col.done.length >= col.maxLines) {
                                col.done = [];
                                col.lineStart = (col.lineStart + col.lineIdx) % CODE_LINES.length;
                                col.lineIdx = 0;
                                col.delay = 200 + Math.random() * 400;
                                col.alpha = 0.28 + Math.random() * 0.18;
                                col.speed = humanCharDelay("", "");
                                break;
                            }

                            // Brief inter-line pause: simulates pressing Enter + thinking
                            col.delay = 60 + Math.random() * 200;
                            col.speed = humanCharDelay("", "");
                            break;
                        }
                    }
                }

                // Draw completed lines (slightly dimmed)
                for (let li = 0; li < col.done.length; li++) {
                    const line = col.done[li];
                    if (!line) continue;
                    ctx.globalAlpha = col.alpha * 0.6;
                    ctx.fillStyle = lineColor(line);
                    ctx.fillText(line, col.x, 30 + li * LINE_HEIGHT);
                }

                // Draw partial line (active — full alpha)
                if (col.partial) {
                    const y = 30 + col.done.length * LINE_HEIGHT;
                    ctx.globalAlpha = col.alpha;
                    ctx.fillStyle = lineColor(col.partial);
                    ctx.fillText(col.partial, col.x, y);

                    // Blinking cursor
                    if (Math.sin(ts / 280) > 0) {
                        const w = ctx.measureText(col.partial).width;
                        ctx.globalAlpha = col.alpha * 0.95;
                        ctx.fillStyle = "#e2e8f0";
                        ctx.fillRect(col.x + w + 1, y + 1, 2, FONT_SIZE - 2);
                    }
                }

                ctx.globalAlpha = 1;
            }

            raf = requestAnimationFrame(tick);
        };

        raf = requestAnimationFrame(tick);

        return () => {
            cancelAnimationFrame(raf);
            window.removeEventListener("resize", resize);
        };
    }, []);

    return (
        <canvas
            ref={ref}
            aria-hidden="true"
            style={{
                position: "fixed",
                top: 0,
                left: 0,
                zIndex: 0,
                pointerEvents: "none",
            }}
        />
    );
};
