import { createContext } from "react";

export const Total = createContext<{ total: number; add: () => void }>({ total: -1, add() {} });
