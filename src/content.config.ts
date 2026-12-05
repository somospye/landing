import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Contenido de blog/eventos.
 *
 * Para publicar una entrada alcanza con crear un `.md` en
 * `src/content/eventos/`. El nombre del archivo es el slug de la URL
 * (`/eventos/<slug>/`). Campos:
 *
 * - title:    título de la entrada
 * - date:     fecha en formato YYYY-MM-DD (se muestra en UTC, sin corrimiento)
 * - tag:      "Evento" o "Nota"
 * - summary:  bajada corta que se usa en las tarjetas y en el SEO
 * - cover:    imagen opcional en /public (ej. "/covers/mi-evento.png")
 * - author:   autor opcional (por defecto "Somos PyE")
 * - location: lugar opcional (solo eventos)
 *
 * El cuerpo Markdown acepta párrafos, títulos, listas, enlaces e imágenes
 * (`![alt](/ruta.png)`); se renderiza en `/eventos/<slug>/`.
 */
const eventos = defineCollection({
	loader: glob({ base: './src/content/eventos', pattern: '**/*.md' }),
	schema: z.object({
		title: z.string(),
		date: z.coerce.date(),
		tag: z.enum(['Evento', 'Nota']),
		summary: z.string(),
		cover: z.string().optional(),
		author: z.string().optional(),
		location: z.string().optional(),
	}),
});

export const collections = { eventos };
