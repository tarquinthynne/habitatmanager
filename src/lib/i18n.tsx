import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { dexLabel, formatWhen, habitatName, locationName } from "@/lib/pokopia/format";
import type { HabitatRow } from "@/lib/pokopia/types";

export type Locale = "en" | "pl";

const STORAGE_KEY = "pokopia-locale";

function enCount(n: number, one: string, many: string) {
  return n === 1 ? `1 ${one}` : `${n} ${many}`;
}

function plCount(n: number, one: string, few: string, many: string) {
  const abs = Math.abs(Math.trunc(n));
  const mod10 = abs % 10;
  const mod100 = abs % 100;
  const word = abs === 1 ? one : mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14) ? few : many;
  return `${n} ${word}`;
}

const en = {
  brand: { kicker: "Pokémon Pokopia", title: "Habitat Manager" },
  nav: {
    pokemon: "Pokémon",
    assignments: "Edit Assignments",
    habitats: "Habitats",
    locations: "Locations",
    settings: "Settings",
    menu: "Menu",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    main: "Main",
  },
  lang: {
    label: "Language",
    en: "English",
    pl: "Polski",
    hint: "Interface language. Pokémon names stay in English, matching the catalogue.",
  },
  places: {
    "withered-wastelands": "Withered Wastelands",
    "bleak-beach": "Bleak Beach",
    "rocky-ridges": "Rocky Ridges",
    "sparkling-skylands": "Sparkling Skylands",
    "palette-town": "Palette Town",
    "bubbly-basin": "Bubbly Basin",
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
    showing: (start: number, end: number, total: number) => `Showing ${start}–${end} of ${total}`,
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
    movePokemon: "Move the Pokémon!",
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
    Unauthorized: "Your session expired. Sign in again.",
  } as Record<string, string>,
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
      "no-habitat-first": "Pokémon without a habitat first",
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
    habitatLine: (name: string) => `Habitat: ${name}`,
    locationLine: (name: string) => `Location: ${name}`,
  },
  assignments: {
    title: "Edit assignments",
    description: "Change one Pokémon at a time. Nothing is stored until you click Save.",
    searchPlaceholder: "Search the catalogue",
    modalTitle: "Edit assignment",
    modalBody: "Habitat and location are saved separately, and only when you click Save.",
  },
  habitats: {
    title: "Habitats",
    description: "Your habitat list starts empty. Create the ones you want to track.",
    create: "Create habitat",
    emptyTitle: "No habitats yet",
    emptyBody:
      "Create a habitat, then assign Pokémon to it. Pokémon records and location assignments are kept even if you later delete a habitat.",
    count: (n: number) => enCount(n, "Pokémon", "Pokémon"),
    habitatId: "Habitat ID",
    deleteTitle: (name: string) => `Delete ${name}?`,
    deleteFallback: "Delete habitat?",
    deleteConfirm: "Delete habitat",
    deleteEmpty: (name: string) => `This permanently deletes ${name}. No Pokémon are assigned to it.`,
    deleteSome: (name: string, count: number) =>
      `Deleting ${name} removes the habitat assignment from ${count} Pokémon. It does not delete those Pokémon records, and it does not change any game location assigned directly to them.`,
    deleted: (name: string) => `Deleted ${name}. Pokémon records were kept.`,
    deleteFailed: "Could not delete the habitat.",
    createTitle: "Create habitat",
    createBody: "This is saved to your private habitat database.",
    locationHint: "Optional. This does not assign the location to Pokémon.",
    created: (name: string) => `Created ${name}.`,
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
    assignedSkipped: (assigned: number, skipped: number) =>
      `Assigned ${assigned}. ${skipped} already had a habitat and were left unchanged.`,
    assigned: (n: number) => `Assigned ${enCount(n, "Pokémon", "Pokémon")}.`,
    assignFailed: "Could not assign Pokémon.",
    removed: (pokemon: string, habitat: string) =>
      `Removed ${pokemon} from ${habitat}. Location assignment unchanged.`,
    removeFailed: "Could not remove the Pokémon.",
    assignedTitle: "Assigned Pokémon",
    noneAssigned: "No Pokémon are assigned to this habitat yet.",
    locationShort: (name: string) => `Location: ${name}`,
    addTitle: "Add Pokémon",
    addBody: "Only Pokémon without a habitat are listed. Their existing location assignments stay as they are.",
    searchUnassigned: "Search unassigned Pokémon",
    selectShown: "Select shown",
    clearSelection: "Clear selection",
    assigning: "Assigning…",
    assignSelected: (n: number) => `Assign ${n} selected`,
    noneMatch: "No unassigned Pokémon match this search.",
  },
  locations: {
    title: "Locations",
    description: "These six game locations are built in. They cannot be deleted. Dream Islands is not included.",
    predefined: "Predefined location",
    view: "View location",
    notFoundTitle: "Location not found",
    notFoundBody: "Only the six predefined Pokopia locations are available.",
    detailDescription:
      "Pokémon are listed here only when this location is assigned directly to them. A habitat's location is separate.",
    filterList: "Filter Pokémon list",
    pokemonHeading: (n: number) => `Pokémon (${n})`,
    nonePokemon: "No Pokémon are assigned to this location.",
    habitatsHeading: (n: number) => `Habitats (${n})`,
    noneHabitats: "No habitats use this location.",
  },
  pokemon: {
    notFoundTitle: "Pokémon not found",
    notFoundBody: "That entry is not in the catalogue.",
    description: "Review the current assignment, then save or cancel. Unsaved choices stay on this page until you decide.",
    currentHabitat: (name: string) => `Current habitat: ${name}`,
    currentLocation: (name: string) => `Current location: ${name}`,
  },
  editor: {
    createdHint: "Habitat created. Click Save to assign this Pokémon.",
    saved: (name: string) => `Saved assignments for ${name}.`,
    habitatHint: "Choose an existing habitat, clear it, or create a new one. This does not change the game location.",
    newHabitat: "New habitat",
    habitatName: "Habitat name",
    draftLocationHint: "Optional. Changing a habitat's location never moves Pokémon.",
    creating: "Creating…",
    createNew: "Create new habitat",
    locationHint: "Independent of the habitat. You can set a location with no habitat, or a habitat with no location.",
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
    exportBody:
      "JSON includes your habitats and assignments. CSV lists every Pokémon with the habitat and location currently assigned.",
    exportJson: "Export JSON backup",
    exportCsv: "Export CSV",
    exporting: "Exporting…",
    jsonDone: "JSON backup downloaded.",
    csvDone: "CSV downloaded.",
    exportFailed: "Export failed.",
    import: "Import backup",
    importBody:
      "Import replaces your habitats and assignments after you confirm. It does not delete Pokémon or change the official catalogue. Invalid files are rejected before anything is overwritten.",
    jsonFile: "JSON backup",
    notApplied: "The backup was not applied.",
    badJson: "That file is not valid JSON.",
    checkFailed: "The backup could not be checked.",
    ready: (habitats: number, assignments: number, current: number) =>
      `Ready to replace your data with ${habitats} habitats and ${assignments} assignments. You currently have ${current} habitats.`,
    confirmTitle: "Replace your habitats and assignments?",
    confirmLabel: "Replace my data",
    confirmBody: (current: number, habitats: number, assignments: number) =>
      `This overwrites your current ${enCount(current, "habitat", "habitats")} and every assignment. The backup contains ${enCount(habitats, "habitat", "habitats")} and ${enCount(assignments, "assignment", "assignments")}. Pokémon catalogue records stay in place.`,
    imported: "Backup imported. Your previous habitats and assignments were replaced.",
    importFailed: "Import failed. Your data was not changed if validation failed.",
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
    continueWith: (label: string) => `Continue with ${label}`,
  },
  likes: {
    ideal: "Ideal habitat",
    favorites: "Favorites",
    none: "None listed",
    kinds: {
      Bright: { name: "Bright", description: "The Pokémon prefers a bright habitat. Lamps and streetlights raise the brightness." },
      Warm: { name: "Warm", description: "The Pokémon prefers a warm habitat. A Heat Rock raises the warmth." },
      Cool: { name: "Cool", description: "The Pokémon prefers a cool habitat. An Icy Rock raises the coolness." },
      Dry: { name: "Dry", description: "The Pokémon prefers a dry habitat. A Smooth Rock raises the dryness." },
      Humid: { name: "Humid", description: "The Pokémon prefers a humid habitat. A Damp Rock raises the humidity." },
      Dark: { name: "Dark", description: "The Pokémon prefers a dark habitat." },
    },
  },
};

