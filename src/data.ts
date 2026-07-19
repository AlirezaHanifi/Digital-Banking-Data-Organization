/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import roadmapData from './content/roadmap.json';

export interface RoadmapItem {
  title: string;
  theme?: string;
  capabilities: string[];
  outcome: string;
}

export interface RoadmapPhase {
  id: 'now' | 'next' | 'later';
  title: string;
  subtitle: string;
  period: string;
  teams: {
    platform: RoadmapItem;
    analytics: RoadmapItem;
    ml: RoadmapItem;
  };
}

export const CONTENT = roadmapData;
export const ROADMAP_DATA = roadmapData.roadmap.phases as RoadmapPhase[];
export const DEPENDENCIES = roadmapData.roadmap.dependencies;
export const KEY_OUTCOMES = roadmapData.roadmap.keyOutcomes;
export const PRIORITIES = roadmapData.roadmap.priorities;
export const STRATEGIC_OUTCOMES = roadmapData.roadmap.strategicOutcomes;
export const ORGANIZATION = roadmapData.organization;
export const UI_TEXT = roadmapData.ui;
