// Small in-memory stale-while-revalidate cache for server-side fetches.
// Replaces Next's `fetch(url, { next: { revalidate } })` data cache: a value
// is served from memory, and once it is older than `ttlMs` the next caller
// still gets the stale value while a fresh one is fetched in the background.

type Entry<T> = { value: T; time: number; refreshing?: Promise<void> };

const store = new Map<string, Entry<unknown>>();

export async function swr<T>(
	key: string,
	ttlMs: number,
	load: () => Promise<T>,
	shouldCache: (value: T) => boolean = () => true,
): Promise<T> {
	const entry = store.get(key) as Entry<T> | undefined;
	if (entry) {
		if (Date.now() - entry.time > ttlMs && !entry.refreshing) {
			entry.refreshing = load()
				.then((value) => {
					if (shouldCache(value)) store.set(key, { value, time: Date.now() });
				})
				.catch(() => {})
				.finally(() => {
					entry.refreshing = undefined;
				});
		}
		return entry.value;
	}
	const value = await load();
	if (shouldCache(value)) store.set(key, { value, time: Date.now() });
	return value;
}