type Messages = typeof en;

const pl: Messages = {
  brand: { kicker: "Pokémon Pokopia", title: "Menedżer siedlisk" },
  nav: {
    pokemon: "Pokémon",
    assignments: "Edytuj przypisania",
    habitats: "Siedliska",
    locations: "Lokacje",
    settings: "Ustawienia",
    menu: "Menu",
    openMenu: "Otwórz menu",
    closeMenu: "Zamknij menu",
    main: "Główne",
  },
  lang: {
    label: "Język",
    en: "English",
    pl: "Polski",
    hint: "Język interfejsu. Nazwy Pokémonów zostają po angielsku, tak jak w katalogu.",
  },
  places: {
    "withered-wastelands": "Uschnięte Pustkowia",
    "bleak-beach": "Ponura Plaża",
    "rocky-ridges": "Skaliste Grzbiety",
    "sparkling-skylands": "Skrzące Niebiosy",
    "palette-town": "Miasteczko Paleta",
    "bubbly-basin": "Bąbelkowa Kotlina",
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
    movePokemon: "Przenieść Pokemona!",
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
    Unauthorized: "Sesja wygasła. Zaloguj się ponownie.",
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
      "no-habitat-first": "Najpierw bez siedliska",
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
    locationLine: (name) => `Lokacja: ${name}`,
  },
  assignments: {
    title: "Edytuj przypisania",
    description: "Zmieniasz jednego Pokémona naraz. Nic nie trafia do bazy, dopóki nie klikniesz Zapisz.",
    searchPlaceholder: "Przeszukaj katalog",
    modalTitle: "Edytuj przypisanie",
    modalBody: "Siedlisko i lokacja zapisują się osobno — i tylko po kliknięciu Zapisz.",
  },
  habitats: {
    title: "Siedliska",
    description: "Lista siedlisk zaczyna się pusta. Utwórz te, które chcesz śledzić.",
    create: "Utwórz siedlisko",
    emptyTitle: "Nie ma jeszcze siedlisk",
    emptyBody:
      "Utwórz siedlisko, a potem przypisz do niego Pokémony. Rekordy Pokémonów i przypisania lokacji zostają nawet po usunięciu siedliska.",
    count: (n) => plCount(n, "Pokémon", "Pokémony", "Pokémonów"),
    habitatId: "ID siedliska",
    deleteTitle: (name) => `Usunąć ${name}?`,
    deleteFallback: "Usunąć siedlisko?",
    deleteConfirm: "Usuń siedlisko",
    deleteEmpty: (name) => `To trwale usuwa ${name}. Żaden Pokémon nie jest do niego przypisany.`,
    deleteSome: (name, count) =>
      `Usunięcie ${name} zabiera przypisanie siedliska ${plCount(count, "Pokémonowi", "Pokémonom", "Pokémonom")}. Nie usuwa tych rekordów i nie zmienia lokacji przypisanej bezpośrednio do nich.`,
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
    assignedSkipped: (assigned, skipped) =>
      `Przypisano ${assigned}. Pominięto ${skipped} — ${skipped === 1 ? "już miał siedlisko" : "już miały siedlisko"}.`,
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
    noneMatch: "Żaden nieprzypisany Pokémon nie pasuje do wyszukiwania.",
  },
  locations: {
    title: "Lokacje",
    description: "Te sześć lokacji z gry jest wbudowanych. Nie można ich usunąć. Dream Islands nie są uwzględnione.",
    predefined: "Lokacja z gry",
    view: "Zobacz lokację",
    notFoundTitle: "Nie znaleziono lokacji",
    notFoundBody: "Dostępne są tylko sześć wbudowanych lokacji Pokopii.",
    detailDescription:
      "Pokémony są tu tylko wtedy, gdy ta lokacja jest przypisana bezpośrednio do nich. Lokacja siedliska to osobna sprawa.",
    filterList: "Filtruj listę Pokémonów",
    pokemonHeading: (n) => `Pokémon (${n})`,
    nonePokemon: "Żaden Pokémon nie ma tej lokacji.",
    habitatsHeading: (n) => `Siedliska (${n})`,
    noneHabitats: "Żadne siedlisko nie używa tej lokacji.",
  },
  pokemon: {
    notFoundTitle: "Nie znaleziono Pokémona",
    notFoundBody: "Tego wpisu nie ma w katalogu.",
    description: "Sprawdź obecne przypisanie, potem zapisz albo anuluj. Niezapisane wybory zostają na tej stronie, dopóki nie zdecydujesz.",
    currentHabitat: (name) => `Obecne siedlisko: ${name}`,
    currentLocation: (name) => `Obecna lokacja: ${name}`,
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
    locationHint: "Niezależne od siedliska. Możesz ustawić lokację bez siedliska albo siedlisko bez lokacji.",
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
    exportBody:
      "JSON zawiera Twoje siedliska i przypisania. CSV wymienia każdego Pokémona wraz z aktualnie przypisanym siedliskiem i lokacją.",
    exportJson: "Eksportuj kopię JSON",
    exportCsv: "Eksportuj CSV",
    exporting: "Eksportowanie…",
    jsonDone: "Pobrano kopię JSON.",
    csvDone: "Pobrano CSV.",
    exportFailed: "Eksport nie powiódł się.",
    import: "Importuj kopię",
    importBody:
      "Import zastępuje Twoje siedliska i przypisania po potwierdzeniu. Nie usuwa Pokémonów i nie zmienia oficjalnego katalogu. Nieprawidłowe pliki są odrzucane, zanim cokolwiek zostanie nadpisane.",
    jsonFile: "Kopia JSON",
    notApplied: "Kopia nie została zastosowana.",
    badJson: "Ten plik nie jest poprawnym JSON-em.",
    checkFailed: "Nie udało się sprawdzić kopii.",
    ready: (habitats, assignments, current) =>
      `Gotowe do zastąpienia danych: ${plCount(habitats, "siedlisko", "siedliska", "siedlisk")} i ${plCount(assignments, "przypisanie", "przypisania", "przypisań")}. Obecnie masz ${plCount(current, "siedlisko", "siedliska", "siedlisk")}.`,
    confirmTitle: "Zastąpić siedliska i przypisania?",
    confirmLabel: "Zastąp moje dane",
    confirmBody: (current, habitats, assignments) =>
      `To nadpisuje obecne ${plCount(current, "siedlisko", "siedliska", "siedlisk")} i wszystkie przypisania. Kopia zawiera ${plCount(habitats, "siedlisko", "siedliska", "siedlisk")} i ${plCount(assignments, "przypisanie", "przypisania", "przypisań")}. Rekordy katalogu Pokémonów zostają.`,
    imported: "Zaimportowano kopię. Poprzednie siedliska i przypisania zostały zastąpione.",
    importFailed: "Import nie powiódł się. Jeśli walidacja się nie udała, dane nie zostały zmienione.",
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
    continueWith: (label) => `Kontynuuj z ${label}`,
  },
  likes: {
    ideal: "Idealne siedlisko",
    favorites: "Ulubione",
    none: "Brak na liście",
    kinds: {
      Bright: { name: "Jasne", description: "Pokémon woli jasne siedlisko. Lampy i latarnie podnoszą jasność." },
      Warm: { name: "Ciepłe", description: "Pokémon woli ciepłe siedlisko. Heat Rock podnosi ciepło." },
      Cool: { name: "Chłodne", description: "Pokémon woli chłodne siedlisko. Icy Rock podnosi chłód." },
      Dry: { name: "Suche", description: "Pokémon woli suche siedlisko. Smooth Rock podnosi suchość." },
      Humid: { name: "Wilgotne", description: "Pokémon woli wilgotne siedlisko. Damp Rock podnosi wilgotność." },
      Dark: { name: "Ciemne", description: "Pokémon woli ciemne siedlisko." },
    },
  },
};

