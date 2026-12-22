'use client';

import React, { FormEvent, useState } from 'react';

import { binderTemplates } from '@bindercraft/domain';

import { PickerButton, PickerField, PickerForm, PickerInput, PickerLabel, PickerSelect, PickerSection } from './BinderTemplatePicker.styles';

interface BinderTemplatePickerProps {
  leafCount: number;
  templateKey: string;
  onCreate: (templateKey: string, leafCount: number) => void;
}

export function BinderTemplatePicker({ leafCount, onCreate, templateKey }: BinderTemplatePickerProps) {
  const [selectedTemplate, setSelectedTemplate] = useState(templateKey);
  const [selectedLeafCount, setSelectedLeafCount] = useState(leafCount);
  const template = binderTemplates.find((candidate) => candidate.key === selectedTemplate) ?? binderTemplates[0]!;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onCreate(selectedTemplate, Math.min(selectedLeafCount, template.maxLeafCount));
  };

  return (
    <PickerSection aria-labelledby="template-picker-title">
      <h3 id="template-picker-title">Configurar binder</h3>
      <PickerForm onSubmit={handleSubmit}>
        <PickerField>
          <PickerLabel htmlFor="binder-template">Template</PickerLabel>
          <PickerSelect id="binder-template" onChange={(event) => setSelectedTemplate(event.target.value)} value={selectedTemplate}>
            {binderTemplates.map((candidate) => <option key={candidate.key} value={candidate.key}>{candidate.name}</option>)}
          </PickerSelect>
        </PickerField>
        <PickerField>
          <PickerLabel htmlFor="binder-leaves">Hojas</PickerLabel>
          <PickerInput id="binder-leaves" max={template.maxLeafCount} min={1} onChange={(event) => setSelectedLeafCount(Number(event.target.value))} type="number" value={selectedLeafCount} />
        </PickerField>
        <PickerButton type="submit">Crear binder</PickerButton>
      </PickerForm>
    </PickerSection>
  );
}
