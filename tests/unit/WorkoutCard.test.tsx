import React from 'react';
import { render } from '@testing-library/react-native';
import WorkoutCard, { WorkoutCardProps } from '../../src/components/workout/WorkoutCard';

describe('WorkoutCard', () => {
  const baseProps: WorkoutCardProps = {
    type: 'strength',
    date: '2025-11-04T10:00:00Z',
    durationMinutes: 45,
    notes: 'Felt strong today!',
  };

  it('renders workout type, date, and duration', () => {
    const { getByText } = render(<WorkoutCard {...baseProps} />);
    expect(getByText('STRENGTH')).toBeTruthy();
    expect(getByText('45 min')).toBeTruthy();
    expect(getByText('Felt strong today!')).toBeTruthy();
  });

  it('renders without notes', () => {
    const { queryByText } = render(<WorkoutCard {...baseProps} notes={undefined} />);
    expect(queryByText('Felt strong today!')).toBeNull();
  });
});
