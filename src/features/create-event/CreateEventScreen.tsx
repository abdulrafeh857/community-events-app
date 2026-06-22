import { useCallback, useMemo, useState } from 'react';
import { Alert, ScrollView, StyleSheet, View } from 'react-native';
import * as ImagePicker from 'expo-image-picker';

import {
  AppHeader,
  AppImage,
  AppText,
  AppTextField,
  Chip,
  PressableCard,
  Screen,
  Spacer,
} from '@/components';
import { CATEGORY_METADATA, type Category } from '@/models/category';
import { goBack, navigateToEvent } from '@/navigation';
import type { CreateEventInput } from '@/services/contracts/create-event';
import { spacing, colors } from '@/theme';
import { useEvents } from '@/state/hooks/useEvents';

type FormState = {
  title: string;
  description: string;
  location: string;
  hostName: string;
  category: Category;
  coverImageUri: string | null;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const INITIAL_FORM: FormState = {
  title: '',
  description: '',
  location: '',
  hostName: '',
  category: 'tech',
  coverImageUri: null,
};

function validateForm(form: FormState): FormErrors {
  const errors: FormErrors = {};

  if (form.title.trim().length < 3) {
    errors.title = 'Title must be at least 3 characters.';
  }

  if (form.description.trim().length < 10) {
    errors.description = 'Description must be at least 10 characters.';
  }

  if (form.location.trim().length < 3) {
    errors.location = 'Location is required.';
  }

  if (form.hostName.trim().length < 2) {
    errors.hostName = 'Host name is required.';
  }

  if (form.coverImageUri === null) {
    errors.coverImageUri = 'Please select a cover image.';
  }

  return errors;
}

export function CreateEventScreen() {
  const { createEvent } = useEvents();
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateField = useCallback(<K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  }, []);

  const handlePickImage = useCallback(async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert('Permission needed', 'Allow photo library access to attach an event image.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [16, 9],
      quality: 0.85,
    });

    if (!result.canceled && result.assets[0] !== undefined) {
      updateField('coverImageUri', result.assets[0].uri);
    }
  }, [updateField]);

  const handleSubmit = useCallback(async () => {
    const nextErrors = validateForm(form);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0 || form.coverImageUri === null) {
      return;
    }

    setIsSubmitting(true);

    try {
      const input: CreateEventInput = {
        title: form.title.trim(),
        description: form.description.trim(),
        category: form.category,
        startDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        location: form.location.trim(),
        coverImageUri: form.coverImageUri,
        hostName: form.hostName.trim(),
      };

      const event = await createEvent(input);
      navigateToEvent(event.id);
    } catch {
      Alert.alert('Unable to create event', 'Please check your details and try again.');
    } finally {
      setIsSubmitting(false);
    }
  }, [createEvent, form]);

  const categoryChips = useMemo(
    () =>
      Object.values(CATEGORY_METADATA).map((category) => (
        <Chip
          accessibilityLabel={`${category.label} category`}
          key={category.id}
          label={category.label}
          onPress={() => updateField('category', category.id)}
          selected={form.category === category.id}
          testID={`create-event-category-${category.id}`}
        />
      )),
    [form.category, updateField],
  );

  return (
    <Screen
      accessibilityLabel="Create event screen"
      keyboardAware
      scrollable
      testID="create-event-screen"
    >
      <AppHeader onBackPress={goBack} subtitle="Share with your community" title="Create Event" />

      <Spacer size="large" />

      <PressableCard
        accessibilityLabel="Select event cover image"
        onPress={() => void handlePickImage()}
        style={form.coverImageUri === null ? styles.imagePlaceholder : undefined}
        testID="create-event-image-picker"
      >
        {form.coverImageUri !== null ? (
          <AppImage
            accessibilityLabel="Selected event cover image"
            aspectRatio={16 / 9}
            source={{ uri: form.coverImageUri }}
            testID="create-event-image-preview"
          />
        ) : (
          <AppText align="center" color="primary" variant="label">
            Tap to add cover image
          </AppText>
        )}
      </PressableCard>

      {errors.coverImageUri !== undefined ? (
        <>
          <Spacer size="extraSmall" />
          <AppText color="error" variant="caption">
            {errors.coverImageUri}
          </AppText>
        </>
      ) : null}

      <Spacer size="large" />

      <AppTextField
        label="Event title"
        onChangeText={(value) => updateField('title', value)}
        placeholder="Dubai Tech Meetup"
        testID="create-event-title"
        value={form.title}
        errorMessage={errors.title}
      />

      <Spacer size="medium" />

      <AppTextField
        label="Description"
        multiline
        numberOfLines={4}
        onChangeText={(value) => updateField('description', value)}
        placeholder="Tell people what to expect..."
        style={styles.multilineInput}
        testID="create-event-description"
        value={form.description}
        errorMessage={errors.description}
      />

      <Spacer size="medium" />

      <AppTextField
        label="Location"
        onChangeText={(value) => updateField('location', value)}
        placeholder="Dubai Internet City"
        testID="create-event-location"
        value={form.location}
        errorMessage={errors.location}
      />

      <Spacer size="medium" />

      <AppTextField
        label="Host name"
        onChangeText={(value) => updateField('hostName', value)}
        placeholder="GDG Dubai"
        testID="create-event-host"
        value={form.hostName}
        errorMessage={errors.hostName}
      />

      <Spacer size="medium" />

      <AppText color="textSecondary" variant="label">
        Category
      </AppText>

      <Spacer size="small" />

      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View style={styles.categoryRow}>{categoryChips}</View>
      </ScrollView>

      <Spacer size="xxl" />

      <PressableCard
        accessibilityLabel="Create event"
        disabled={isSubmitting}
        onPress={() => void handleSubmit()}
        style={styles.submitButton}
        testID="create-event-submit"
      >
        <AppText align="center" color="white" variant="label">
          {isSubmitting ? 'Creating...' : 'Create Event'}
        </AppText>
      </PressableCard>

      <Spacer size="xxxl" />
    </Screen>
  );
}

const styles = StyleSheet.create({
  categoryRow: {
    flexDirection: 'row',
    gap: spacing.small,
    paddingRight: spacing.large,
  },
  imagePlaceholder: {
    alignItems: 'center',
    aspectRatio: 16 / 9,
    justifyContent: 'center',
  },
  multilineInput: {
    minHeight: spacing.colossal,
    textAlignVertical: 'top',
  },
  submitButton: {
    alignItems: 'center',
    backgroundColor: colors.primary,
    paddingVertical: spacing.medium,
  },
});
