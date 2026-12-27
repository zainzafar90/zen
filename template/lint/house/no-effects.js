const EFFECTS = ["useEffect", "useLayoutEffect", "useInsertionEffect"];

const INSTEAD = [
  "Effects are not allowed. Use instead:",
  "value from props or state -> compute it during render;",
  "server data -> useQuery or useMutation;",
  "reacting to a click or submit -> the event handler;",
  "reset on id change -> key={id};",
  "DOM node or outside widget -> a ref callback that returns cleanup;",
  "outside store -> useSyncExternalStore.",
].join(" ");

export const effectImports = { name: "react", importNames: EFFECTS, message: INSTEAD };
export const effectProperties = EFFECTS.map((property) => ({ object: "React", property, message: INSTEAD }));
