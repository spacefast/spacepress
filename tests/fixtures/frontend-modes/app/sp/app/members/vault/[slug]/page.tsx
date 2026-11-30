import { vault } from "../../../../schema";

export const canonical = vault;

// The vault's items, under the members layout's guard: signed-out visitors are sent to sign in.
export default function VaultItem() {
  return <h1>Vault</h1>;
}
