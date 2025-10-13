import express from 'express';
import { classes, activities } from '../mocks/index.js';
import { getClass, addClass } from '../services/classesService.js';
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
  response.json({
    ok: true
  })
})

router.delete('/classes', (request, response) => {
  response.json({
    ok: true
  })
})


//common-spaces

router.get('/common-spaces', (request, response) => {
  response.json({
    ok: true
  })
})

//news
router.get('/news', (request, response) => {
  response.json({
    ok: true
  })
})

export { router }