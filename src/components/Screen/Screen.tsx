import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  View,
  useColorScheme,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';

import { colors } from '@/theme';

import { Container } from '../Container';
import type { AccessibilityProps } from '../shared/types';

export type ScreenProps = AccessibilityProps & {
  children: React.ReactNode;
  scrollable?: boolean;
  centered?: boolean;
  keyboardAware?: boolean;
  backgroundColor?: string;
  withHorizontalPadding?: boolean;
  constrainWidth?: boolean;
  safeAreaEdges?: Edge[];
  statusBarStyle?: 'light' | 'dark' | 'auto';
  style?: StyleProp<ViewStyle>;
  contentContainerStyle?: StyleProp<ViewStyle>;
};

export function Screen({
  children,
  scrollable = false,
  centered = false,
  keyboardAware = false,
  backgroundColor = colors.background,
  withHorizontalPadding = true,
  constrainWidth = true,
  safeAreaEdges = ['top', 'bottom', 'left', 'right'],
  statusBarStyle = 'auto',
  style,
  contentContainerStyle,
  accessibilityLabel,
  testID,
}: ScreenProps) {
  const colorScheme = useColorScheme();
  const resolvedStatusBarStyle =
    statusBarStyle === 'auto'
      ? colorScheme === 'dark'
        ? 'light-content'
        : 'dark-content'
      : statusBarStyle === 'dark'
        ? 'dark-content'
        : 'light-content';

  const innerContent =
    constrainWidth || withHorizontalPadding ? (
      <Container constrainWidth={constrainWidth} withHorizontalPadding={withHorizontalPadding}>
        {children}
      </Container>
    ) : (
      <View style={styles.fullWidth}>{children}</View>
    );

  const layoutContent = scrollable ? (
    <ScrollView
      contentContainerStyle={[
        centered && styles.centered,
        styles.scrollContent,
        contentContainerStyle,
      ]}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
      style={styles.flex}
    >
      {innerContent}
    </ScrollView>
  ) : (
    <View style={[styles.flex, centered && styles.centered, contentContainerStyle]}>
      {innerContent}
    </View>
  );

  const keyboardContent = keyboardAware ? (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.flex}
    >
      {layoutContent}
    </KeyboardAvoidingView>
  ) : (
    layoutContent
  );

  return (
    <SafeAreaView
      accessibilityLabel={accessibilityLabel}
      edges={safeAreaEdges}
      style={[styles.flex, { backgroundColor }, style]}
      testID={testID}
    >
      <StatusBar backgroundColor={backgroundColor} barStyle={resolvedStatusBarStyle} />
      {keyboardContent}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  fullWidth: {
    flex: 1,
    width: '100%',
  },
  centered: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  scrollContent: {
    flexGrow: 1,
  },
});
