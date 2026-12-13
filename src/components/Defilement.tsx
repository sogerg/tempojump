// Page qui défile et champs de saisie, clavier ouvert.
//  - iPhone : la page remonte d'elle-même, un geste vers le bas ferme le clavier, et les pavés sans
//    touche de fermeture (nombres, texte sur plusieurs lignes) reçoivent une barre « OK ».
//  - Android bord à bord (SDK 57) : la fenêtre ne se réduit plus quand le clavier s'ouvre. On ajoute
//    sa hauteur en bas de page et on fait remonter le champ actif s'il est caché.
import React, { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { Dimensions, Keyboard, Platform, ScrollView, ScrollViewProps, TextInput, TextInputProps, View } from 'react-native';

const MARGE = 24;

/** Hauteur du clavier (0 fermé), pour une barre fixée en bas d'un écran qui ne défile pas. */
export function useHauteurClavier(): number {
  const [hauteur, setHauteur] = useState(0);
  useEffect(() => {
    const ios = Platform.OS === 'ios';
    const ouvre = Keyboard.addListener(ios ? 'keyboardWillShow' : 'keyboardDidShow', (e) =>
      setHauteur(Math.max(e.endCoordinates.height, Dimensions.get('screen').height - e.endCoordinates.screenY)),
    );
    const ferme = Keyboard.addListener(ios ? 'keyboardWillHide' : 'keyboardDidHide', () => setHauteur(0));
    return () => {
      ouvre.remove();
      ferme.remove();
    };
  }, []);
  return hauteur;
}

export const Defilement = forwardRef<ScrollView, ScrollViewProps>(function Defilement({ children, onScroll, ...props }, refExterne) {
  const ref = useRef<ScrollView>(null);
  const decalage = useRef(0);
  const [clavier, setClavier] = useState(0);
  useImperativeHandle(refExterne, () => ref.current as ScrollView);

  const montrerChamp = useCallback((hautClavier: number) => {
    // Court délai : la réserve du bas doit être posée avant de mesurer.
    setTimeout(() => {
      TextInput.State.currentlyFocusedInput()?.measureInWindow((_x, y, _l, h) => {
        const cache = y + Math.min(h, 140) + MARGE - hautClavier;
        if (cache > 0) ref.current?.scrollTo({ y: decalage.current + cache, animated: true });
      });
    }, 80);
  }, []);

  useEffect(() => {
    if (Platform.OS !== 'android') return;
    const ouvre = Keyboard.addListener('keyboardDidShow', (e) => {
      // `height` oublie la barre de navigation : on se fie aussi au haut du clavier.
      setClavier(Math.max(e.endCoordinates.height, Dimensions.get('screen').height - e.endCoordinates.screenY));
      montrerChamp(e.endCoordinates.screenY);
    });
    const ferme = Keyboard.addListener('keyboardDidHide', () => setClavier(0));
    return () => {
      ouvre.remove();
      ferme.remove();
    };
  }, [montrerChamp]);

  return (
    <ScrollView
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode={Platform.OS === 'ios' ? 'interactive' : 'none'}
      automaticallyAdjustKeyboardInsets
      scrollEventThrottle={32}
      {...props}
      ref={ref}
      onScroll={(e) => {
        decalage.current = e.nativeEvent.contentOffset.y;
        onScroll?.(e);
      }}
    >
      {children}
      {clavier > 0 ? <View style={{ height: clavier }} /> : null}
    </ScrollView>
  );
});

export const ChampTexte = forwardRef<TextInput, TextInputProps>(function ChampTexte(props, ref) {
  const sansFermeture = props.multiline || /pad|numeric/.test(props.keyboardType ?? '');
  return <TextInput inputAccessoryViewButtonLabel={sansFermeture ? 'OK' : undefined} {...props} ref={ref} />;
});
