import crypto from "crypto";
import { classes, activities, commonSpaces, users, usersPerCourse } from "../mocks/index.js";

function generateId() {
  return crypto.randomBytes(3).toString("hex");
}

export function getClass(id) {
  const response = classes.find(c => c.id == id);
  if (response) {
    return response;
  } else {
    return {}
  }
}

export function addClass(body) {
  const id = "cls_"+generateId();
  classes.push({id, ...body});

  return {
    id,
    ...body
  };
}

export function updateClass(body) {
  const { id, name, shift, day, time, capacity, idSpace, availableSpots } = body;
  const index = classes.findIndex(cls => cls.id == id);

  if(index !== -1) {
    classes[index] = {
      id,
      name,
      shift,
      day,
      time,
      capacity,
      idSpace,
      availableSpots
    }
  }

  return {
    id,
    ...body
  };
}

export function deleteClass(id) {
  const index = classes.findIndex(cls => cls.id == id);

  if (index !== -1) {
    classes.splice(index, 1);
    return true
  }

  return false;
}

export function getActivitiesByCommonSpaceId(commonSpaceId) {
  
  try {
    const activitiesByCommonSpaceId = activities.filter(a => a.idSpace === commonSpaceId);
    const commonSpace = commonSpaces.find(c => c.id === commonSpaceId);

    return {
      room: commonSpace?.room || "",
      description: commonSpace?.description || "",
      activities: activitiesByCommonSpaceId
    }
  } catch (error) {
    console.log(error)
  }
}