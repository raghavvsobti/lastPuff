import { useEffect, type ReactNode, type RefObject } from 'react';
import { Keyboard, KeyboardAvoidingView, TextInput, type ScrollViewInstance, type StyleProp, type ViewStyle } from 'react-native';

/**
 * 'padding' on both platforms. Android draws edge to edge (SDK 58), so the window no longer
 * shrinks for the keyboard by itself, and a KeyboardAvoidingView with no behavior did nothing there.
 */
export const KEYBOARD_BEHAVIOR = 'padding' as const;

/** Room left above the focused field when it is scrolled into view. */
export const FIELD_MARGIN = 96;

/** KeyboardAvoidingView with the app's settings. Use it around every screen that has a text field. */
export function KeyboardAvoider({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  return (
    <KeyboardAvoidingView behavior={KEYBOARD_BEHAVIOR} style={style}>
      {children}
    </KeyboardAvoidingView>
  );
}

/**
 * When the keyboard opens, scrolls the focused field into view inside this ScrollView,
 * so the field and its label sit above the keyboard. Does nothing when no field in it is focused.
 */
export function useScrollToFocusedField(scroll: RefObject<ScrollViewInstance | null>) {
  useEffect(() => {
    const show = Keyboard.addListener(process.env.EXPO_OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow', () => {
      // Wait one frame so the KeyboardAvoidingView has resized the scroll area.
      requestAnimationFrame(() => {
        const input = TextInput.State.currentlyFocusedInput?.();
        const view = scroll.current;
        const inner = view?.getInnerViewRef?.();
        if (!input || !view || !inner) return;
        try {
          input.measureLayout(inner, (_x, y) => view.scrollTo({ y: Math.max(0, y - FIELD_MARGIN), animated: true }), () => undefined);
        } catch {
          // A field outside this ScrollView: leave the scroll where it is.
        }
      });
    });
    return () => show.remove();
  }, [scroll]);
}
