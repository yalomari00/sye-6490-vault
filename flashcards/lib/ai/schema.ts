import { z } from "zod";

type Node = { type?: unknown; properties?: Record<string, Node>; items?: Node; [k: string]: unknown };

// JSON Schema for OpenAI strict mode and Gemini: every object closed, every property required.
export function strictJsonSchema(schema: z.ZodType): Record<string, unknown> {
  const root = z.toJSONSchema(schema) as Node;
  delete root.$schema;
  const walk = (n: Node | undefined) => {
    if (!n || typeof n !== "object") return;
    if (n.type === "object" && n.properties) {
      n.additionalProperties = false;
      n.required = Object.keys(n.properties);
      Object.values(n.properties).forEach(walk);
    }
    if (n.items) walk(n.items);
  };
  walk(root);
  return root;
}

export function parseJson<S extends z.ZodType>(schema: S, text: string): z.infer<S> | null {
  try {
    const r = schema.safeParse(JSON.parse(text));
    return r.success ? r.data : null;
  } catch {
    return null;
  }
}
