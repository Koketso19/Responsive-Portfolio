import { createBrowserRouter } from 'react-router'
import HomePage from '../pages/HomePage'
import NotFoundPage from '../pages/NotFoundPage'
import ProjectCategoryPage from '../pages/ProjectCategoryPage'

export const router = createBrowserRouter([
  { path: '/', Component: HomePage },
  { path: '/projects/:category', Component: ProjectCategoryPage },
  { path: '*', Component: NotFoundPage },
])
