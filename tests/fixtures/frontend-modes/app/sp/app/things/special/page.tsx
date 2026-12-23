// Signed-in readers only: it answers /things/special/ before [id] does.
export const access = "authenticated";

export default function Special() {
  return <h1>Special</h1>;
}
