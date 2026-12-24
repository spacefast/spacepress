// Two components of one file read the same `sharedState`. The second one's store loads after the first changed it.
import { pathToFileURL } from "node:url";

export default async function (fake) {
  const add = () => fake.within({}, () => fake.stores.get("clients/BasketAdd").actions.click1());
  await add();
  await import(pathToFileURL(process.env.SP_SECOND_STORE).href);
  const total = () => fake.within({}, () => fake.stores.get("clients/BasketTotal").state.label);
  const out = [await total()];
  await add();
  out.push(await total());
  return out;
}
