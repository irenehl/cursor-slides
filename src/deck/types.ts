import type { ComponentType } from "react";

/**
 * A slide is a fully self-contained React component authored against the fixed
 * {@link SLIDE_WIDTH} x {@link SLIDE_HEIGHT} canvas. There is no slide engine:
 * the deck only renders these components in order.
 */
export interface SlideDefinition {
  id: string;
  /** Short label shown in the deck chrome / progress. */
  title: string;
  Component: ComponentType;
}

/** Fixed 16:9 authoring canvas. Every slide is designed to these dimensions. */
export const SLIDE_WIDTH = 1600;
export const SLIDE_HEIGHT = 900;
