import React from 'react';
import { pocketCount } from '@bindercraft/geometry';

import { BinderPreview, Eyebrow, Intro, Pocket, Shell, Title, WorkspaceLink } from './page.styles';

export default function HomePage() {
  const standardPocketCount = pocketCount({ columns: 3, rows: 3 });

  return (
    <Shell>
      <Eyebrow>BinderCraft</Eyebrow>
      <Title>Collect. Arrange. Create.</Title>
      <Intro>
        Your digital binder workspace is taking shape. The first supported template has {standardPocketCount} pockets per face.
      </Intro>
      <BinderPreview aria-label="Binder preview">
        {Array.from({ length: standardPocketCount }, (_, index) => (
          <Pocket key={index}>{index + 1}</Pocket>
        ))}
      </BinderPreview>
      <WorkspaceLink href="/workspace">Abrir workspace</WorkspaceLink>
    </Shell>
  );
}
