jest.mock("expo-file-system", () => ({ Paths: { document: { uri: "file:///ici/Documents/" } } }));
import { dossierActuel } from "./dossierActuel";

const AVANT = "file:///var/mobile/Containers/Data/Application/0A1B2C3D-1111-2222-3333-444455556666/Documents/photos/a%20b.jpg";
const ICI = "file:///var/mobile/Containers/Data/Application/FFFFFFFF-1111-2222-3333-444455556666/Documents";

test("l'adresse d'une ancienne version mène au dossier actuel", () => {
  expect(dossierActuel(JSON.stringify([{ uri: AVANT }, { uri: AVANT }]), ICI)).toBe(JSON.stringify([{ uri: ICI + "/photos/a%20b.jpg" }, { uri: ICI + "/photos/a%20b.jpg" }]));
  expect(dossierActuel(AVANT)).toBe("file:///ici/Documents/photos/a%20b.jpg");
});
test("Android, web, vide : inchangés", () => {
  for (const x of ["file:///data/user/0/com.sogerg.app/files/photos/a.jpg", "https://exemple.fr/Documents/", "", null]) expect(dossierActuel(x, ICI)).toBe(x);
});
