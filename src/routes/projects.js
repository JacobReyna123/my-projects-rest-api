import { Hono } from 'hono'
import { listProjects, createProject } from '../data/store.js'

const projects = new Hono()

projects.get('/', (c) => {
  const data = listProjects()
  return c.json(data)
})

projects.post('/', async (c) => {
  const payload = await c.req.json()
  const newProject = createProject(payload)
  return c.json(newProject, 201)
})

export default projects
