import { ClosingBanner } from "../../components/closing-banner";
import { MembersOnly } from "../../components/members-only";
export const editable = true;
export const access = "admin";
export default function Members() { return <main><MembersOnly /><ClosingBanner /></main>; }
