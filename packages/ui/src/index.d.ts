export interface TabItem {
  id: string;
  label: string;
  content: unknown;
}

export interface TabsProps {
  items: readonly TabItem[];
  defaultTab?: string;
  label?: string;
  id?: string;
  className?: string;
}

export interface DisclosureProps {
  summary: unknown;
  defaultOpen?: boolean;
  id?: string;
  className?: string;
  children?: unknown;
}

export interface ModalProps {
  trigger: unknown;
  title?: string;
  defaultOpen?: boolean;
  closeLabel?: string;
  id?: string;
  className?: string;
  children?: unknown;
}

export interface CopyButtonProps {
  text: string;
  label?: string;
  copiedLabel?: string;
  timeout?: number;
  id?: string;
  className?: string;
  children?: unknown;
}

export interface ThemeToggleProps {
  defaultTheme?: "light" | "dark" | "system";
  storageKey?: string;
  lightLabel?: string;
  darkLabel?: string;
  label?: string;
  id?: string;
  className?: string;
}

export declare function Tabs(props: TabsProps): any;
export declare function Disclosure(props: DisclosureProps): any;
export declare function Modal(props: ModalProps): any;
export declare function CopyButton(props: CopyButtonProps): any;
export declare function ThemeToggle(props: ThemeToggleProps): any;
