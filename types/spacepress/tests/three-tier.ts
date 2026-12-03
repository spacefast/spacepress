import {
  sharedState,
  useEvent,
  useMount,
  useRef,
  useSignal,
  useWatch,
} from "spacepress/interactive";
import {
  CopyButton,
  Disclosure,
  Modal,
  Tabs,
  ThemeToggle,
  type TabsProps,
} from "spacepress/ui";
import {
  CopyButton as PkgCopyButton,
  Disclosure as PkgDisclosure,
  Modal as PkgModal,
  Tabs as PkgTabs,
  ThemeToggle as PkgThemeToggle,
} from "@spacepress/ui";

export const shared = sharedState({ count: 0 });

export function interactiveCheck() {
  const [count, setCount] = useSignal(0);
  const el = useRef<{ focus(): void }>(null);
  useWatch(() => {
    void count;
    void el.current;
  });
  useMount(() => () => {});
  useEvent("keydown", () => {}, "document");
  setCount((n) => n + 1);
  return count;
}

const tabsProps: TabsProps = {
  items: [
    { id: "a", label: "First", content: "One" },
    { id: "b", label: "Second", content: "Two" },
  ],
  defaultTab: "a",
  label: "Sections",
};

void Tabs(tabsProps);
void Disclosure({ summary: "Details", defaultOpen: false, children: "Body" });
void Modal({ trigger: "Open", title: "Confirm", children: "Are you sure?" });
void CopyButton({ text: "npm i spacepress", label: "Copy", copiedLabel: "Copied", timeout: 1500 });
void ThemeToggle({ defaultTheme: "system", storageKey: "theme", lightLabel: "Light", darkLabel: "Dark" });

void PkgTabs(tabsProps);
void PkgDisclosure({ summary: "More" });
void PkgModal({ trigger: "Show" });
void PkgCopyButton({ text: "hello" });
void PkgThemeToggle({ defaultTheme: "dark" });
