import React, { useCallback, useState, useRef } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { Alert, I18nManager, ScrollView, Share, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Defilement, ChampTexte } from '../components/Defilement';
import { useTranslation } from 'react-i18next';
import * as ImagePicker from 'expo-image-picker';
import * as Sharing from 'expo-sharing';
import { useVideoPlayer, VideoView } from 'expo-video';
import { avecDeuxPoints } from '../lib/ponctuation';
import { useSettings } from '../context/SettingsContext';
import { copyToPersistentStorage, loadJournalEntries, saveJournalEntries } from '../lib/storage';
import { remuxToFastStart } from '../lib/mp4Faststart';
import { dateLisible, dateLocaleIso, decalerJours } from '../lib/dates';
import { JournalEntry } from '../types';
import { IntroCard } from '../components/IntroCard';
import { ScreenWatermark } from '../components/ScreenWatermark';
import { onSessionLogged } from '../lib/rating';
import { ChevronLeft, ChevronRight, FolderOpen, Pencil, Plus, Save, Share2, Trash2, Video, X } from 'lucide-react-native';

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function VideoPreview({ uri }: { uri: string }) {
  const player = useVideoPlayer(uri);
  return <VideoView style={styles.video} player={player} nativeControls />;
}

export function JournalScreen() {
  const { t, i18n } = useTranslation();
  const { colors } = useSettings();
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const enregistrement = useRef(false);
  const page = useRef<ScrollView>(null);

  const [name, setName] = useState('');
  const [date, setDate] = useState(() => dateLocaleIso());
  const [ranking, setRanking] = useState('');
  const [feeling, setFeeling] = useState('');
  const [improvement, setImprovement] = useState('');
  const [notes, setNotes] = useState('');
  const [videoUri, setVideoUri] = useState<string | null>(null);

  // Relu à chaque affichage de l'onglet : une fiche peut avoir été créée depuis une reco (1.1).
  useFocusEffect(
    useCallback(() => {
      loadJournalEntries().then(setEntries);
    }, [])
  );

  const resetForm = () => {
    setName('');
    setDate(dateLocaleIso());
    setRanking('');
    setFeeling('');
    setImprovement('');
    setNotes('');
    setVideoUri(null);
    setEditingId(null);
  };

  const handleEditEntry = (entry: JournalEntry) => {
    setEditingId(entry.id);
    setName(entry.name);
    setDate(entry.date);
    setRanking(entry.ranking ?? '');
    setFeeling(entry.feeling ?? '');
    setImprovement(entry.improvement ?? '');
    setNotes(entry.notes ?? '');
    setVideoUri(entry.videoUri ?? null);
    ouvrirFormulaire();
  };

  // Le formulaire prend la place de la liste : dessous, il s'ouvrait hors de vue dès quelques séances.
  const ouvrirFormulaire = () => {
    setIsAdding(true);
    page.current?.scrollTo({ y: 0, animated: false });
  };

  const fermerFormulaire = () => {
    resetForm();
    setIsAdding(false);
  };

  const annuler = () => {
    const avant = entries.find((e) => e.id === editingId);
    const memes = [
      [name, avant?.name],
      [ranking, avant?.ranking],
      [feeling, avant?.feeling],
      [improvement, avant?.improvement],
      [notes, avant?.notes],
      [videoUri, avant?.videoUri],
      [date, avant?.date ?? date],
    ].every(([a, b]) => (a ?? '') === (b ?? ''));
    if (memes) return fermerFormulaire();
    Alert.alert(t('common.discardTitle'), '', [
      { text: t('common.keepEditing'), style: 'cancel' },
      { text: t('common.discard'), style: 'destructive', onPress: fermerFormulaire },
    ]);
  };

  const handleShareEntry = async (entry: JournalEntry) => {
    // Libellé + valeur avec la ponctuation de la langue (« Classement : » en français, « Ranking: » ailleurs).
    const sep = i18n.language === 'fr' ? ' : ' : ['ja', 'zh'].includes(i18n.language) ? '：' : ': ';
    const lines = [entry.name, dateLisible(entry.date, i18n.language)];
    if (entry.ranking) lines.push(`${t('journal.rankingLabel')}${sep}${entry.ranking}`);
    if (entry.feeling) lines.push(`${t('journal.feelingLabel')}${sep}${entry.feeling}`);
    if (entry.improvement) lines.push(`${t('journal.improvementLabel')}${sep}${entry.improvement}`);
    if (entry.notes) lines.push(entry.notes);
    await Share.share({ message: lines.join('\n') });

    if (entry.videoUri) {
      const isAvailable = await Sharing.isAvailableAsync();
      if (isAvailable) {
        await Sharing.shareAsync(entry.videoUri, {
          mimeType: 'video/mp4',
          UTI: 'public.mpeg-4',
          dialogTitle: entry.name,
        });
      }
    }
  };

  const pickVideo = async (source: 'camera' | 'library') => {
    const permission =
      source === 'camera'
        ? await ImagePicker.requestCameraPermissionsAsync()
        : await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert(t('common.photoDenied'));
      return;
    }

    const result =
      source === 'camera'
        ? await ImagePicker.launchCameraAsync({ mediaTypes: ['videos'] })
        : await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['videos'] });

    if (result.canceled) return;
    try {
      const persistentUri = copyToPersistentStorage(result.assets[0].uri, `journal-${generateId()}.mp4`);
      remuxToFastStart(persistentUri);
      setVideoUri(persistentUri);
    } catch {
      Alert.alert(t('common.saveFailed'));
    }
  };

  const handleSaveEntry = async () => {
    if (!name.trim()) {
      Alert.alert(t('journal.missingNameTitle'));
      return;
    }
    // Deux appuis rapprochés notaient la séance deux fois.
    if (enregistrement.current) return;
    enregistrement.current = true;
    const entry: JournalEntry = {
      id: editingId ?? generateId(),
      name: name.trim(),
      date,
      videoUri: videoUri ?? undefined,
      ranking: ranking.trim() || undefined,
      feeling: feeling.trim() || undefined,
      improvement: improvement.trim() || undefined,
      notes: notes.trim() || undefined,
    };
    const next = editingId ? entries.map((e) => (e.id === editingId ? entry : e)) : [entry, ...entries];
    try {
      await saveJournalEntries(next);
    } catch {
      return; // l'échec est annoncé par GardeStockage ; la saisie reste dans le formulaire
    } finally {
      enregistrement.current = false;
    }
    setEntries(next);
    // Avis in-app : une nouvelle séance notée au carnet (pas une simple retouche).
    if (!editingId) onSessionLogged();
    fermerFormulaire();
  };

  const handleDeleteEntry = (id: string) => {
    Alert.alert(t('journal.deleteConfirmTitle'), '', [
      { text: t('common.cancel'), style: 'cancel' },
      {
        text: t('common.delete'),
        style: 'destructive',
        onPress: async () => {
          const next = entries.filter((e) => e.id !== id);
          setEntries(next);
          await saveJournalEntries(next);
        },
      },
    ]);
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <ScreenWatermark />
      <Defilement ref={page} contentContainerStyle={styles.content}>
      {isAdding ? null : <IntroCard title={t('journal.title')} subtitle={t('journal.subtitle')} />}
      {isAdding ? null : (
        <TouchableOpacity
          style={[styles.primaryButton, styles.addButton, { backgroundColor: colors.primary }]}
          onPress={ouvrirFormulaire}
          accessibilityRole="button"
        >
          <Plus size={18} color={colors.iconOnPrimary} />
          <Text style={{ color: colors.primaryText, fontWeight: '700', fontSize: 16 }}>{t('journal.addEntry')}</Text>
        </TouchableOpacity>
      )}

      {(isAdding ? [] : entries).map((entry) => (
        <View key={entry.id} style={[styles.entryCard, { borderColor: colors.border, backgroundColor: colors.surface }]}>
          <View style={styles.entryHeader}>
            <View style={{ flex: 1 }}>
              <Text style={[styles.entryName, { color: colors.text }]}>{entry.name}</Text>
              <Text style={[styles.entryDate, { color: colors.textMuted }]}>{dateLisible(entry.date, i18n.language)}</Text>
            </View>
            <View style={styles.entryActions}>
              <TouchableOpacity onPress={() => handleShareEntry(entry)} style={styles.entryActionButton} accessibilityRole="button" accessibilityLabel={t('common.share')}>
                <Share2 size={19} color={colors.accentGold} />
              </TouchableOpacity>
              <TouchableOpacity onPress={() => handleEditEntry(entry)} style={styles.entryActionButton} accessibilityRole="button" accessibilityLabel={t('common.edit')}>
                <Pencil size={19} color={colors.accentGold} />
              </TouchableOpacity>
              <TouchableOpacity onPress={() => handleDeleteEntry(entry.id)} style={styles.entryActionButton} accessibilityRole="button" accessibilityLabel={t('common.delete')}>
                <Trash2 size={19} color={colors.danger} />
              </TouchableOpacity>
            </View>
          </View>

          {entry.ranking ? (
            <Text style={{ color: colors.primary, fontWeight: '600', marginTop: 4 }}>
              {avecDeuxPoints(t('journal.rankingLabel'))}{entry.ranking}
            </Text>
          ) : null}
          {entry.feeling ? (
            <Text style={{ color: colors.text, marginTop: 4 }}>
              <Text style={{ fontWeight: '600' }}>{avecDeuxPoints(t('journal.feelingLabel'))}</Text>
              {entry.feeling}
            </Text>
          ) : null}
          {entry.improvement ? (
            <Text style={{ color: colors.text, marginTop: 4 }}>
              <Text style={{ fontWeight: '600' }}>{avecDeuxPoints(t('journal.improvementLabel'))}</Text>
              {entry.improvement}
            </Text>
          ) : null}
          {entry.notes ? <Text style={{ color: colors.textMuted, marginTop: 4 }}>{entry.notes}</Text> : null}
          {entry.videoUri ? (
            <View style={styles.videoWrapper}>
              <VideoPreview uri={entry.videoUri} />
            </View>
          ) : null}
        </View>
      ))}

      {isAdding ? (
        <View style={styles.form}>
          <Text style={[styles.etiquette, { color: colors.textMuted }]}>{t('journal.nameLabel')}</Text>
          <ChampTexte
            style={[styles.input, { borderColor: colors.border, color: colors.text }]}
            value={name}
            onChangeText={setName}
            accessibilityLabel={t('journal.nameLabel')}
          />
          {/* Date en toutes lettres + veille / lendemain (plus de saisie libre en AAAA-MM-JJ, S24 17/10/2026). */}
          <View style={[styles.input, styles.dateRow, { borderColor: colors.border }]}>
            <TouchableOpacity onPress={() => setDate((d) => decalerJours(d, -1))} accessibilityRole="button" accessibilityLabel={t('journal.dayBefore')} hitSlop={10}>
              {I18nManager.isRTL ? <ChevronRight size={22} color={colors.accentGold} /> : <ChevronLeft size={22} color={colors.accentGold} />}
            </TouchableOpacity>
            <Text style={[styles.dateText, { color: colors.text }]}>{dateLisible(date, i18n.language)}</Text>
            <TouchableOpacity onPress={() => setDate((d) => decalerJours(d, 1))} accessibilityRole="button" accessibilityLabel={t('journal.dayAfter')} hitSlop={10}>
              {I18nManager.isRTL ? <ChevronLeft size={22} color={colors.accentGold} /> : <ChevronRight size={22} color={colors.accentGold} />}
            </TouchableOpacity>
          </View>
          <Text style={[styles.etiquette, { color: colors.textMuted }]}>{t('journal.rankingLabel')}</Text>
          <ChampTexte
            style={[styles.input, { borderColor: colors.border, color: colors.text }]}
            value={ranking}
            onChangeText={setRanking}
            accessibilityLabel={t('journal.rankingLabel')}
          />
          <Text style={[styles.etiquette, { color: colors.textMuted }]}>{t('journal.feelingLabel')}</Text>
          <ChampTexte
            style={[styles.input, styles.notesInput, { borderColor: colors.border, color: colors.text }]}
            value={feeling}
            onChangeText={setFeeling}
            accessibilityLabel={t('journal.feelingLabel')}
            multiline
          />
          <Text style={[styles.etiquette, { color: colors.textMuted }]}>{t('journal.improvementLabel')}</Text>
          <ChampTexte
            style={[styles.input, styles.notesInput, { borderColor: colors.border, color: colors.text }]}
            value={improvement}
            onChangeText={setImprovement}
            accessibilityLabel={t('journal.improvementLabel')}
            multiline
          />
          <Text style={[styles.etiquette, { color: colors.textMuted }]}>{t('journal.notesLabel')}</Text>
          <ChampTexte
            style={[styles.input, styles.notesInput, { borderColor: colors.border, color: colors.text }]}
            value={notes}
            onChangeText={setNotes}
            accessibilityLabel={t('journal.notesLabel')}
            multiline
          />

          <View style={styles.photoButtonsRow}>
            <TouchableOpacity
              style={[styles.videoButton, { backgroundColor: colors.primary }]}
              onPress={() => pickVideo('camera')}
            >
              <Video size={16} color={colors.iconOnPrimary} />
              <Text style={{ color: colors.primaryText, fontWeight: '600' }}>{t('journal.recordVideo')}</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.videoButton, { backgroundColor: colors.segmentBackground }]}
              onPress={() => pickVideo('library')}
            >
              <FolderOpen size={16} color={colors.accentGold} />
              <Text style={{ color: colors.text, fontWeight: '600' }}>{t('journal.pickVideo')}</Text>
            </TouchableOpacity>
          </View>
          {videoUri ? (
            <View style={styles.videoJointe}>
              <Text style={{ color: colors.textMuted, flex: 1 }}>{t('journal.videoAttached')}</Text>
              <TouchableOpacity
                onPress={() => setVideoUri(null)}
                style={styles.entryActionButton}
                accessibilityRole="button"
                accessibilityLabel={t('common.delete')}
              >
                <Trash2 size={19} color={colors.danger} />
              </TouchableOpacity>
            </View>
          ) : null}

          <TouchableOpacity style={[styles.primaryButton, { backgroundColor: colors.primary }]} onPress={handleSaveEntry}>
            <Save size={16} color={colors.iconOnPrimary} />
            <Text style={{ color: colors.primaryText, fontWeight: '700' }}>{t('journal.saveEntry')}</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.primaryButton, { backgroundColor: colors.segmentBackground }]}
            onPress={annuler}
          >
            <X size={16} color={colors.accentGold} />
            <Text style={{ color: colors.text, fontWeight: '700' }}>{t('common.cancel')}</Text>
          </TouchableOpacity>
        </View>
      ) : null}
      </Defilement>
    </View>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 20,
    paddingBottom: 60,
  },
  entryCard: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
  },
  entryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  entryName: {
    fontSize: 17,
    fontWeight: '700',
  },
  entryDate: {
    fontSize: 13,
    marginTop: 2,
  },
  videoWrapper: {
    marginTop: 10,
    aspectRatio: 16 / 9,
    borderRadius: 10,
    overflow: 'hidden',
  },
  video: {
    width: '100%',
    height: '100%',
  },
  form: {},
  etiquette: { fontSize: 13, fontWeight: '600', marginBottom: 5, marginStart: 2 },
  videoJointe: { flexDirection: 'row', alignItems: 'center', marginTop: 6 },
  addButton: { marginTop: 0, marginBottom: 18, paddingVertical: 16 },
  dateRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  dateText: { flex: 1, textAlign: 'center', fontSize: 16 },
  input: {
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    marginBottom: 10,
  },
  notesInput: {
    minHeight: 70,
    textAlignVertical: 'top',
  },
  photoButtonsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  videoButton: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  primaryButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 12,
  },
  entryActions: {
    flexDirection: 'row',
    alignItems: 'center',
    marginEnd: -8,
  },
  entryActionButton: {
    padding: 11,
  },
});
