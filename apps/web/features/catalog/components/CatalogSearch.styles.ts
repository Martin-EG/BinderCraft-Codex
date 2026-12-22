import styled from 'styled-components';

import { createTheme } from '@bindercraft/ui';

const theme = createTheme('light');

export const SearchSection = styled.section`
  max-width: ${theme.layout.previewMaxWidth};
  margin-top: ${theme.spacing.xl};
`;

export const SearchForm = styled.form`
  display: flex;
  gap: ${theme.spacing.sm};
`;

export const SearchInput = styled.input`
  min-width: 0;
  flex: 1;
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radius.sm};
  background: ${theme.colors.surface};
  color: ${theme.colors.textPrimary};
  font: inherit;
`;

export const SearchButton = styled.button`
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  border: 0;
  border-radius: ${theme.radius.sm};
  background: ${theme.colors.accent};
  color: ${theme.colors.accentContrast};
  cursor: pointer;
  font-family: Arial, sans-serif;
`;

export const StatusMessage = styled.p`
  color: ${theme.colors.textSecondary};
  font-family: Arial, sans-serif;
`;

export const Results = styled.ul`
  display: grid;
  gap: ${theme.spacing.sm};
  padding: 0;
  list-style: none;
`;

export const ResultCard = styled.li`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.md};
  padding: ${theme.spacing.sm};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radius.sm};
  background: ${theme.colors.surface};
  font-family: Arial, sans-serif;
`;

export const SelectCardButton = styled.button`
  display: grid;
  flex: 1;
  gap: ${theme.spacing.xs};
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  cursor: pointer;
  text-align: left;
`;

export const CardImage = styled.img`
  width: 3.5rem;
  aspect-ratio: 2.5 / 3.5;
  object-fit: cover;
  border-radius: ${theme.radius.sm};
  background: ${theme.colors.background};
`;

export const CardPlaceholder = styled.span`
  display: grid;
  width: 3.5rem;
  aspect-ratio: 2.5 / 3.5;
  place-items: center;
  border: 1px dashed ${theme.colors.border};
  border-radius: ${theme.radius.sm};
  background: ${theme.colors.background};
  color: ${theme.colors.textSecondary};
  font-size: 0.625rem;
  text-align: center;
`;

export const CardDetails = styled.span`
  display: grid;
  gap: ${theme.spacing.xs};
`;

export const CardName = styled.strong`
  color: ${theme.colors.textPrimary};
`;

export const CardMeta = styled.span`
  color: ${theme.colors.textSecondary};
  font-size: 0.875rem;
`;
