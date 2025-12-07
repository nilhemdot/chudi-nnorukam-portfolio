import projectsData from '$lib/data/projects.json';
import { error } from '@sveltejs/kit';

/** @type {import('./$types').PageLoad} */
export function load({ params }) {
  const project = projectsData.projects.find((p) => p.id === parseInt(params.id, 10));

  if (!project) {
    throw error(404, 'Demo not found');
  }

  return {
    project
  };
}
