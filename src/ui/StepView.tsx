import type { ReactElement } from 'react';
import type { AssetEntry, LocaleCode, Messages } from '../core/index';
import { hazardKey, localise } from '../core/index';
import type { StepBlock } from '../engine/index';
import styles from './player.module.css';
import { TemplateSheet, type TemplateSheetProps } from './TemplateSheet';

/**
 * One step, as a learner reads it.
 *
 * It is handed an **ordered list of blocks** and loops over them. It is never handed a step, so it
 * has no `precaution` and `instruction` to arrange, and this module exports no component that
 * renders an instruction on its own. The order comes from `stepBlocks` in the engine; all this has
 * to do is not undo it (research D2, contract C2).
 *
 * That is the whole of constitution principle VI's placement obligation. A warning shown after the
 * instruction is a warning the learner meets after the cut, and the arrangement decision has been
 * taken out of the place where it would be made.
 */
/** A new block kind must be rendered here, and this is where the compiler says so. */
function assertNever(block: never): never {
  throw new Error(`unreachable: unrendered step block ${JSON.stringify(block)}`);
}

export interface StepViewProps {
  readonly blocks: readonly StepBlock[];
  readonly locale: LocaleCode;
  readonly messages: Messages;
  /**
   * The asset this step's image names, already resolved, and where it is served from.
   *
   * Resolved by src/app because only that layer may see the manifest. The view receives the whole
   * entry so it cannot have the path without the dimensions: a step image of unknown height moves
   * the instruction down the page while a learner reads it with their hands full.
   */
  readonly resolveImage: (asset: string) => {
    readonly entry: AssetEntry;
    readonly href: string;
  };
  /**
   * The printable sheet this step offers, already resolved.
   *
   * Resolved by src/app for the same reason as the image, and by the same function the materials
   * page uses, so a learner meets one description of one sheet in both places. The sentence saying
   * what to do with it is chosen there from the template's kind — there is no field here or in the
   * content where an author could write *cut around this* on a size guide.
   */
  readonly resolveSheet: (template: string) => TemplateSheetProps;
}

export function StepView({
  blocks,
  locale,
  messages,
  resolveImage,
  resolveSheet,
}: StepViewProps): ReactElement {
  return (
    <div>
      {blocks.map((block, index) => {
        // The index is part of the key because a step may carry two blocks of one kind in future;
        // the order of the array is the contract and is never sorted here.
        const key = `${block.kind}-${index}`;

        switch (block.kind) {
          case 'hazards':
            return (
              // Words, not only an icon or a colour (FR-008). A learner who cannot see a red
              // triangle must still be told what the step involves.
              <p className={styles.hazards} key={key}>
                {block.hazards.map((hazard) => messages.t(hazardKey(hazard))).join(' ')}
              </p>
            );
          case 'precaution':
            return (
              // Not a details element, not collapsed, not behind a control, and above the
              // instruction because the engine put it there.
              <p className={styles.precaution} key={key}>
                {localise(block.text, locale)}
              </p>
            );
          case 'image': {
            const { entry, href } = resolveImage(block.image.asset);
            return (
              /*
                next/image is the wrong trade here. The site is fully pre-rendered with
                output: 'export', so Next's optimiser never runs and the component would need
                `unoptimized` anyway; and importing from next into src/ui would tie this layer to
                the framework, which is what the layer rules exist to prevent. A plain element with
                required alternative text is what this needs.
              */
              // biome-ignore lint/performance/noImgElement: pre-rendered export; see above
              <img
                alt={localise(block.image.alt, locale)}
                height={entry.height}
                key={key}
                src={href}
                width={entry.width}
              />
            );
          }
          case 'template':
            // Between the image and the instruction, because that is where the engine put it. This
            // view never reorders: the array it receives is the contract.
            return <TemplateSheet key={key} {...resolveSheet(block.template)} />;
          case 'instruction':
            return (
              <p className={styles.instruction} key={key}>
                {localise(block.text, locale)}
              </p>
            );
          case 'tip':
            return (
              // A different element, a different class and a different place, so a tip cannot be
              // mistaken for a precaution without reading it (FR-007).
              <aside className={styles.tip} key={key}>
                {localise(block.text, locale)}
              </aside>
            );
          default:
            // Unreachable, and typed so. TypeScript knows the switch above is exhaustive; the lint
            // rule that every map callback returns a value does not, so the guard satisfies the
            // rule while keeping the compile error a new block kind would otherwise cause here.
            return assertNever(block);
        }
      })}
    </div>
  );
}
