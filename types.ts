import React from 'react';

export interface OptionItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  description?: string;
}

export interface GenerationRequest {
  content: string;
  scenario: string;
  style: string;
}

export interface GenerationResponse {
  text: string;
  error?: string;
}