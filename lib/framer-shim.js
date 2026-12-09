// Local shim for Framer's property controls so Framer code components run natively in Next.js
export const ControlType = {
  String: "string",
  Number: "number",
  Boolean: "boolean",
  Color: "color",
  Enum: "enum",
  Array: "array",
  Object: "object",
  Font: "font",
  Image: "image",
  File: "file",
  ComponentInstance: "componentInstance",
  EventHandler: "eventHandler",
  Transition: "transition",
};

export function addPropertyControls(component, controls) {
  if (component) {
    component.propertyControls = controls;
  }
}