const dictionaries: Record<Locale, Messages> = { en, pl };

type I18nValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  m: Messages;
};

const I18nContext = createContext<I18nValue>({
  locale: "en",
  setLocale: () => {},
  m: en,
});

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "pl" || stored === "en") setLocaleState(stored);
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale === "pl" ? "pl" : "en";
  }, [locale]);

  const value = useMemo<I18nValue>(
    () => ({
      locale,
      setLocale: (next) => {
        setLocaleState(next);
        localStorage.setItem(STORAGE_KEY, next);
      },
      m: dictionaries[locale],
    }),
    [locale],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  return useContext(I18nContext);
}

export function placeName(_m: Messages, _id: string, fallback: string) {
  return fallback;
}

export function localizeError(error: unknown, m: Messages, fallback?: string) {
  const raw = error instanceof Error ? error.message : "";
  if (raw && raw in m.errors) return m.errors[raw];
  if (raw === "Unauthorized") return m.common.sessionExpired;
  if (raw) return raw;
  return fallback ?? m.common.somethingWrong;
}

export function useCopy() {
  const { m, locale } = useI18n();
  const locationLabels = { none: m.common.noLocationAssigned, unknown: m.common.unknownLocation };
  const habitatLabels = { none: m.common.noHabitatAssigned, unknown: m.common.unknownHabitat };
  const translatePlace = (id: string, name: string) => placeName(m, id, name);
  return {
    m,
    locale,
    dex: (n: number | null) => dexLabel(n, m.common.noDex),
    habitat: (habitats: HabitatRow[], id: string | null) => habitatName(habitats, id, habitatLabels),
    location: (locations: { id: string; name: string }[], id: string | null) =>
      locationName(locations, id, locationLabels, translatePlace),
    place: translatePlace,
    when: (iso: string) => formatWhen(iso, locale, m.common.unknownDate),
    error: (error: unknown, fallback?: string) => localizeError(error, m, fallback),
  };
}

export function LanguageSwitch() {
  const { locale, setLocale, m } = useI18n();
  return (
    <div className="inline-flex rounded-full border border-line bg-paper p-0.5" role="group" aria-label={m.lang.label}>
      {(["en", "pl"] as const).map((code) => {
        const active = locale === code;
        return (
          <button
            key={code}
            type="button"
            aria-pressed={active}
            onClick={() => setLocale(code)}
            className={
              active
                ? "h-11 min-w-11 rounded-full bg-moss px-3 text-xs font-semibold text-card"
                : "h-11 min-w-11 rounded-full px-3 text-xs font-semibold text-ink"
            }
          >
            {code === "en" ? "EN" : "PL"}
          </button>
        );
      })}
    </div>
  );
}
