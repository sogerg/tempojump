import { dossierActuel } from './dossierActuel';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { File, Paths } from 'expo-file-system';
import { CoursePlan, CustomChecklistItem, Horse, HorseChecklistData, JournalEntry } from '../types';
import { UnitSystem } from './units';
import { RatingPromptState, parseRatingPromptState } from './ratingPrompt';
import { CourseWalk, parseCourseWalks } from './reco';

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
  const raw = dossierActuel(await AsyncStorage.getItem(HORSES_KEY));
  return raw ? (JSON.parse(raw) as Horse[]) : [];
}

export async function saveHorses(horses: Horse[]): Promise<void> {
  await AsyncStorage.setItem(HORSES_KEY, JSON.stringify(horses));
}

export async function loadRiderStepLength(): Promise<number | null> {
  const raw = await AsyncStorage.getItem(RIDER_STEP_LENGTH_KEY);
  return raw ? Number(raw) : null;
}

export async function saveRiderStepLength(stepLength: number): Promise<void> {
  await AsyncStorage.setItem(RIDER_STEP_LENGTH_KEY, String(stepLength));
}

export async function loadSelectedHorseId(): Promise<string | null> {
  return AsyncStorage.getItem(SELECTED_HORSE_KEY);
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
  const raw = await AsyncStorage.getItem(CHECKLIST_STATE_KEY);
  return raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
}

export async function saveChecklistState(state: Record<string, boolean>): Promise<void> {
  await AsyncStorage.setItem(CHECKLIST_STATE_KEY, JSON.stringify(state));
}

export async function loadCustomChecklistItems(): Promise<CustomChecklistItem[]> {
  const raw = await AsyncStorage.getItem(CUSTOM_CHECKLIST_ITEMS_KEY);
  return raw ? (JSON.parse(raw) as CustomChecklistItem[]) : [];
}

export async function saveCustomChecklistItems(items: CustomChecklistItem[]): Promise<void> {
  await AsyncStorage.setItem(CUSTOM_CHECKLIST_ITEMS_KEY, JSON.stringify(items));
}

/** Check-lists "matériel du cheval", indexées par id de monture. */
export async function loadHorseChecklists(): Promise<Record<string, HorseChecklistData>> {
  const raw = await AsyncStorage.getItem(HORSE_CHECKLISTS_KEY);
  return raw ? (JSON.parse(raw) as Record<string, HorseChecklistData>) : {};
}

export async function saveHorseChecklists(data: Record<string, HorseChecklistData>): Promise<void> {
  await AsyncStorage.setItem(HORSE_CHECKLISTS_KEY, JSON.stringify(data));
}

/** Copie un fichier (photo/vidéo) choisi par l'utilisateur vers le stockage permanent de l'app. */
export function copyToPersistentStorage(sourceUri: string, filename: string): string {
  const destination = new File(Paths.document, filename);
  const source = new File(sourceUri);
  source.copySync(destination);
  return destination.uri;
}

export async function loadCoursePlans(): Promise<CoursePlan[]> {
  const raw = dossierActuel(await AsyncStorage.getItem(COURSE_PLANS_KEY));
  return raw ? (JSON.parse(raw) as CoursePlan[]) : [];
}

export async function saveCoursePlans(plans: CoursePlan[]): Promise<void> {
  await AsyncStorage.setItem(COURSE_PLANS_KEY, JSON.stringify(plans));
}

export async function loadJournalEntries(): Promise<JournalEntry[]> {
  const raw = dossierActuel(await AsyncStorage.getItem(JOURNAL_ENTRIES_KEY));
  return raw ? (JSON.parse(raw) as JournalEntry[]) : [];
}

export async function saveJournalEntries(entries: JournalEntry[]): Promise<void> {
  await AsyncStorage.setItem(JOURNAL_ENTRIES_KEY, JSON.stringify(entries));
}

export async function loadRatingPromptState(): Promise<RatingPromptState> {
  return parseRatingPromptState(await AsyncStorage.getItem(RATING_PROMPT_KEY));
}

export async function saveRatingPromptState(state: RatingPromptState): Promise<void> {
  await AsyncStorage.setItem(RATING_PROMPT_KEY, JSON.stringify(state));
}

/** Recos en marchant (1.1). Absent sur un téléphone venu de la 1.0.x : liste vide. */
export async function loadCourseWalks(): Promise<CourseWalk[]> {
  return parseCourseWalks(await AsyncStorage.getItem(COURSE_WALKS_KEY));
}

export async function saveCourseWalks(walks: CourseWalk[]): Promise<void> {
  await AsyncStorage.setItem(COURSE_WALKS_KEY, JSON.stringify(walks));
}

/** Ajoute ou remplace une reco (même id), en tête de liste ; rend la liste enregistrée. */
export async function upsertCourseWalk(walk: CourseWalk): Promise<CourseWalk[]> {
  const walks = await loadCourseWalks();
  const next = [walk, ...walks.filter((w) => w.id !== walk.id)];
  await saveCourseWalks(next);
  return next;
}

export async function deleteCourseWalk(id: string): Promise<CourseWalk[]> {
  const next = (await loadCourseWalks()).filter((w) => w.id !== id);
  await saveCourseWalks(next);
  return next;
}

/** Vrai si le cavalier a déjà enregistré un pas étalonné (sinon l'app part de 1 m par défaut). */
export async function isRiderStepCalibrated(): Promise<boolean> {
  return (await AsyncStorage.getItem(RIDER_STEP_LENGTH_KEY)) !== null;
}
