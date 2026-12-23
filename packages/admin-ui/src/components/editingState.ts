import { createContext } from "react";

import type { EditingObjects } from "../model.js";

export type FieldDrafts = {
  drafts: ReadonlyMap<string, string>;
  change: (path: string, source?: string) => void;
  valid: boolean;
};

export type FieldState = {
  objects: EditingObjects;
  operation: "create" | "update";
  validation: FieldDrafts;
  role: string;
  /** What is wrong with a value, by its field's path. */
  problems?: ReadonlyMap<string, string>;
  onUploadPendingChange?: (delta: 1 | -1) => void;
};

export const EditingState = createContext<FieldState | null>(null);
