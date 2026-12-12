// Serialized into QuickJS. Keep all bindings for the editable example inside this function.
async function preview(modules, state = {}) {
  const hooks = [];
  let cursor = 0;
  function useState(initial) {
    const index = cursor++;
    if (!(index in hooks)) hooks[index] = typeof initial === "function" ? initial() : initial;
    return [hooks[index], (next) => {
      hooks[index] = typeof next === "function" ? next(hooks[index]) : next;
    }];
  }

  const formState = {};
  function useMutation(action) {
    if (typeof action !== "function") throw new Error("Expected api.previewRsvp.");
    const [error, setError] = useState(null);
    return {
      error, pending: false,
      async mutate(args) {
        try {
          return await action({}, args);
        } catch (reason) {
          setError(reason);
          throw reason;
        }
      },
    };
  }
  class HttpError extends Error {
    constructor(status, code, message, path) {
      super(message);
      Object.assign(this, { status, code, path });
    }
  }

  let button, form, seats;
  function h(tag, props = {}, ...children) {
    props ??= {};
    if (typeof tag === "function") return tag({ ...props, children });
    if (typeof tag !== "string") throw new Error("Unknown component in the RSVP preview.");
    if (tag === "form") form = props;
    if (tag === "button") button = props;
    if (tag === "input" && props.name === "seats") {
      seats = String(props.value ?? state.seats ?? props.defaultValue ?? "");
      props.defaultValue = seats;
    }
    return { tag, props, children: children.flat() };
  }
  class FormData {
    get(name) { return name === "seats" ? seats ?? null : null; }
  }

  const imports = new Map([
    ["react", { useState }],
    ["spacepress", { mutation: (_, handler) => handler }],
    ["spacepress/server", { HttpError }],
    ["spacepress/app", { useFormState: () => formState }],
    ["spacepress/react", { useMutation }],
  ]);
  function load(file) {
    const exports = {};
    const resolve = (name) => {
      if (!imports.has(name)) throw new Error(`The RSVP preview cannot import ${name}.`);
      return imports.get(name);
    };
    new Function("exports", "require", "h", "FormData", modules[file])(exports, resolve, h, FormData);
    return exports;
  }
  const api = load("rsvp.ts");
  imports.set("../rsvp", api);
  imports.set("../_generated/api", { api });
  imports.set("./RsvpButton", load("RsvpButton.tsx"));
  const { EventCard } = load("EventCard.tsx");
  const tree = EventCard();
  if (!state.submit || button?.disabled) return tree;

  // The host checks native form validity before sending the click to QuickJS.
  const target = { form: form && { reportValidity: () => true } };
  let prevented = false;
  await button?.onClick?.({ target, currentTarget: target, preventDefault() { prevented = true; } });
  if (!prevented && form?.action) {
    try {
      formState.result = await form.action({}, { seats: Number(seats) });
    } catch (error) {
      formState.error = error;
    }
    hooks.length = 0;
  }
  cursor = 0;
  return EventCard();
}
