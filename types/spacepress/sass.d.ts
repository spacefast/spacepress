// Sass, in the React code of an imported app, which the browser build compiles (src/typecheck.rs).
declare module "*.module.scss" {
  const classes: { readonly [className: string]: string };
  export default classes;
}
declare module "*.module.sass" {
  const classes: { readonly [className: string]: string };
  export default classes;
}
declare module "*.scss" {}
declare module "*.sass" {}
