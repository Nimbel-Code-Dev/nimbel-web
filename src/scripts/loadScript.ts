const scripts = new Map<string, Promise<void>>();

export function loadScript(src: string): Promise<void> {
  const pending = scripts.get(src);
  if (pending) return pending;

  const promise = new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = src;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => {
      scripts.delete(src);
      reject(new Error(`No se pudo cargar ${src}`));
    };
    document.head.append(script);
  });
  scripts.set(src, promise);
  return promise;
}
