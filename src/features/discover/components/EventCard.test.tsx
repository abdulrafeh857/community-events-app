import { fireEvent, waitFor } from '@testing-library/react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { EventCard } from '@/features/discover/components/EventCard';
import type { EventService } from '@/services/contracts/event-service';
import { eventService } from '@/services/instances';
import { createMockEvent, createMockRSVP, flushProviderEffects, renderWithProviders } from '@/test';

describe('EventCard', () => {
  const mockedEventService = eventService as jest.Mocked<EventService>;

  beforeEach(async () => {
    jest.clearAllMocks();
    await AsyncStorage.clear();
    mockedEventService.toggleRSVP.mockResolvedValue(createMockRSVP('evt-1'));
  });

  it('renders event metadata', async () => {
    const event = createMockEvent();
    const { getByText, getByTestId } = renderWithProviders(<EventCard event={event} />, {
      eventService: mockedEventService,
    });

    await flushProviderEffects();

    expect(getByText('Tech Meetup')).toBeTruthy();
    expect(getByText('Dubai Internet City')).toBeTruthy();
    expect(getByTestId('event-card-evt-1')).toBeTruthy();
  });

  it('shows RSVP action label before attending', async () => {
    const event = createMockEvent();
    const { getByLabelText } = renderWithProviders(<EventCard event={event} />, {
      eventService: mockedEventService,
    });

    await flushProviderEffects();

    expect(getByLabelText('RSVP to event')).toBeTruthy();
  });

  it('toggles RSVP through the mocked service layer', async () => {
    const event = createMockEvent();
    const { getByTestId } = renderWithProviders(<EventCard event={event} />, {
      eventService: mockedEventService,
    });

    await flushProviderEffects();

    fireEvent.press(getByTestId('event-card-rsvp-evt-1'));

    await waitFor(() => {
      expect(mockedEventService.toggleRSVP).toHaveBeenCalledWith('evt-1');
    });
  });

  it('updates attendee count and RSVP icon after toggle', async () => {
    const event = createMockEvent({ id: 'evt-rsvp-count', attendeeCount: 10 });
    mockedEventService.toggleRSVP.mockResolvedValue(createMockRSVP('evt-rsvp-count'));

    const { getByLabelText, getByTestId, getByText } = renderWithProviders(
      <EventCard event={event} />,
      {
        eventService: mockedEventService,
      },
    );

    await flushProviderEffects();

    expect(getByText('10 attending')).toBeTruthy();
    expect(getByLabelText('RSVP to event')).toBeTruthy();

    fireEvent.press(getByTestId('event-card-rsvp-evt-rsvp-count'));

    await waitFor(() => {
      expect(getByLabelText('Cancel RSVP')).toBeTruthy();
      expect(getByText('11 attending')).toBeTruthy();
    });
  });
});
