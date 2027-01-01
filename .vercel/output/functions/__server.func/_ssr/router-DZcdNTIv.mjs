import { o as __toESM } from "../_runtime.mjs";
import { t as __exportAll } from "./rolldown-runtime-D3KUYPsf.mjs";
import { S as useRouter, _ as createFileRoute, d as HeadContent, g as lazyRouteComponent, h as Outlet, m as createRouter, u as Scripts, v as createRootRoute, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as TriangleAlert } from "../_libs/lucide-react.mjs";
import { _ as require_jsx_runtime, v as require_react } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { n as format, r as enUS, t as pl } from "../_libs/date-fns.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { n as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { t as Toaster } from "../_libs/sonner.mjs";
import { _n as object, bn as string, gn as number, mn as literal, xn as union } from "../_libs/@better-auth/core+[...].mjs";
import { n as SORTS, r as emptyPokemonSearch } from "./types-dVK9fIrd.mjs";
import { n as auth } from "./server-D8_Yg_4c.mjs";
// node_modules/.nitro/vite/services/ssr/assets/router-DZcdNTIv.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function dexLabel(n, missing = "No Pokédex number") {
	if (n == null) return missing;
	return `#${String(n).padStart(3, "0")}`;
}
function formatWhen(iso, locale = "en", unknown = "Unknown date") {
	const d = new Date(iso);
	if (Number.isNaN(d.getTime())) return unknown;
	return format(d, "d MMM yyyy, HH:mm", { locale: locale === "pl" ? pl : enUS });
}
function habitatName(habitats, id, labels = {
	none: "No habitat assigned",
	unknown: "Unknown habitat"
}) {
	if (!id) return labels.none;
	return habitats.find((h) => h.id === id)?.name ?? labels.unknown;
}
function locationName(locations, id, labels = {
	none: "No location assigned",
	unknown: "Unknown location"
}, translate) {
	if (!id) return labels.none;
	const found = locations.find((l) => l.id === id);
	if (!found) return labels.unknown;
	return translate ? translate(found.id, found.name) : found.name;
}
function needsMove(habitatId, pokemonLocationId, habitats) {
	if (!habitatId) return false;
	const habitat = habitats.find((item) => item.id === habitatId);
	if (!habitat?.locationId) return false;
	return habitat.locationId !== pokemonLocationId;
}
function filterPokemon(list, search) {
	const q = search.q.trim().toLowerCase();
	return list.filter((p) => {
		if (q && !p.name.toLowerCase().includes(q)) return false;
		if (search.habitatStatus === "with" && !p.habitatId) return false;
		if (search.habitatStatus === "without" && p.habitatId) return false;
		if (search.locationStatus === "with" && !p.locationId) return false;
		if (search.locationStatus === "without" && p.locationId) return false;
		if (search.location && p.locationId !== search.location) return false;
		if (search.habitat && p.habitatId !== search.habitat) return false;
		return true;
	});
}
function sortPokemon(list, sort, habitats, locations) {
	const locOrder = new Map(locations.map((l) => [l.id, l.sortOrder]));
	const habitatLabel = (id) => (id ? habitats.find((h) => h.id === id)?.name : "") ?? "";
	const copy = [...list];
	copy.sort((a, b) => {
		if (sort === "name-desc") return b.name.localeCompare(a.name) || a.sortIndex - b.sortIndex;
		if (sort === "location") return (a.locationId ? locOrder.get(a.locationId) ?? 50 : 99) - (b.locationId ? locOrder.get(b.locationId) ?? 50 : 99) || a.name.localeCompare(b.name);
		if (sort === "habitat-first") return (a.habitatId ? 0 : 1) - (b.habitatId ? 0 : 1) || habitatLabel(a.habitatId).localeCompare(habitatLabel(b.habitatId)) || a.name.localeCompare(b.name);
		if (sort === "no-habitat-first") return (a.habitatId ? 1 : 0) - (b.habitatId ? 1 : 0) || a.name.localeCompare(b.name);
		return a.name.localeCompare(b.name) || a.sortIndex - b.sortIndex;
	});
	return copy;
}
function groupLabel(pokemon, sort, locations, labels, translate) {
	if (sort === "location") return locationName(locations, pokemon.locationId, labels, translate);
	return null;
}
var STORAGE_KEY = "pokopia-locale";
function enCount(n, one, many) {
	return n === 1 ? `1 ${one}` : `${n} ${many}`;
}
function plCount(n, one, few, many) {
	const abs = Math.abs(Math.trunc(n));
	const mod10 = abs % 10;
	const mod100 = abs % 100;
	return `${n} ${abs === 1 ? one : mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14) ? few : many}`;
}
var en = {
	brand: {
		kicker: "Pokémon Pokopia",
		title: "Habitat Manager"
	},
	nav: {
		pokemon: "Pokémon",
		assignments: "Edit Assignments",
		habitats: "Habitats",
		locations: "Locations",
		settings: "Settings",
		menu: "Menu",
		openMenu: "Open menu",
		closeMenu: "Close menu",
		main: "Main"
	},
	lang: {
		label: "Language",
		en: "English",
		pl: "Polski",
		hint: "Interface language. Pokémon names stay in English, matching the catalogue."
	},
	places: {
		"withered-wastelands": "Withered Wastelands",
		"bleak-beach": "Bleak Beach",
		"rocky-ridges": "Rocky Ridges",
		"sparkling-skylands": "Sparkling Skylands",
		"palette-town": "Palette Town",
		"bubbly-basin": "Bubbly Basin"
	},
	common: {
		cancel: "Cancel",
		save: "Save",
		saving: "Saving…",
		working: "Working…",
		close: "Close",
		delete: "Delete",
		edit: "Edit",
		open: "Open",
		remove: "Remove",
		search: "Search",
		previous: "Previous",
		next: "Next",
		showing: (start, end, total) => `Showing ${start}–${end} of ${total}`,
		name: "Name",
		description: "Description",
		pokemon: "Pokémon",
		habitat: "Habitat",
		location: "Location",
		action: "Action",
		created: "Created",
		lastModified: "Last modified",
		noLocation: "No location",
		noHabitat: "No habitat",
		gameLocation: "Game location",
		pleaseWait: "Please wait…",
		somethingWrong: "Something went wrong. Try again.",
		unknownDate: "Unknown date",
		noDex: "No Pokédex number",
		noHabitatAssigned: "No habitat assigned",
		unknownHabitat: "Unknown habitat",
		noLocationAssigned: "No location assigned",
		unknownLocation: "Unknown location",
		habitatAssigned: "Habitat assigned",
		locationAssigned: "Location assigned",
		noDescription: "No description.",
		noDescriptionYet: "No description yet.",
		checkingSession: "Checking your session…",
		signOut: "Sign out",
		signingOut: "Signing out…",
		account: "Account",
		allHabitats: "All habitats",
		allLocations: "All locations",
		backToPokemon: "Back to Pokémon",
		pageNotFound: "Page not found",
		pageNotFoundBody: "That page is not part of the habitat manager.",
		errorTitle: "Something went wrong",
		errorFallback: "An unexpected error occurred. Try reloading the page.",
		loadingWorld: "Loading your Pokémon and habitats…",
		sessionExpired: "Your session expired. Sign in again.",
		catalogueFailed: "The catalogue could not be loaded.",
		enterHabitatName: "Enter a habitat name.",
		changesDiscarded: "Changes discarded.",
		habitatEditsDiscarded: "Habitat edits discarded.",
		movePokemon: "Move the Pokémon!"
	},
	errors: {
		"That Pokémon is not in the catalogue.": "That Pokémon is not in the catalogue.",
		"That habitat does not exist in your database.": "That habitat does not exist in your database.",
		"That location is not available.": "That location is not available.",
		"Enter a habitat name.": "Enter a habitat name.",
		"The habitat could not be created.": "The habitat could not be created.",
		"Missing habitat.": "Missing habitat.",
		"Missing Pokémon.": "Missing Pokémon.",
		"Select at least one Pokémon.": "Select at least one Pokémon.",
		"Too many Pokémon were selected at once.": "Too many Pokémon were selected at once.",
		"One or more selected Pokémon are not in the catalogue.": "One or more selected Pokémon are not in the catalogue.",
		Unauthorized: "Your session expired. Sign in again."
	},
	list: {
		title: "Pokémon",
		description: "The full Pokopia catalogue. Habitats and locations stay empty until you assign them.",
		total: "Total Pokémon",
		withHabitats: "With habitats",
		withoutHabitats: "Without habitats",
		withLocations: "With locations",
		habitatsCreated: "Habitats created",
		searchLabel: "Search by English name",
		searchPlaceholder: "Search Bulbasaur, Peakychu, Manaphy…",
		sort: "Sort",
		sorts: {
			"name-asc": "Alphabetical: A–Z",
			"name-desc": "Alphabetical: Z–A",
			location: "Location",
			"habitat-first": "Habitat assigned first",
			"no-habitat-first": "Pokémon without a habitat first"
		},
		habitatFilter: "Habitat",
		allPokemon: "All Pokémon",
		withHabitat: "With a habitat",
		withoutHabitat: "Without a habitat",
		locationStatus: "Location status",
		anyLocation: "Any location status",
		withLocation: "With a location",
		withoutLocation: "Without a location",
		clear: "Clear filters",
		emptyTitle: "No Pokémon match",
		emptyBody: "Try a different name or clear one of the filters. The catalogue itself is still stored.",
		habitatLine: (name) => `Habitat: ${name}`,
		locationLine: (name) => `Location: ${name}`
	},
	assignments: {
		title: "Edit assignments",
		description: "Change one Pokémon at a time. Nothing is stored until you click Save.",
		searchPlaceholder: "Search the catalogue",
		modalTitle: "Edit assignment",
		modalBody: "Habitat and location are saved separately, and only when you click Save."
	},
	habitats: {
		title: "Habitats",
		description: "Your habitat list starts empty. Create the ones you want to track.",
		create: "Create habitat",
		emptyTitle: "No habitats yet",
		emptyBody: "Create a habitat, then assign Pokémon to it. Pokémon records and location assignments are kept even if you later delete a habitat.",
		count: (n) => enCount(n, "Pokémon", "Pokémon"),
		habitatId: "Habitat ID",
		deleteTitle: (name) => `Delete ${name}?`,
		deleteFallback: "Delete habitat?",
		deleteConfirm: "Delete habitat",
		deleteEmpty: (name) => `This permanently deletes ${name}. No Pokémon are assigned to it.`,
		deleteSome: (name, count) => `Deleting ${name} removes the habitat assignment from ${count} Pokémon. It does not delete those Pokémon records, and it does not change any game location assigned directly to them.`,
		deleted: (name) => `Deleted ${name}. Pokémon records were kept.`,
		deleteFailed: "Could not delete the habitat.",
		createTitle: "Create habitat",
		createBody: "This is saved to your private habitat database.",
		locationHint: "Optional. This does not assign the location to Pokémon.",
		created: (name) => `Created ${name}.`,
		createFailed: "Could not create the habitat.",
		save: "Save habitat",
		notFoundTitle: "Habitat not found",
		notFoundBody: "It may have been deleted. The Pokémon catalogue is unchanged.",
		detailDescription: "Edit the habitat here, or add Pokémon that do not already have one.",
		details: "Habitat details",
		locationEditHint: "Changing this does not change the locations of Pokémon in the habitat.",
		assignedLabel: "Pokémon assigned",
		updated: "Habitat updated. Pokémon locations were not changed.",
		updateFailed: "Could not update the habitat.",
		assignedSkipped: (assigned, skipped) => `Assigned ${assigned}. ${skipped} already had a habitat and were left unchanged.`,
		assigned: (n) => `Assigned ${enCount(n, "Pokémon", "Pokémon")}.`,
		assignFailed: "Could not assign Pokémon.",
		removed: (pokemon, habitat) => `Removed ${pokemon} from ${habitat}. Location assignment unchanged.`,
		removeFailed: "Could not remove the Pokémon.",
		assignedTitle: "Assigned Pokémon",
		noneAssigned: "No Pokémon are assigned to this habitat yet.",
		locationShort: (name) => `Location: ${name}`,
		addTitle: "Add Pokémon",
		addBody: "Only Pokémon without a habitat are listed. Their existing location assignments stay as they are.",
		searchUnassigned: "Search unassigned Pokémon",
		selectShown: "Select shown",
		clearSelection: "Clear selection",
		assigning: "Assigning…",
		assignSelected: (n) => `Assign ${n} selected`,
		noneMatch: "No unassigned Pokémon match this search."
	},
	locations: {
		title: "Locations",
		description: "These six game locations are built in. They cannot be deleted. Dream Islands is not included.",
		predefined: "Predefined location",
		view: "View location",
		notFoundTitle: "Location not found",
		notFoundBody: "Only the six predefined Pokopia locations are available.",
		detailDescription: "Pokémon are listed here only when this location is assigned directly to them. A habitat's location is separate.",
		filterList: "Filter Pokémon list",
		pokemonHeading: (n) => `Pokémon (${n})`,
		nonePokemon: "No Pokémon are assigned to this location.",
		habitatsHeading: (n) => `Habitats (${n})`,
		noneHabitats: "No habitats use this location."
	},
	pokemon: {
		notFoundTitle: "Pokémon not found",
		notFoundBody: "That entry is not in the catalogue.",
		description: "Review the current assignment, then save or cancel. Unsaved choices stay on this page until you decide.",
		currentHabitat: (name) => `Current habitat: ${name}`,
		currentLocation: (name) => `Current location: ${name}`
	},
	editor: {
		createdHint: "Habitat created. Click Save to assign this Pokémon.",
		saved: (name) => `Saved assignments for ${name}.`,
		habitatHint: "Choose an existing habitat, clear it, or create a new one. This does not change the game location.",
		newHabitat: "New habitat",
		habitatName: "Habitat name",
		draftLocationHint: "Optional. Changing a habitat's location never moves Pokémon.",
		creating: "Creating…",
		createNew: "Create new habitat",
		locationHint: "Independent of the habitat. You can set a location with no habitat, or a habitat with no location."
	},
	settings: {
		title: "Settings",
		description: "The Pokémon catalogue is stored in the database. Habitats and assignments belong only to your account.",
		catalogue: "Catalogue",
		records: "Pokémon records",
		databaseVersion: "Database version",
		catalogueVersion: "Catalogue version",
		status: "Catalogue status",
		statusValue: "Ready",
		note: "Every Pokopia Pokémon in the catalogue, including separately listed forms. Dream Islands are not included. Names stay in English.",
		export: "Export",
		exportBody: "JSON includes your habitats and assignments. CSV lists every Pokémon with the habitat and location currently assigned.",
		exportJson: "Export JSON backup",
		exportCsv: "Export CSV",
		exporting: "Exporting…",
		jsonDone: "JSON backup downloaded.",
		csvDone: "CSV downloaded.",
		exportFailed: "Export failed.",
		import: "Import backup",
		importBody: "Import replaces your habitats and assignments after you confirm. It does not delete Pokémon or change the official catalogue. Invalid files are rejected before anything is overwritten.",
		jsonFile: "JSON backup",
		notApplied: "The backup was not applied.",
		badJson: "That file is not valid JSON.",
		checkFailed: "The backup could not be checked.",
		ready: (habitats, assignments, current) => `Ready to replace your data with ${habitats} habitats and ${assignments} assignments. You currently have ${current} habitats.`,
		confirmTitle: "Replace your habitats and assignments?",
		confirmLabel: "Replace my data",
		confirmBody: (current, habitats, assignments) => `This overwrites your current ${enCount(current, "habitat", "habitats")} and every assignment. The backup contains ${enCount(habitats, "habitat", "habitats")} and ${enCount(assignments, "assignment", "assignments")}. Pokémon catalogue records stay in place.`,
		imported: "Backup imported. Your previous habitats and assignments were replaced.",
		importFailed: "Import failed. Your data was not changed if validation failed."
	},
	login: {
		intro: "Sign in to keep a private habitat database. Nothing is assigned until you assign it.",
		email: "Email",
		password: "Password",
		passwordHint: "At least 8 characters.",
		invalid: "Use a valid email and a password of at least 8 characters.",
		needName: "Enter your name.",
		failedCheck: "Sign-in failed. Check the email and password.",
		failed: "Sign-in failed.",
		create: "Create account",
		signIn: "Sign in",
		haveAccount: "Already have an account? Sign in",
		newHere: "New here? Create an account",
		continueWith: (label) => `Continue with ${label}`
	},
	likes: {
		ideal: "Ideal habitat",
		favorites: "Favorites",
		none: "None listed",
		kinds: {
			Bright: {
				name: "Bright",
				description: "The Pokémon prefers a bright habitat. Lamps and streetlights raise the brightness."
			},
			Warm: {
				name: "Warm",
				description: "The Pokémon prefers a warm habitat. A Heat Rock raises the warmth."
			},
			Cool: {
				name: "Cool",
				description: "The Pokémon prefers a cool habitat. An Icy Rock raises the coolness."
			},
			Dry: {
				name: "Dry",
				description: "The Pokémon prefers a dry habitat. A Smooth Rock raises the dryness."
			},
			Humid: {
				name: "Humid",
				description: "The Pokémon prefers a humid habitat. A Damp Rock raises the humidity."
			},
			Dark: {
				name: "Dark",
				description: "The Pokémon prefers a dark habitat."
			}
		}
	}
};
var dictionaries = {
	en,
	pl: {
		brand: {
			kicker: "Pokémon Pokopia",
			title: "Menedżer siedlisk"
		},
		nav: {
			pokemon: "Pokémon",
			assignments: "Edytuj przypisania",
			habitats: "Siedliska",
			locations: "Lokacje",
			settings: "Ustawienia",
			menu: "Menu",
			openMenu: "Otwórz menu",
			closeMenu: "Zamknij menu",
			main: "Główne"
		},
		lang: {
			label: "Język",
			en: "English",
			pl: "Polski",
			hint: "Język interfejsu. Nazwy Pokémonów zostają po angielsku, tak jak w katalogu."
		},
		places: {
			"withered-wastelands": "Uschnięte Pustkowia",
			"bleak-beach": "Ponura Plaża",
			"rocky-ridges": "Skaliste Grzbiety",
			"sparkling-skylands": "Skrzące Niebiosy",
			"palette-town": "Miasteczko Paleta",
			"bubbly-basin": "Bąbelkowa Kotlina"
		},
		common: {
			cancel: "Anuluj",
			save: "Zapisz",
			saving: "Zapisywanie…",
			working: "Chwileczkę…",
			close: "Zamknij",
			delete: "Usuń",
			edit: "Edytuj",
			open: "Otwórz",
			remove: "Usuń",
			search: "Szukaj",
			previous: "Poprzednia",
			next: "Następna",
			showing: (start, end, total) => `Widok ${start}–${end} z ${total}`,
			name: "Nazwa",
			description: "Opis",
			pokemon: "Pokémon",
			habitat: "Siedlisko",
			location: "Lokacja",
			action: "Akcja",
			created: "Utworzono",
			lastModified: "Ostatnia zmiana",
			noLocation: "Brak lokacji",
			noHabitat: "Brak siedliska",
			gameLocation: "Lokacja w grze",
			pleaseWait: "Proszę czekać…",
			somethingWrong: "Coś poszło nie tak. Spróbuj ponownie.",
			unknownDate: "Nieznana data",
			noDex: "Brak numeru Pokédexa",
			noHabitatAssigned: "Brak siedliska",
			unknownHabitat: "Nieznane siedlisko",
			noLocationAssigned: "Brak lokacji",
			unknownLocation: "Nieznana lokacja",
			habitatAssigned: "Siedlisko przypisane",
			locationAssigned: "Lokacja przypisana",
			noDescription: "Brak opisu.",
			noDescriptionYet: "Nie ma jeszcze opisu.",
			checkingSession: "Sprawdzanie sesji…",
			signOut: "Wyloguj",
			signingOut: "Wylogowywanie…",
			account: "Konto",
			allHabitats: "Wszystkie siedliska",
			allLocations: "Wszystkie lokacje",
			backToPokemon: "Wróć do Pokémonów",
			pageNotFound: "Nie znaleziono strony",
			pageNotFoundBody: "Tej strony nie ma w menedżerze siedlisk.",
			errorTitle: "Coś poszło nie tak",
			errorFallback: "Wystąpił nieoczekiwany błąd. Spróbuj odświeżyć stronę.",
			loadingWorld: "Wczytywanie Pokémonów i siedlisk…",
			sessionExpired: "Sesja wygasła. Zaloguj się ponownie.",
			catalogueFailed: "Nie udało się wczytać katalogu.",
			enterHabitatName: "Podaj nazwę siedliska.",
			changesDiscarded: "Odrzucono zmiany.",
			habitatEditsDiscarded: "Odrzucono zmiany siedliska.",
			movePokemon: "Przenieść Pokemona!"
		},
		errors: {
			"That Pokémon is not in the catalogue.": "Tego Pokémona nie ma w katalogu.",
			"That habitat does not exist in your database.": "Tego siedliska nie ma w Twojej bazie.",
			"That location is not available.": "Ta lokacja jest niedostępna.",
			"Enter a habitat name.": "Podaj nazwę siedliska.",
			"The habitat could not be created.": "Nie udało się utworzyć siedliska.",
			"Missing habitat.": "Brakuje siedliska.",
			"Missing Pokémon.": "Brakuje Pokémona.",
			"Select at least one Pokémon.": "Wybierz co najmniej jednego Pokémona.",
			"Too many Pokémon were selected at once.": "Zaznaczono zbyt wielu Pokémonów naraz.",
			"One or more selected Pokémon are not in the catalogue.": "Co najmniej jeden zaznaczony Pokémon nie jest w katalogu.",
			Unauthorized: "Sesja wygasła. Zaloguj się ponownie."
		},
		list: {
			title: "Pokémon",
			description: "Pełny katalog Pokopii. Siedliska i lokacje zostają puste, dopóki ich nie przypiszesz.",
			total: "Wszystkie Pokémony",
			withHabitats: "Ze siedliskiem",
			withoutHabitats: "Bez siedliska",
			withLocations: "Z lokacją",
			habitatsCreated: "Utworzone siedliska",
			searchLabel: "Szukaj po angielskiej nazwie",
			searchPlaceholder: "Szukaj: Bulbasaur, Peakychu, Manaphy…",
			sort: "Sortowanie",
			sorts: {
				"name-asc": "Alfabetycznie: A–Z",
				"name-desc": "Alfabetycznie: Z–A",
				location: "Lokacja",
				"habitat-first": "Najpierw z siedliskiem",
				"no-habitat-first": "Najpierw bez siedliska"
			},
			habitatFilter: "Siedlisko",
			allPokemon: "Wszystkie Pokémony",
			withHabitat: "Ze siedliskiem",
			withoutHabitat: "Bez siedliska",
			locationStatus: "Status lokacji",
			anyLocation: "Dowolny status lokacji",
			withLocation: "Z lokacją",
			withoutLocation: "Bez lokacji",
			clear: "Wyczyść filtry",
			emptyTitle: "Brak pasujących Pokémonów",
			emptyBody: "Spróbuj innej nazwy albo wyczyść filtr. Katalog nadal jest zapisany.",
			habitatLine: (name) => `Siedlisko: ${name}`,
			locationLine: (name) => `Lokacja: ${name}`
		},
		assignments: {
			title: "Edytuj przypisania",
			description: "Zmieniasz jednego Pokémona naraz. Nic nie trafia do bazy, dopóki nie klikniesz Zapisz.",
			searchPlaceholder: "Przeszukaj katalog",
			modalTitle: "Edytuj przypisanie",
			modalBody: "Siedlisko i lokacja zapisują się osobno — i tylko po kliknięciu Zapisz."
		},
		habitats: {
			title: "Siedliska",
			description: "Lista siedlisk zaczyna się pusta. Utwórz te, które chcesz śledzić.",
			create: "Utwórz siedlisko",
			emptyTitle: "Nie ma jeszcze siedlisk",
			emptyBody: "Utwórz siedlisko, a potem przypisz do niego Pokémony. Rekordy Pokémonów i przypisania lokacji zostają nawet po usunięciu siedliska.",
			count: (n) => plCount(n, "Pokémon", "Pokémony", "Pokémonów"),
			habitatId: "ID siedliska",
			deleteTitle: (name) => `Usunąć ${name}?`,
			deleteFallback: "Usunąć siedlisko?",
			deleteConfirm: "Usuń siedlisko",
			deleteEmpty: (name) => `To trwale usuwa ${name}. Żaden Pokémon nie jest do niego przypisany.`,
			deleteSome: (name, count) => `Usunięcie ${name} zabiera przypisanie siedliska ${plCount(count, "Pokémonowi", "Pokémonom", "Pokémonom")}. Nie usuwa tych rekordów i nie zmienia lokacji przypisanej bezpośrednio do nich.`,
			deleted: (name) => `Usunięto ${name}. Rekordy Pokémonów zostały zachowane.`,
			deleteFailed: "Nie udało się usunąć siedliska.",
			createTitle: "Utwórz siedlisko",
			createBody: "Zapisuje się w Twojej prywatnej bazie siedlisk.",
			locationHint: "Opcjonalnie. To nie przypisuje lokacji Pokémonom.",
			created: (name) => `Utworzono ${name}.`,
			createFailed: "Nie udało się utworzyć siedliska.",
			save: "Zapisz siedlisko",
			notFoundTitle: "Nie znaleziono siedliska",
			notFoundBody: "Mogło zostać usunięte. Katalog Pokémonów się nie zmienił.",
			detailDescription: "Edytuj siedlisko albo dodaj Pokémony, które jeszcze żadnego nie mają.",
			details: "Szczegóły siedliska",
			locationEditHint: "Zmiana tego nie zmienia lokacji Pokémonów w siedlisku.",
			assignedLabel: "Przypisane Pokémony",
			updated: "Siedlisko zaktualizowane. Lokacje Pokémonów bez zmian.",
			updateFailed: "Nie udało się zaktualizować siedliska.",
			assignedSkipped: (assigned, skipped) => `Przypisano ${assigned}. Pominięto ${skipped} — ${skipped === 1 ? "już miał siedlisko" : "już miały siedlisko"}.`,
			assigned: (n) => `Przypisano ${plCount(n, "Pokémona", "Pokémony", "Pokémonów")}.`,
			assignFailed: "Nie udało się przypisać Pokémonów.",
			removed: (pokemon, habitat) => `Usunięto ${pokemon} z ${habitat}. Przypisanie lokacji bez zmian.`,
			removeFailed: "Nie udało się usunąć Pokémona.",
			assignedTitle: "Przypisane Pokémony",
			noneAssigned: "Żaden Pokémon nie jest jeszcze w tym siedlisku.",
			locationShort: (name) => `Lokacja: ${name}`,
			addTitle: "Dodaj Pokémony",
			addBody: "Na liście są tylko Pokémony bez siedliska. Ich obecne lokacje zostają bez zmian.",
			searchUnassigned: "Szukaj nieprzypisanych Pokémonów",
			selectShown: "Zaznacz widoczne",
			clearSelection: "Wyczyść zaznaczenie",
			assigning: "Przypisywanie…",
			assignSelected: (n) => `Przypisz zaznaczone (${n})`,
			noneMatch: "Żaden nieprzypisany Pokémon nie pasuje do wyszukiwania."
		},
		locations: {
			title: "Lokacje",
			description: "Te sześć lokacji z gry jest wbudowanych. Nie można ich usunąć. Dream Islands nie są uwzględnione.",
			predefined: "Lokacja z gry",
			view: "Zobacz lokację",
			notFoundTitle: "Nie znaleziono lokacji",
			notFoundBody: "Dostępne są tylko sześć wbudowanych lokacji Pokopii.",
			detailDescription: "Pokémony są tu tylko wtedy, gdy ta lokacja jest przypisana bezpośrednio do nich. Lokacja siedliska to osobna sprawa.",
			filterList: "Filtruj listę Pokémonów",
			pokemonHeading: (n) => `Pokémon (${n})`,
			nonePokemon: "Żaden Pokémon nie ma tej lokacji.",
			habitatsHeading: (n) => `Siedliska (${n})`,
			noneHabitats: "Żadne siedlisko nie używa tej lokacji."
		},
		pokemon: {
			notFoundTitle: "Nie znaleziono Pokémona",
			notFoundBody: "Tego wpisu nie ma w katalogu.",
			description: "Sprawdź obecne przypisanie, potem zapisz albo anuluj. Niezapisane wybory zostają na tej stronie, dopóki nie zdecydujesz.",
			currentHabitat: (name) => `Obecne siedlisko: ${name}`,
			currentLocation: (name) => `Obecna lokacja: ${name}`
		},
		editor: {
			createdHint: "Siedlisko utworzone. Kliknij Zapisz, aby przypisać tego Pokémona.",
			saved: (name) => `Zapisano przypisania dla ${name}.`,
			habitatHint: "Wybierz istniejące siedlisko, wyczyść je albo utwórz nowe. To nie zmienia lokacji w grze.",
			newHabitat: "Nowe siedlisko",
			habitatName: "Nazwa siedliska",
			draftLocationHint: "Opcjonalnie. Zmiana lokacji siedliska nigdy nie przenosi Pokémonów.",
			creating: "Tworzenie…",
			createNew: "Utwórz nowe siedlisko",
			locationHint: "Niezależne od siedliska. Możesz ustawić lokację bez siedliska albo siedlisko bez lokacji."
		},
		settings: {
			title: "Ustawienia",
			description: "Katalog Pokémonów jest w bazie. Siedliska i przypisania należą tylko do Twojego konta.",
			catalogue: "Katalog",
			records: "Rekordy Pokémonów",
			databaseVersion: "Wersja bazy",
			catalogueVersion: "Wersja katalogu",
			status: "Status katalogu",
			statusValue: "Gotowy",
			note: "Katalog obejmuje Pokémony Pokopii, w tym osobno wymienione formy. Dream Islands nie są uwzględnione. Nazwy zostają po angielsku.",
			export: "Eksport",
			exportBody: "JSON zawiera Twoje siedliska i przypisania. CSV wymienia każdego Pokémona wraz z aktualnie przypisanym siedliskiem i lokacją.",
			exportJson: "Eksportuj kopię JSON",
			exportCsv: "Eksportuj CSV",
			exporting: "Eksportowanie…",
			jsonDone: "Pobrano kopię JSON.",
			csvDone: "Pobrano CSV.",
			exportFailed: "Eksport nie powiódł się.",
			import: "Importuj kopię",
			importBody: "Import zastępuje Twoje siedliska i przypisania po potwierdzeniu. Nie usuwa Pokémonów i nie zmienia oficjalnego katalogu. Nieprawidłowe pliki są odrzucane, zanim cokolwiek zostanie nadpisane.",
			jsonFile: "Kopia JSON",
			notApplied: "Kopia nie została zastosowana.",
			badJson: "Ten plik nie jest poprawnym JSON-em.",
			checkFailed: "Nie udało się sprawdzić kopii.",
			ready: (habitats, assignments, current) => `Gotowe do zastąpienia danych: ${plCount(habitats, "siedlisko", "siedliska", "siedlisk")} i ${plCount(assignments, "przypisanie", "przypisania", "przypisań")}. Obecnie masz ${plCount(current, "siedlisko", "siedliska", "siedlisk")}.`,
			confirmTitle: "Zastąpić siedliska i przypisania?",
			confirmLabel: "Zastąp moje dane",
			confirmBody: (current, habitats, assignments) => `To nadpisuje obecne ${plCount(current, "siedlisko", "siedliska", "siedlisk")} i wszystkie przypisania. Kopia zawiera ${plCount(habitats, "siedlisko", "siedliska", "siedlisk")} i ${plCount(assignments, "przypisanie", "przypisania", "przypisań")}. Rekordy katalogu Pokémonów zostają.`,
			imported: "Zaimportowano kopię. Poprzednie siedliska i przypisania zostały zastąpione.",
			importFailed: "Import nie powiódł się. Jeśli walidacja się nie udała, dane nie zostały zmienione."
		},
		login: {
			intro: "Zaloguj się, aby mieć prywatną bazę siedlisk. Nic nie jest przypisane, dopóki sam tego nie zrobisz.",
			email: "E-mail",
			password: "Hasło",
			passwordHint: "Co najmniej 8 znaków.",
			invalid: "Podaj prawidłowy e-mail i hasło o długości co najmniej 8 znaków.",
			needName: "Podaj imię.",
			failedCheck: "Logowanie nie powiodło się. Sprawdź e-mail i hasło.",
			failed: "Logowanie nie powiodło się.",
			create: "Utwórz konto",
			signIn: "Zaloguj się",
			haveAccount: "Masz już konto? Zaloguj się",
			newHere: "Pierwszy raz? Utwórz konto",
			continueWith: (label) => `Kontynuuj z ${label}`
		},
		likes: {
			ideal: "Idealne siedlisko",
			favorites: "Ulubione",
			none: "Brak na liście",
			kinds: {
				Bright: {
					name: "Jasne",
					description: "Pokémon woli jasne siedlisko. Lampy i latarnie podnoszą jasność."
				},
				Warm: {
					name: "Ciepłe",
					description: "Pokémon woli ciepłe siedlisko. Heat Rock podnosi ciepło."
				},
				Cool: {
					name: "Chłodne",
					description: "Pokémon woli chłodne siedlisko. Icy Rock podnosi chłód."
				},
				Dry: {
					name: "Suche",
					description: "Pokémon woli suche siedlisko. Smooth Rock podnosi suchość."
				},
				Humid: {
					name: "Wilgotne",
					description: "Pokémon woli wilgotne siedlisko. Damp Rock podnosi wilgotność."
				},
				Dark: {
					name: "Ciemne",
					description: "Pokémon woli ciemne siedlisko."
				}
			}
		}
	}
};
var I18nContext = (0, import_react.createContext)({
	locale: "en",
	setLocale: () => {},
	m: en
});
function I18nProvider({ children }) {
	const [locale, setLocaleState] = (0, import_react.useState)("en");
	(0, import_react.useEffect)(() => {
		const stored = localStorage.getItem(STORAGE_KEY);
		if (stored === "pl" || stored === "en") setLocaleState(stored);
	}, []);
	(0, import_react.useEffect)(() => {
		document.documentElement.lang = locale === "pl" ? "pl" : "en";
	}, [locale]);
	const value = (0, import_react.useMemo)(() => ({
		locale,
		setLocale: (next) => {
			setLocaleState(next);
			localStorage.setItem(STORAGE_KEY, next);
		},
		m: dictionaries[locale]
	}), [locale]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(I18nContext.Provider, {
		value,
		children
	});
}
function useI18n() {
	return (0, import_react.useContext)(I18nContext);
}
function placeName(_m, _id, fallback) {
	return fallback;
}
function localizeError(error, m, fallback) {
	const raw = error instanceof Error ? error.message : "";
	if (raw && raw in m.errors) return m.errors[raw];
	if (raw === "Unauthorized") return m.common.sessionExpired;
	if (raw) return raw;
	return fallback ?? m.common.somethingWrong;
}
function useCopy() {
	const { m, locale } = useI18n();
	const locationLabels = {
		none: m.common.noLocationAssigned,
		unknown: m.common.unknownLocation
	};
	const habitatLabels = {
		none: m.common.noHabitatAssigned,
		unknown: m.common.unknownHabitat
	};
	const translatePlace = (id, name) => placeName(m, id, name);
	return {
		m,
		locale,
		dex: (n) => dexLabel(n, m.common.noDex),
		habitat: (habitats, id) => habitatName(habitats, id, habitatLabels),
		location: (locations, id) => locationName(locations, id, locationLabels, translatePlace),
		place: translatePlace,
		when: (iso) => formatWhen(iso, locale, m.common.unknownDate),
		error: (error, fallback) => localizeError(error, m, fallback)
	};
}
function LanguageSwitch() {
	const { locale, setLocale, m } = useI18n();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "inline-flex rounded-full border border-line bg-paper p-0.5",
		role: "group",
		"aria-label": m.lang.label,
		children: ["en", "pl"].map((code) => {
			const active = locale === code;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				"aria-pressed": active,
				onClick: () => setLocale(code),
				className: active ? "h-11 min-w-11 rounded-full bg-moss px-3 text-xs font-semibold text-card" : "h-11 min-w-11 rounded-full px-3 text-xs font-semibold text-ink",
				children: code === "en" ? "EN" : "PL"
			}, code);
		})
	});
}
function errorMessage(error, fallback) {
	if (error instanceof Error && error.message) return error.message;
	if (typeof error === "string" && error) return error;
	return fallback;
}
function AppErrorComponent({ error }) {
	const { m } = useI18n();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex min-h-screen flex-col items-center justify-center gap-3 px-6 text-center bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-red-500",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
					className: "size-10",
					strokeWidth: 2
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-lg font-semibold",
				children: m.common.errorTitle
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-md text-sm break-words text-zinc-500 dark:text-zinc-400",
				children: errorMessage(error, m.common.errorFallback)
			})
		]
	});
}
/**
* Path-based preview hosts serve the dev server under `/{port_id}/` and strip
* that prefix before forwarding, so SSR sees `/` while the browser URL keeps the
* prefix. TanStack Start resets `basepath` on hydration, so a `rewrite` keeps
* client routing and generated links aligned with the public URL.
*/
var PATH_BASED_PREVIEW_HOSTS = /* @__PURE__ */ new Set([
	"preview.grok.genai.mil",
	"preview.grok.mil",
	"preview.grokgsac.com"
]);
var PORT_ID_PREFIX = /^\/hds-[a-z0-9]+-\d+-[a-z0-9]+(?=\/|$)/i;
function previewPathPrefix(hostname, pathname) {
	if (!PATH_BASED_PREVIEW_HOSTS.has(hostname.toLowerCase())) return void 0;
	return PORT_ID_PREFIX.exec(pathname)?.[0];
}
function prefixRewrite(prefix) {
	return {
		input: ({ url }) => {
			if (url.pathname === prefix) url.pathname = "/";
			else if (url.pathname.startsWith(`${prefix}/`)) url.pathname = url.pathname.slice(prefix.length);
			return url;
		},
		output: ({ url }) => {
			url.pathname = `${prefix}${url.pathname}`;
			return url;
		}
	};
}
function previewPathRewrite() {
	if (typeof window === "undefined") return void 0;
	const prefix = previewPathPrefix(window.location.hostname, window.location.pathname);
	return prefix ? prefixRewrite(prefix) : void 0;
}
/**
* App-wide client provider mounted once near the root (in `src/routes/__root.tsx`):
*
*   <AuthProvider><Outlet /></AuthProvider>
*
* Better Auth's React client (`@/lib/auth/client`) needs NO context provider —
* its `useSession()` works standalone — so this is a passthrough today. It's
* kept as the single, stable mount point for any future client-side providers
* (e.g. a toast or theme provider) without churning the root shell.
*/
function AuthProvider({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
var CONNECTOR_TOKEN_READY_EVENT = "grok:connector-token-ready";
function isGrokEmbedderOrigin(origin) {
	try {
		const url = new URL(origin);
		if (url.protocol !== "https:" && url.protocol !== "http:") return false;
		const host = url.hostname.toLowerCase();
		if (host === "grok.com" || host.endsWith(".grok.com")) return true;
		if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") return true;
		return false;
	} catch {
		return false;
	}
}
function isSandboxPreviewGuestHost(hostname) {
	const host = hostname.toLowerCase();
	return host === "grok-sandbox.com" || host.endsWith(".grok-sandbox.com");
}
function isRemintPreviewPair(guestHost, parentHost) {
	const guest = guestHost.toLowerCase();
	const parent = parentHost.toLowerCase();
	const i = guest.indexOf(".preview.");
	if (i <= 0) return false;
	const label = guest.slice(0, i);
	const rest = guest.slice(i + 9);
	if (label.includes(".") || !rest.includes(".")) return false;
	return parent === rest || parent === `grok.${rest}`;
}
function resolveParentEmbedderOrigin(parentIsSelf, referrer, ancestorOrigin, guestHostname = "") {
	if (parentIsSelf) return null;
	for (const candidate of [referrer, ancestorOrigin ?? ""].filter(Boolean)) try {
		const url = new URL(candidate.includes("://") ? candidate : `https://${candidate}`);
		if (url.protocol !== "https:" && url.protocol !== "http:") continue;
		if (isGrokEmbedderOrigin(url.origin)) return url.origin;
		if (isSandboxPreviewGuestHost(guestHostname) || isRemintPreviewPair(guestHostname, url.hostname)) return url.origin;
	} catch {}
	return null;
}
/**
* Guest side of the grok-web ↔ sandbox preview postMessage bridge.
*
* Activates only when this page is framed by an allowlisted Grok embedder.
* Top-level runs (download/export, local `npm run dev`, deployed sites) noop.
*/
var PREVIEW_BRIDGE_CHANNEL = "grok-preview-bridge";
var EnvelopeSchema = object({
	channel: literal(PREVIEW_BRIDGE_CHANNEL),
	version: number().int().positive(),
	type: string().min(1)
});
var HelloSchema = EnvelopeSchema.extend({ type: literal("hello") });
var NavigateSchema = EnvelopeSchema.extend({
	type: literal("navigate"),
	path: string().min(1)
});
var HistorySchema = EnvelopeSchema.extend({
	type: literal("history"),
	delta: union([literal(-1), literal(1)])
});
var ConnectorTokenReadySchema = EnvelopeSchema.extend({ type: literal("connector-token-ready") });
function isSafeBridgePath(path) {
	if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) return false;
	try {
		return new URL(path, "https://preview.invalid").origin === "https://preview.invalid";
	} catch {
		return false;
	}
}
/**
* Origin of the Grok embedder framing this page, or null when the page runs
* top-level (download/export, local `npm run dev`, deployed sites) or under a
* non-Grok parent. Client-only; null during SSR.
*/
function resolveCurrentEmbedderOrigin() {
	if (typeof window === "undefined") return null;
	const ancestorOrigin = typeof location.ancestorOrigins !== "undefined" && location.ancestorOrigins.length > 0 ? location.ancestorOrigins[0] : null;
	return resolveParentEmbedderOrigin(window.parent === window, document.referrer, ancestorOrigin, window.location.hostname);
}
/**
* Install host↔guest messaging. Returns a dispose function.
* Noops (returns a no-op dispose) when not embedded under a Grok parent.
*/
function installPreviewHostBridge(options = {}) {
	const parentOrigin = resolveCurrentEmbedderOrigin();
	if (parentOrigin === null) return () => {};
	const ROOT_STATE_KEY = "__grokPreviewBridgeRoot";
	const originalPushState = window.history.pushState.bind(window.history);
	const originalReplaceState = window.history.replaceState.bind(window.history);
	const isAtHistoryRoot = () => {
		const state = window.history.state;
		return Boolean(state && typeof state === "object" && state[ROOT_STATE_KEY] === true);
	};
	try {
		const current = window.history.state;
		if (!(current !== null && typeof current === "object" && Object.prototype.hasOwnProperty.call(current, ROOT_STATE_KEY))) {
			const isRoot = window.history.length <= 1;
			originalReplaceState(current && typeof current === "object" ? {
				...current,
				[ROOT_STATE_KEY]: isRoot
			} : { [ROOT_STATE_KEY]: isRoot }, "", window.location.href);
		}
	} catch {}
	const post = (message) => {
		window.parent.postMessage(message, parentOrigin);
	};
	const reportLocation = () => {
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "location",
			path: window.location.pathname || "/",
			search: window.location.search,
			hash: window.location.hash
		});
	};
	const reportRoutes = () => {
		const paths = options.getRoutePaths?.() ?? [];
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "routes",
			paths
		});
	};
	const defaultNavigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		try {
			const url = new URL(path, window.location.origin);
			if (url.origin !== window.location.origin) return;
			const next = `${url.pathname}${url.search}${url.hash}`;
			window.history.pushState(window.history.state, "", next);
			window.dispatchEvent(new PopStateEvent("popstate", { state: window.history.state }));
		} catch {}
	};
	const navigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		if (options.navigate) {
			options.navigate(path);
			return;
		}
		defaultNavigate(path);
	};
	const announce = () => {
		reportLocation();
		reportRoutes();
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "ready"
		});
	};
	const onHello = (data) => {
		if (!HelloSchema.safeParse(data).success) return;
		announce();
	};
	const onNavigate = (data) => {
		const parsed = NavigateSchema.safeParse(data);
		if (!parsed.success) return;
		navigate(parsed.data.path);
		queueMicrotask(reportLocation);
	};
	const onHistory = (data) => {
		const parsed = HistorySchema.safeParse(data);
		if (!parsed.success) return;
		if (parsed.data.delta === -1 && isAtHistoryRoot()) return;
		window.history.go(parsed.data.delta);
	};
	const onConnectorTokenReady = (data) => {
		if (!ConnectorTokenReadySchema.safeParse(data).success) return;
		window.dispatchEvent(new Event(CONNECTOR_TOKEN_READY_EVENT));
	};
	const hostMessageHandlers = /* @__PURE__ */ new Map([
		["hello", onHello],
		["navigate", onNavigate],
		["history", onHistory],
		["connector-token-ready", onConnectorTokenReady]
	]);
	const onMessage = (event) => {
		if (event.source !== window.parent) return;
		if (event.origin !== parentOrigin) return;
		const envelope = EnvelopeSchema.safeParse(event.data);
		if (!envelope.success || envelope.data.version !== 1) return;
		hostMessageHandlers.get(envelope.data.type)?.(event.data);
	};
	const onPopState = () => {
		reportLocation();
	};
	const onHashChange = () => {
		reportLocation();
	};
	window.history.pushState = (data, unused, url) => {
		const next = data && typeof data === "object" ? {
			...data,
			[ROOT_STATE_KEY]: false
		} : data;
		originalPushState(next, unused, url);
		reportLocation();
	};
	window.history.replaceState = (data, unused, url) => {
		const next = isAtHistoryRoot() ? {
			...data && typeof data === "object" ? data : {},
			[ROOT_STATE_KEY]: true
		} : data;
		originalReplaceState(next, unused, url);
		reportLocation();
	};
	window.addEventListener("message", onMessage);
	window.addEventListener("popstate", onPopState);
	window.addEventListener("hashchange", onHashChange);
	announce();
	return () => {
		window.removeEventListener("message", onMessage);
		window.removeEventListener("popstate", onPopState);
		window.removeEventListener("hashchange", onHashChange);
		window.history.pushState = originalPushState;
		window.history.replaceState = originalReplaceState;
	};
}
/** Collect static path patterns from a TanStack route tree (best-effort). */
function collectRoutePathsFromTree(routeTree) {
	const paths = /* @__PURE__ */ new Set();
	const walk = (node) => {
		if (!node || typeof node !== "object") return;
		const record = node;
		const full = typeof record.fullPath === "string" ? record.fullPath : typeof record.path === "string" ? record.path : null;
		if (full !== null && full !== "") paths.add(full.startsWith("/") ? full : `/${full}`);
		else if (full === "") paths.add("/");
		const children = record.children;
		if (Array.isArray(children)) for (const child of children) walk(child);
		else if (children && typeof children === "object") for (const child of Object.values(children)) walk(child);
	};
	walk(routeTree);
	return [...paths];
}
/**
* Mount once in `__root.tsx` so the Grok preview chrome can drive navigation
* (and later receive registered routes). Noops when the app is not embedded.
*/
function PreviewHostBridge() {
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		return installPreviewHostBridge({
			navigate: (path) => {
				router.history.push(path);
			},
			getRoutePaths: () => collectRoutePathsFromTree(router.routeTree)
		});
	}, [router]);
	return null;
}
var styles_default = "/assets/styles-CIfYO1tJ.css";
var APP_NAME = "Pokopia Habitat Manager";
var Route$11 = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: APP_NAME },
			{
				name: "description",
				content: "A private manager for Pokémon Pokopia habitats, locations, and assignments."
			},
			{
				name: "theme-color",
				content: "#2f6b45"
			}
		],
		links: [
			{
				rel: "icon",
				type: "image/svg+xml",
				href: "/favicon.svg"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700&family=Fraunces:opsz,wght@9..144,560;9..144,640&display=swap"
			},
			{
				rel: "manifest",
				href: "/__grok/manifest.webmanifest"
			},
			{
				rel: "apple-touch-icon",
				href: "/__grok/icon-180.png"
			}
		]
	}),
	component: RootComponent,
	notFoundComponent: NotFound
});
function NotFound() {
	const { m } = useI18n();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "grid min-h-screen place-items-center bg-paper px-6 text-ink",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-4xl",
					children: m.common.pageNotFound
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted",
					children: m.common.pageNotFoundBody
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/",
					search: emptyPokemonSearch,
					className: "mt-4 inline-flex h-11 items-center rounded-md bg-moss px-4 text-sm font-semibold text-card",
					children: m.common.backToPokemon
				})
			]
		})
	});
}
function RootComponent() {
	const [client] = (0, import_react.useState)(() => new QueryClient({ defaultOptions: { queries: {
		staleTime: 5e3,
		retry: 1,
		refetchOnWindowFocus: false
	} } }));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PreviewHostBridge, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(I18nProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(QueryClientProvider, {
				client,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, { position: "top-center" })]
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})
		] })]
	});
}
var $$splitComponentImporter$9 = () => import("../_app-CITOHKA2.mjs");
var Route$10 = createFileRoute("/_app")({ component: lazyRouteComponent($$splitComponentImporter$9, "component") });
var $$splitComponentImporter$8 = () => import("./login-CGUc31ol.mjs");
var Route$9 = createFileRoute("/login")({ component: lazyRouteComponent($$splitComponentImporter$8, "component") });
function parseSearch(search) {
	const sort = SORTS.includes(search.sort) ? search.sort : "name-asc";
	const habitatStatus = search.habitatStatus === "with" || search.habitatStatus === "without" ? search.habitatStatus : "all";
	const locationStatus = search.locationStatus === "with" || search.locationStatus === "without" ? search.locationStatus : "all";
	const pageNumber = Number(search.page);
	return {
		q: typeof search.q === "string" ? search.q : "",
		sort,
		habitatStatus,
		locationStatus,
		location: typeof search.location === "string" ? search.location : "",
		habitat: typeof search.habitat === "string" ? search.habitat : "",
		page: Number.isFinite(pageNumber) && pageNumber > 0 ? Math.floor(pageNumber) : 1
	};
}
var $$splitComponentImporter$7 = () => import("../_app-BYxCE2js.mjs");
var Route$8 = createFileRoute("/_app/")({
	validateSearch: parseSearch,
	component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
var $$splitComponentImporter$6 = () => import("./assignments-BIZVzYC_.mjs");
var Route$7 = createFileRoute("/_app/assignments")({ component: lazyRouteComponent($$splitComponentImporter$6, "component") });
var $$splitComponentImporter$5 = () => import("./habitats-BlKiTlfR.mjs");
var Route$6 = createFileRoute("/_app/habitats")({ component: lazyRouteComponent($$splitComponentImporter$5, "component") });
var $$splitComponentImporter$4 = () => import("./locations-CwkVyW-j.mjs");
var Route$5 = createFileRoute("/_app/locations")({ component: lazyRouteComponent($$splitComponentImporter$4, "component") });
var $$splitComponentImporter$3 = () => import("./settings-BnGak61E.mjs");
var Route$4 = createFileRoute("/_app/settings")({ component: lazyRouteComponent($$splitComponentImporter$3, "component") });
var $$splitComponentImporter$2 = () => import("./habitats._habitatId-CZeryP-c.mjs");
var Route$3 = createFileRoute("/_app/habitats/$habitatId")({ component: lazyRouteComponent($$splitComponentImporter$2, "component") });
var $$splitComponentImporter$1 = () => import("./locations._locationId-CR2dPmPM.mjs");
var Route$2 = createFileRoute("/_app/locations/$locationId")({ component: lazyRouteComponent($$splitComponentImporter$1, "component") });
var $$splitComponentImporter = () => import("./pokemon._pokemonId-CmubcZ4x.mjs");
var Route$1 = createFileRoute("/_app/pokemon/$pokemonId")({ component: lazyRouteComponent($$splitComponentImporter, "component") });
var Route = createFileRoute("/api/auth/$")({ server: { handlers: {
	GET: ({ request }) => auth.handler(request),
	POST: ({ request }) => auth.handler(request)
} } });
var AppRoute = Route$10.update({
	id: "/_app",
	getParentRoute: () => Route$11
});
var LoginRoute = Route$9.update({
	id: "/login",
	path: "/login",
	getParentRoute: () => Route$11
});
var AppIndexRoute = Route$8.update({
	id: "/",
	path: "/",
	getParentRoute: () => AppRoute
});
var AppAssignmentsRoute = Route$7.update({
	id: "/assignments",
	path: "/assignments",
	getParentRoute: () => AppRoute
});
var AppHabitatsRoute = Route$6.update({
	id: "/habitats",
	path: "/habitats",
	getParentRoute: () => AppRoute
});
var AppLocationsRoute = Route$5.update({
	id: "/locations",
	path: "/locations",
	getParentRoute: () => AppRoute
});
var AppSettingsRoute = Route$4.update({
	id: "/settings",
	path: "/settings",
	getParentRoute: () => AppRoute
});
var AppHabitatsHabitatIdRoute = Route$3.update({
	id: "/$habitatId",
	path: "/$habitatId",
	getParentRoute: () => AppHabitatsRoute
});
var AppLocationsLocationIdRoute = Route$2.update({
	id: "/$locationId",
	path: "/$locationId",
	getParentRoute: () => AppLocationsRoute
});
var AppPokemonPokemonIdRoute = Route$1.update({
	id: "/pokemon/$pokemonId",
	path: "/pokemon/$pokemonId",
	getParentRoute: () => AppRoute
});
var ApiAuthSplatRoute = Route.update({
	id: "/api/auth/$",
	path: "/api/auth/$",
	getParentRoute: () => Route$11
});
var AppHabitatsRouteChildren = { AppHabitatsHabitatIdRoute };
var AppHabitatsRouteWithChildren = AppHabitatsRoute._addFileChildren(AppHabitatsRouteChildren);
var AppLocationsRouteChildren = { AppLocationsLocationIdRoute };
var AppRouteChildren = {
	AppAssignmentsRoute,
	AppHabitatsRoute: AppHabitatsRouteWithChildren,
	AppLocationsRoute: AppLocationsRoute._addFileChildren(AppLocationsRouteChildren),
	AppSettingsRoute,
	AppIndexRoute,
	AppPokemonPokemonIdRoute
};
var rootRouteChildren = {
	AppRoute: AppRoute._addFileChildren(AppRouteChildren),
	LoginRoute,
	ApiAuthSplatRoute
};
var routeTree = Route$11._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
function getRouter() {
	return createRouter({
		routeTree,
		rewrite: previewPathRewrite(),
		defaultErrorComponent: AppErrorComponent
	});
}
export { Route$8 as a, useCopy as c, groupLabel as d, needsMove as f, Route$3 as i, useI18n as l, Route$1 as n, parseSearch as o, sortPokemon as p, Route$2 as r, LanguageSwitch as s, router_exports as t, filterPokemon as u };
