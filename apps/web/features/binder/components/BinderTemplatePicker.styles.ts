import styled from 'styled-components';

import { createTheme } from '@bindercraft/ui';

const theme = createTheme('light');

export const PickerSection = styled.section`
  display: grid;
  gap: ${theme.spacing.sm};
  margin-top: ${theme.spacing.lg};
`;

export const PickerForm = styled.form`
  display: flex;
  flex-wrap: wrap;
  align-items: end;
  gap: ${theme.spacing.sm};
  font-family: Arial, sans-serif;
`;

export const PickerField = styled.div`
  display: grid;
  gap: ${theme.spacing.xs};
`;

export const PickerLabel = styled.label`
  color: ${theme.colors.textSecondary};
  font-size: 0.875rem;
`;

export const PickerSelect = styled.select`
  min-width: 12rem;
  padding: ${theme.spacing.sm};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radius.sm};
  background: ${theme.colors.surface};
  color: ${theme.colors.textPrimary};
`;

export const PickerInput = styled.input`
  width: 5rem;
  padding: ${theme.spacing.sm};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radius.sm};
  background: ${theme.colors.surface};
  color: ${theme.colors.textPrimary};
`;

export const PickerButton = styled.button`
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  border: 0;
  border-radius: ${theme.radius.sm};
  background: ${theme.colors.accent};
  color: ${theme.colors.accentContrast};
  cursor: pointer;
  font-family: Arial, sans-serif;
`;
