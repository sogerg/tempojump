import { dossierActuel } from './dossierActuel';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { File, Paths } from 'expo-file-system';
import { CoursePlan, CustomChecklistItem, Horse, HorseChecklistData, JournalEntry } from '../types';
import { UnitSystem } from './units';
import { RatingPromptState, parseRatingPromptState } from './ratingPrompt';
import { CourseWalk, parseCourseWalks } from './reco';
import { ecrireJson, ecrireTexte, enFile, lireJson, lireTexte } from './stockageSur';

const HORSES_KEY = '@cavalier/horses';
const RIDER_STEP_LENGTH_KEY = '@cavalier/riderStepLength';
const SELECTED_HORSE_KEY = '@cavalier/selectedHorseId';
const LANGUAGE_KEY = '@cavalier/language';
const UNIT_SYSTEM_KEY = '@cavalier/unitSystem';
const DARK_MODE_KEY = '@cavalier/darkMode';
const CHECKLIST_STATE_KEY = '@cavalier/checklistState';
const CUSTOM_CHECKLIST_ITEMS_KEY = '@cavalier/customChecklistItems';
const HORSE_CHECKLISTS_KEY = '@cavalier/horseChecklists';
const COURSE_PLANS_KEY = '@cavalier/coursePlans';
const JOURNAL_ENTRIES_KEY = '@cavalier/journalEntries';
const RATING_PROMPT_KEY = '@cavalier/ratingPrompt';
const COURSE_WALKS_KEY = '@cavalier/courseWalks';

export async function loadHorses(): Promise<Horse[]> {
  return lireJson<Horse[]>(HORSES_KEY, [], dossierActuel);
}

export async function saveHorses(horses: Horse[]): Promise<void> {
  await ecrireJson(HORSES_KEY, horses);
}

export async function loadRiderStepLength(): Promise<number | null> {
  const raw = await lireTexte(RIDER_STEP_LENGTH_KEY);
  return raw ? Number(raw) : null;
}

export async function saveRiderStepLength(stepLength: number): Promise<void> {
  await ecrireTexte(RIDER_STEP_LENGTH_KEY, String(stepLength));
}

export async function loadSelectedHorseId(): Promise<string | null> {
  return lireTexte(SELECTED_HORSE_KEY);
}

export async function saveSelectedHorseId(id: string | null): Promise<void> {
  if (id === null) {
    await AsyncStorage.removeItem(SELECTED_HORSE_KEY);
  } else {
    await AsyncStorage.setItem(SELECTED_HORSE_KEY, id);
  }
}

export async function loadLanguage(): Promise<string | null> {
  return AsyncStorage.getItem(LANGUAGE_KEY);
}

export async function saveLanguage(code: string): Promise<void> {
  await AsyncStorage.setItem(LANGUAGE_KEY, code);
}

export async function loadUnitSystem(): Promise<UnitSystem | null> {
  const raw = await AsyncStorage.getItem(UNIT_SYSTEM_KEY);
  return raw === 'metric' || raw === 'imperial' ? raw : null;
}

export async function saveUnitSystem(system: UnitSystem): Promise<void> {
  await AsyncStorage.setItem(UNIT_SYSTEM_KEY, system);
}

export async function loadDarkMode(): Promise<boolean | null> {
  const raw = await AsyncStorage.getItem(DARK_MODE_KEY);
  return raw === null ? null : raw === 'true';
}

export async function saveDarkMode(value: boolean): Promise<void> {
  await AsyncStorage.setItem(DARK_MODE_KEY, String(value));
}

export async function loadChecklistState(): Promise<Record<string, boolean>> {
  return lireJson<Record<string, boolean>>(CHECKLIST_STATE_KEY, {});
}

export async function saveChecklistState(state: Record<string, boolean>): Promise<void> {
  await ecrireJson(CHECKLIST_STATE_KEY, state);
}

export async function loadCustomChecklistItems(): Promise<CustomChecklistItem[]> {
  return lireJson<CustomChecklistItem[]>(CUSTOM_CHECKLIST_ITEMS_KEY, []);
}

export async function saveCustomChecklistItems(items: CustomChecklistItem[]): Promise<void> {
  await ecrireJson(CUSTOM_CHECKLIST_ITEMS_KEY, items);
}

/** Check-lists "matériel du cheval", indexées par id de monture. */
export async function loadHorseChecklists(): Promise<Record<string, HorseChecklistData>> {
  return lireJson<Record<string, HorseChecklistData>>(HORSE_CHECKLISTS_KEY, {});
}

export async function saveHorseChecklists(data: Record<string, HorseChecklistData>): Promise<void> {
  await ecrireJson(HORSE_CHECKLISTS_KEY, data);
}

/** Copie un fichier (photo/vidéo) choisi par l'utilisateur vers le stockage permanent de l'app. */
export function copyToPersistentStorage(sourceUri: string, filename: string): string {
  const destination = new File(Paths.document, filename);
  const source = new File(sourceUri);
  source.copySync(destination);
  return destination.uri;
}

export async function loadCoursePlans(): Promise<CoursePlan[]> {
  return lireJson<CoursePlan[]>(COURSE_PLANS_KEY, [], dossierActuel);
}

export async function saveCoursePlans(plans: CoursePlan[]): Promise<void> {
  await ecrireJson(COURSE_PLANS_KEY, plans);
}

export async function loadJournalEntries(): Promise<JournalEntry[]> {
  return lireJson<JournalEntry[]>(JOURNAL_ENTRIES_KEY, [], dossierActuel);
}

export async function saveJournalEntries(entries: JournalEntry[]): Promise<void> {
  await ecrireJson(JOURNAL_ENTRIES_KEY, entries);
}

export async function loadRatingPromptState(): Promise<RatingPromptState> {
  return parseRatingPromptState(await AsyncStorage.getItem(RATING_PROMPT_KEY));
}

export async function saveRatingPromptState(state: RatingPromptState): Promise<void> {
  await ecrireJson(RATING_PROMPT_KEY, state);
}

/** Recos en marchant (1.1). Absent sur un téléphone venu de la 1.0.x : liste vide. */
export async function loadCourseWalks(): Promise<CourseWalk[]> {
  const lues = await lireJson<unknown[]>(COURSE_WALKS_KEY, []);
  return parseCourseWalks(JSON.stringify(lues));
}

export async function saveCourseWalks(walks: CourseWalk[]): Promise<void> {
  await ecrireJson(COURSE_WALKS_KEY, walks);
}

/** Ajoute ou remplace une reco (même id), en tête de liste ; rend la liste enregistrée. */
export async function upsertCourseWalk(walk: CourseWalk): Promise<CourseWalk[]> {
  return enFile(async () => {
    const next = [walk, ...(await loadCourseWalks()).filter((w) => w.id !== walk.id)];
    await ecrireTexte(COURSE_WALKS_KEY, JSON.stringify(next));
    return next;
  });
}

export async function deleteCourseWalk(id: string): Promise<CourseWalk[]> {
  return enFile(async () => {
    const next = (await loadCourseWalks()).filter((w) => w.id !== id);
    await ecrireTexte(COURSE_WALKS_KEY, JSON.stringify(next));
    return next;
  });
}

/** Vrai si le cavalier a déjà enregistré un pas étalonné (sinon l'app part de 1 m par défaut). */
export async function isRiderStepCalibrated(): Promise<boolean> {
  return (await AsyncStorage.getItem(RIDER_STEP_LENGTH_KEY)) !== null;
}
