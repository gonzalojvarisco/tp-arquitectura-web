import crypto from "crypto";
import { classes, activities, commonSpaces, users, usersPerCourse } from "../mocks/index.js";

function generateId() {
  return crypto.randomBytes(3).toString("hex");
}

export function getActivities(id) {
  const response = activities.find(c => c.id == id);
  if (response) {
    return response;
  } else {
    return {}
  }
}

export function addActivities(body) {
  const id = "cls_"+generateId();
  activities.push({id, ...body});

  return {
    id,
    ...body
  };
}

export function updateActivities(body) {
  // ver estos campos
  const { id, name, shift, start, end, idSpace, specialClass } = body;
  const index = activities.findIndex(cls => cls.id == id);

  if(index !== -1) {
    activities[index] = {
      id,
      name,
      shift,
      start,
      end,
      idSpace,
      specialClass
    }
  }

  return {
    id,
    ...body
  };
}

export function deleteActivities(id) {
  const index = activities.findIndex(cls => cls.id == id);

  if (index !== -1) {
    activities.splice(index, 1);
    return true
  }

  return false;
}