// Web Worker: führt Python (Pyodide, offline aus vendor/pyodide) aus. Läuft getrennt von der Oberfläche,
// damit eine Endlosschleife die App nicht einfriert (Oberfläche beendet den Worker mit „Stopp“).
import { loadPyodide } from '../vendor/pyodide/pyodide.mjs';

const basis = new URL('../vendor/pyodide/', import.meta.url).href;
let py = null;
const bereit = loadPyodide({ indexURL: basis }).then((p) => {
  py = p;
  py.setStdout({ batched: (text) => postMessage({ typ: 'out', text }) });
  py.setStderr({ batched: (text) => postMessage({ typ: 'err', text }) });
  postMessage({ typ: 'bereit', version: py.runPython('import sys; sys.version.split()[0]') });
}).catch((e) => postMessage({ typ: 'ladefehler', text: String(e && e.message || e) }));

onmessage = async (ev) => {
  const { code, eingaben } = ev.data;
  await bereit;
  if (!py) return;
  const t0 = performance.now();
  // input(): vorher eingetragene Eingaben der Reihe nach liefern
  const liste = [...(eingaben || [])];
  py.setStdin({ stdin: () => (liste.length ? liste.shift() : undefined) });
  try {
    // frischer Namensraum pro Lauf, damit alte Variablen nicht stören
    const ns = py.globals.get('dict')();
    await py.runPythonAsync(code, { globals: ns });
    ns.destroy();
    postMessage({ typ: 'fertig', ms: Math.round(performance.now() - t0) });
  } catch (e) {
    postMessage({ typ: 'fehler', text: String(e && e.message || e) });
  }
};
