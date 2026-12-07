import { SITE_DESCRIPTION } from './consts';

export const languageNames = { eu: 'Euskera', es: 'Español', en: 'English' } as const;
export type Locale = keyof typeof languageNames;

export function getLocale(currentLocale?: string): Locale {
	return currentLocale === 'es' || currentLocale === 'en' ? currentLocale : 'eu';
}

const es = {
	siteDescription: SITE_DESCRIPTION,
	navigation: {
		label: 'Navegación principal',
		home: 'Inicio',
		resources: 'Recursos',
		projects: 'Proyectos',
	},
	footer: {
		label: 'Pie de página',
		language: 'Idioma',
		socialLinks: 'Enlaces sociales',
		rss: 'Canal RSS',
		toggleTheme: 'Cambiar tema claro u oscuro',
		lightMode: 'Modo claro',
		darkMode: 'Modo oscuro',
	},
	clear: 'Limpiar',
	home: {
		description: 'Notas y recursos para trabajo audiovisual.',
		intro: 'Pruebo herramientas, ordeno referencias y escribo lo que vuelve el proceso creativo más claro, rápido y útil.',
		articles: 'Artículos del blog',
		filter: 'Filtrar artículos',
		articleTypes: { guides: 'Guías', interests: 'Intereses' },
	},
	post: {
		updated: 'Actualizado',
		contents: 'Tabla de contenidos',
		spanishBodyNotice: '',
		copy: 'Copiar',
		copied: 'Copiado',
		copyCode: 'Copiar bloque de código',
	},
	resources: {
		title: 'Recursos audiovisuales',
		description: 'Una lista extensa para ayudarte en tus necesidades audiovisuales',
		eyebrow: 'Biblioteca',
		filter: 'Filtrar recursos',
		free: 'Gratis',
		freeOnly: 'Solo gratis',
		link: 'Enlace',
		category: 'Categoría',
		categories: {
			utilidades: 'Utilidades',
			musica: 'Música',
			frames: 'Frames',
			tipografias: 'Tipografías',
			color: 'Color',
			stock: 'Stock',
			diseno: 'Diseño',
			motion: 'Motion',
			youtube: 'YouTube',
		},
	},
	projects: {
		eyebrow: 'Trabajo',
		description: 'Proyectos y experimentos.',
		gallery: 'Galería de proyectos',
	},
};

export const ui: Record<Locale, typeof es> = {
	es,
	en: {
		...es,
		siteDescription: 'Notes, resources, and articles about audiovisual work.',
		navigation: {
			label: 'Main navigation',
			home: 'Home',
			resources: 'Resources',
			projects: 'Projects',
		},
		footer: {
			label: 'Footer',
			language: 'Language',
			socialLinks: 'Social links',
			rss: 'RSS feed in Spanish',
			toggleTheme: 'Switch between light and dark themes',
			lightMode: 'Light mode',
			darkMode: 'Dark mode',
		},
		post: {
			updated: 'Updated',
			contents: 'Table of contents',
			spanishBodyNotice: 'This article is written in Spanish.',
			copy: 'Copy',
			copied: 'Copied',
			copyCode: 'Copy code block',
		},
	},
	eu: {
		siteDescription: 'Ikus-entzunezko lanari buruzko oharrak, baliabideak eta artikuluak.',
		navigation: {
			label: 'Nabigazio nagusia',
			home: 'Hasiera',
			resources: 'Baliabideak',
			projects: 'Proiektuak',
		},
		footer: {
			label: 'Orri-oina',
			language: 'Hizkuntza',
			socialLinks: 'Sare sozialetarako estekak',
			rss: 'RSS jarioa (gaztelaniaz)',
			toggleTheme: 'Aldatu gai argiaren eta ilunaren artean',
			lightMode: 'Modu argia',
			darkMode: 'Modu iluna',
		},
		clear: 'Garbitu',
		home: {
			description: 'Ikus-entzunezko lanerako oharrak eta baliabideak.',
			intro: 'Tresnak probatzen ditut, erreferentziak antolatzen ditut eta sormen-prozesua argiago, azkarrago eta erabilgarriago egiten duenaz idazten dut.',
			articles: 'Blogeko artikuluak',
			filter: 'Iragazi artikuluak',
			articleTypes: { guides: 'Gidak', interests: 'Interesak' },
		},
		post: {
			updated: 'Eguneratua',
			contents: 'Aurkibidea',
			spanishBodyNotice: 'Artikuluaren testua gaztelaniaz dago.',
			copy: 'Kopiatu',
			copied: 'Kopiatuta',
			copyCode: 'Kopiatu kode-blokea',
		},
		resources: {
			title: 'Ikus-entzunezko baliabideak',
			description: 'Ikus-entzunezko lanerako baliabideen zerrenda zabala.',
			eyebrow: 'Liburutegia',
			filter: 'Iragazi baliabideak',
			free: 'Doan',
			freeOnly: 'Doakoak bakarrik',
			link: 'Esteka',
			category: 'Kategoria',
			categories: {
				utilidades: 'Tresnak',
				musica: 'Musika',
				frames: 'Fotogramak',
				tipografias: 'Tipografiak',
				color: 'Kolorea',
				stock: 'Stocka',
				diseno: 'Diseinua',
				motion: 'Animazioa',
				youtube: 'YouTube',
			},
		},
		projects: {
			eyebrow: 'Lana',
			description: 'Proiektuak eta esperimentuak.',
			gallery: 'Proiektuen galeria',
		},
	},
};
