import styled from 'styled-components';

import { createTheme } from '@bindercraft/ui';

const theme = createTheme('light');

export const Workspace = styled.section`
  display: grid;
  gap: ${theme.spacing.lg};
  margin-top: ${theme.spacing.xl};
`;

export const WorkspaceHeading = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: ${theme.spacing.md};
  font-family: Arial, sans-serif;
`;

export const SelectedCard = styled.p`
  margin: 0;
  color: ${theme.colors.textSecondary};
  font-size: 0.875rem;
`;

export const SaveStatus = styled.span`
  color: ${theme.colors.textSecondary};
  font-family: Arial, sans-serif;
  font-size: 0.75rem;
`;

export const FaceSwitcher = styled.div`
  display: flex;
  gap: ${theme.spacing.sm};
`;

export const FaceButton = styled.button<{ $active: boolean }>`
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radius.sm};
  background: ${({ $active }) => ($active ? theme.colors.accent : theme.colors.surface)};
  color: ${({ $active }) => ($active ? theme.colors.accentContrast : theme.colors.textPrimary)};
  cursor: pointer;
  font-family: Arial, sans-serif;
`;

export const HistoryControls = styled.div`
  display: flex;
  gap: ${theme.spacing.sm};
`;

export const HistoryButton = styled.button`
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radius.sm};
  background: ${theme.colors.surface};
  color: ${theme.colors.textPrimary};
  cursor: pointer;
  font-family: Arial, sans-serif;

  &:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }
`;

export const PocketGrid = styled.div<{ $columns: number }>`
  display: grid;
  grid-template-columns: repeat(${({ $columns }) => $columns}, 1fr);
  gap: ${theme.spacing.sm};
  max-width: ${theme.layout.previewMaxWidth};
  padding: ${theme.spacing.md};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radius.lg};
  background: ${theme.colors.surface};
`;

export const PocketButton = styled.button<{ $occupied: boolean; $selected: boolean }>`
  display: grid;
  aspect-ratio: 2.5 / 3.5;
  place-items: center;
  overflow: hidden;
  padding: 0;
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radius.sm};
  background: ${({ $occupied, $selected }) => ($selected ? theme.colors.textPrimary : $occupied ? theme.colors.accent : theme.colors.background)};
  color: ${({ $occupied, $selected }) => ($occupied || $selected ? theme.colors.accentContrast : theme.colors.textSecondary)};
  cursor: pointer;
  font-family: Arial, sans-serif;
`;

export const RemoveButton = styled.button`
  justify-self: start;
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radius.sm};
  background: ${theme.colors.surface};
  color: ${theme.colors.textPrimary};
  cursor: pointer;
  font-family: Arial, sans-serif;
`;

export const PocketImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;
