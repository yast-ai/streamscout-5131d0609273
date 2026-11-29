import type { Answer, Sources, Storage } from './app.contract.d.ts';
import { catalog } from './catalog';

const file = 'app:/data/watchlist.json';
export const grants = `fs.read ${file}\nfs.write ${file}`;
async function read(storage: Storage): Promise<string[]> {
  try {
    return JSON.parse(new TextDecoder().decode(await storage.fs.readFile(file)));
  } catch (error) {
    if ((error as { code?: string }).code === 'ENOENT') return [];
    throw error;
  }
}

const sources: Sources = {
  loadCatalog: () => catalog,
  loadSaved: (_args, _store, storage) => read(storage),
  updateSaved: async ([id, enabled], _store, storage) => {
    if (!catalog.some(item => item.id === id)) throw new Error('Unknown title');
    const current = await read(storage);
    const next = enabled ? [...new Set([...current, id])] : current.filter(item => item !== id);
    await storage.fs.atomicWriteFile(file, new TextEncoder().encode(JSON.stringify(next)));
    return { ok: true };
  },
};

export const answer: Answer = (source, args, store, storage, native) =>
  sources[source](args, store, storage, native);
