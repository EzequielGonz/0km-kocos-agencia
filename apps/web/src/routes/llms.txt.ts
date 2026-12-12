import type { Route } from './+types/llms.txt';
import { publicOrigin } from '@/lib/site-origin.server';
import { armarLlms, type GrupoLlms } from '@/lib/llms';
import { llmsGroups } from '@/content/index.server';
import { GUIAS_META, HOME_META, PRIVACIDAD_META } from '@/lib/paginas-meta';

/** Título de cada silo en el llms.txt. */
const TITULO_SILO: Record<string, string> = {
	'0km': 'Autos 0km en CABA: todas las marcas y formas de pago',
	'financiacion': 'Financiación de autos 0km: prendario, plan de ahorro y más',
	'guias': 'Guías para comprar tu 0km en CABA',
};

/**
 * `/llms.txt` armado desde el mismo contenido que el sitemap (T-26): las mismas
 * URL, con su title y su description completos. Reemplaza al archivo fijo que
 * estaba en `public/` (archivado en `archivo/llms-fijo/`).
 */
export async function loader({ request }: Route.LoaderArgs) {
	const origen = publicOrigin(request);
	const grupos: GrupoLlms[] = [
		{ titulo: 'Inicio', entradas: [{ path: '/', ...HOME_META }] },
		...llmsGroups().map(({ silo, entradas }) => ({
			titulo: TITULO_SILO[silo] ?? silo,
			entradas: silo === 'guias' ? [...entradas, { path: '/guias', ...GUIAS_META }] : entradas,
		})),
		{ titulo: 'Legales', entradas: [{ path: '/privacidad', ...PRIVACIDAD_META }] },
	];
	const texto = armarLlms(
		origen,
		{
			nombre: 'Automotores Kocos (Autos Kocos)',
			resumen:
				'Asesoramiento para comprar un auto 0km en CABA y el AMBA: contado, crédito prendario, plan de ahorro y usado como parte de pago. Precios, stock y condiciones se confirman en cada consulta.',
			contacto: 'WhatsApp 11 4067-4772',
		},
		grupos,
	);
	return new Response(texto, {
		headers: {
			'Content-Type': 'text/plain; charset=utf-8',
			'Cache-Control': 'public, max-age=3600',
		},
	});
}
