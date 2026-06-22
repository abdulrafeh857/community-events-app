import type { ReactElement, ReactNode } from 'react';
import { act, render, type RenderOptions } from '@testing-library/react-native';

import type { EventService } from '@/services/contracts/event-service';
import { AppProvider } from '@/state/context/AppProvider';
import { EventProvider } from '@/state/context/EventProvider';
import { RSVPProvider } from '@/state/context/RSVPProvider';
import { createMockEventService } from '@/test/mock-services';

type ProviderOptions = {
  eventService?: EventService;
};

type RenderWithProvidersOptions = RenderOptions & ProviderOptions;

function TestProviders({
  children,
  eventService = createMockEventService(),
}: {
  children: ReactNode;
  eventService?: EventService;
}) {
  return (
    <AppProvider>
      <EventProvider eventService={eventService}>
        <RSVPProvider eventService={eventService}>{children}</RSVPProvider>
      </EventProvider>
    </AppProvider>
  );
}

/** Renders UI wrapped in application state providers for integration-style tests. */
export function renderWithProviders(ui: ReactElement, options: RenderWithProvidersOptions = {}) {
  const { eventService, ...renderOptions } = options;

  return render(<TestProviders eventService={eventService}>{ui}</TestProviders>, renderOptions);
}

/** Flushes async provider hydration effects in tests. */
export async function flushProviderEffects(): Promise<void> {
  await act(async () => {
    await Promise.resolve();
  });
}
