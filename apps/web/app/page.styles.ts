import Link from 'next/link';
import styled from 'styled-components';

import { createTheme } from '@bindercraft/ui';

const theme = createTheme('light');

export const Shell = styled.main`
  max-width: ${theme.layout.contentMaxWidth};
  margin: 0 auto;
  padding: ${theme.layout.heroPadding};
`;

export const Eyebrow = styled.p`
  color: ${theme.colors.accent};
  font-family: Arial, sans-serif;
  font-size: 0.8rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
`;

export const Title = styled.h1`
  max-width: ${theme.layout.introMaxWidth};
  margin: 1rem 0;
  font-size: clamp(3rem, 8vw, 6rem);
  line-height: 0.95;
`;

export const Intro = styled.p`
  max-width: ${theme.layout.introMaxWidth};
  color: ${theme.colors.textSecondary};
  font-family: Arial, sans-serif;
  font-size: 1.1rem;
  line-height: 1.6;
`;

export const BinderPreview = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.75rem;
  max-width: ${theme.layout.previewMaxWidth};
  margin-top: 3rem;
  padding: 1rem;
  border: 1px solid ${theme.colors.border};
  border-radius: 1.25rem;
  background: ${theme.colors.surface};
`;

export const Pocket = styled.div`
  display: grid;
  aspect-ratio: 2.5 / 3.5;
  place-items: center;
  border: 1px solid ${theme.colors.border};
  border-radius: 0.5rem;
  color: ${theme.colors.textSecondary};
  font-family: Arial, sans-serif;
`;

export const WorkspaceLink = styled(Link)`
  display: inline-block;
  margin-top: ${theme.spacing.lg};
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  border-radius: ${theme.radius.sm};
  background: ${theme.colors.accent};
  color: ${theme.colors.accentContrast};
  font-family: Arial, sans-serif;
  text-decoration: none;
`;
