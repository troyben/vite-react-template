import type { ProductData } from '@/components/product-editor/types';
import type { ShapeCanvasProps } from '@/components/product-editor/canvas/ShapeCanvas';
import { normalizeToChain } from '@/components/product-editor/canvas/utils/chain-model';
import { normalizePanelDivisions } from '@/components/product-editor/canvas/utils/pane-fractions';

/**
 * Maps a ProductData object (from a SketchTemplate's sketchData) to the props
 * required by ShapeCanvas. Used on the Templates listing page and in
 * TemplateDetailModal to keep both renders consistent.
 */
export function extractShapeCanvasProps(
  sketchData: ProductData,
  opts: { printMode?: boolean } = {},
): Omit<ShapeCanvasProps, 'svgStyle'> {
  return {
    shape: sketchData.shape || { type: 'rectangle' as const },
    width: sketchData.width,
    height: sketchData.shape?.type === 'circle' ? sketchData.width : sketchData.height,
    unit: sketchData.unit || 'mm',
    panels: sketchData.panels || 1,
    panelWidths: sketchData.panelWidths || [sketchData.width],
    frameColor: sketchData.frameColor || '#C0C0C0',
    glassType: sketchData.glassType || 'clear',
    customGlassTint: sketchData.customGlassTint,
    openingPanels: sketchData.openingPanels || [],
    openingDirections: sketchData.openingDirections || {},
    isSliding:
      (sketchData.type === 'door' && sketchData.doorType === 'sliding') ||
      (sketchData.type === 'window' && sketchData.windowType === 'sliding') ||
      false,
    doorOperation: sketchData.type === 'door' ? sketchData.doorType : undefined,
    panelDivisions: normalizePanelDivisions(
      sketchData.panelDivisions,
      sketchData.panelDivisionHeights,
      sketchData.panelDivisionWidths,
    ),
    panelDivisionHeights: sketchData.panelDivisionHeights || [],
    panelDivisionWidths: sketchData.panelDivisionWidths || [],
    openingPanes: sketchData.openingPanes || [],
    removedSections: sketchData.removedSections,
    render3D: sketchData.render3D,
    printMode: opts.printMode,
    chain: normalizeToChain(sketchData),
  };
}

/**
 * Formats an ISO date string for display in template cards and modals.
 */
export function formatTemplateDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}
