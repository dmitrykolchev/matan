import { html } from 'lit';
import './viewer-ai-domain-profiles';

export default {
  title: 'Viewer/AiDomainProfiles',
  component: 'viewer-ai-domain-profiles',
};

export const MathPreset = () => html`
  <viewer-ai-domain-profiles
    lang="ru"
    initialSelectedId="math"
    initialTab="system"
  ></viewer-ai-domain-profiles>
`;

export const ChemistryPreset = () => html`
  <viewer-ai-domain-profiles
    lang="ru"
    initialSelectedId="chemistry"
    initialTab="actions"
  ></viewer-ai-domain-profiles>
`;

export const ItPreset = () => html`
  <viewer-ai-domain-profiles
    lang="ru"
    initialSelectedId="it"
    initialTab="rewrite"
  ></viewer-ai-domain-profiles>
`;

export const PhysicsWritingTab = () => html`
  <viewer-ai-domain-profiles
    lang="ru"
    initialSelectedId="physics"
    initialTab="writing"
  ></viewer-ai-domain-profiles>
`;
