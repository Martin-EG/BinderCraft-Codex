import styled from 'styled-components';

import { createTheme } from '@bindercraft/ui';

const theme = createTheme('light');

export const UploadLabel = styled.label`
  display: block;
  margin-top: ${theme.spacing.sm};
  color: ${theme.colors.accent};
  cursor: pointer;
  font-family: Arial, sans-serif;
  font-size: 0.875rem;
`;

export const UploadInput = styled.input`
  display: block;
  margin-top: ${theme.spacing.xs};
  font-family: Arial, sans-serif;
`;

export const UploadStatus = styled.p`
  margin: ${theme.spacing.xs} 0 0;
  color: ${theme.colors.textSecondary};
  font-family: Arial, sans-serif;
  font-size: 0.75rem;
`;
