import express from 'express';
import { classes, activities, commonSpaces } from '../mocks/index.js';
import { getClass, addClass, updateClass, deleteClass, getActivitiesByCommonSpaceId } from '../services/classesService.js';
import { getActivities, addActivities, updateActivities, deleteActivities } from '../services/activitiesService.js';
import { validate } from "../validations/validate.js";
import { classSchema, classUpdateSchema } from "../validations/class.schema.js";

const router = express.Router();

router.get('/', (request, response) => {
  response.json({
    ok: true
  })
})


//activities
router.get('/activities', (request, response) => {
  response.json(activities)
})

router.get('/activities/:id', (request, response) => {
  const id = request.params.id;
  const object = getActivities(id);
  response.json(object)
})

router.post('/activities', (request, response) => {
  const body = request.body;
  const object = addActivities(body);
  response.status(201).json(object);
})

router.put('/activities', (request, response) => {
  const body = request.body;
  const object = updateActivities(body);
  response.status(201).json(object);
})

router.delete('/activities/:id', (request, response) => {
  const id = request.params.id;
  const result = deleteActivities(id);
  if (result !== true) {
    return response.status(404).json({});
  }
  response.status(204).json({});
})


//classes
router.get('/classes', (request, response) => {
  response.json(classes)
})

router.get('/classes/:id', (request, response) => {
  const id = request.params.id;
  const object = getClass(id);
  response.json(object)
})

router.post('/classes', validate(classSchema), (request, response) => {
  const body = request.body;
  const object = addClass(body);
  response.status(201).json(object);
})

router.put('/classes', (request, response) => {
  const body = request.body;
  const object = updateClass(body);
  response.status(201).json(object);
})

router.delete('/classes/:id', (request, response) => {
  const id = request.params.id;
  const result = deleteClass(id);
  if (result !== true) {
    return response.status(404).json({});
  }
  response.status(204).json({});
})


//common-spaces
router.get('/common-spaces/', (request, response) => {
  response.json(commonSpaces)
})

router.get('/common-spaces/:commonSpaceId/activities', (request, response) => {
  const commonSpaceId = request.params.commonSpaceId;
  const ActivitiesByCommonSpace = getActivitiesByCommonSpaceId(commonSpaceId)
  response.json(ActivitiesByCommonSpace)
})

export { router }