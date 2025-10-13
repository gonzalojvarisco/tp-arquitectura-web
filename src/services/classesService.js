import { classes } from "../mocks/index.js";

export function getClass(id) {
  const response = classes.find(c => c.id == id);
  if (response) {
    return response;
  } else {
    return {}
  }
}

export function addClass(body) {
  classes.push({id: "cls_9f123456", ...body});

  return {
    id: "cls_9f123456",
    ...body
  };
}