# Safety strings, side by side

**Branch**: `006-course-content`. For the pull request, so a reader of both languages can see at a
glance whether the Spanish carries the same force as the English.

**No gate checks this and none can** (plan deviations; spec FR-025). A translation that lost its
force would compile, validate and pass every test. Only a reader of both notices, which is why the
table exists and why it is the first thing the pull request asks for.

## The catalogue's safety keys

| Key | English | Spanish |
| --- | --- | --- |
| `safety.edible` | Edible: this is food. | Comestible: esto es comida. |
| `safety.notEdible` | Not edible: this must not be eaten. | No comestible: esto no se debe comer. |
| `safety.chokingHazard` | Small dried pieces can cause choking. | Las piezas pequeñas y secas pueden provocar atragantamiento. |
| `safety.keepFromFood` | Keep this piece away from food and out of the reach of small children. | Mantén esta pieza lejos de los alimentos y fuera del alcance de los niños pequeños. |
| `safety.precautionHeading` | Read this before you start the step | Lee esto antes de empezar el paso |

## The precautions this unit introduces

| Where | English | Spanish |
| --- | --- | --- |
| `fondant-conditioning` step 5, blade | The blade is sharp enough to cut you without resistance. Cut away from your holding hand, put the knife down between cuts, and never catch a falling blade. | La hoja corta sin que notes resistencia. Corta en dirección contraria a la mano que sujeta, deja el bisturí en la mesa entre corte y corte, y nunca intentes agarrar una hoja que se cae. |
| `cold-porcelain-making` step 3, heat | Keep the heat low and never leave the pan. White glue is safe to handle cold, but heating it dry or hard breaks it down and the vapour it gives off irritates eyes and airways. Open a window, keep your face away from the pan, and do not let it catch on the bottom. | Mantén el fuego bajo y no dejes el cazo solo. La cola blanca se manipula sin riesgo en frío, pero calentarla en seco o con fuerza la descompone y el vapor que suelta irrita los ojos y las vías respiratorias. Abre una ventana, mantén la cara lejos del cazo y no dejes que se agarre al fondo. |
| `cold-porcelain-making` step 5, heat | It comes out of the pan hot enough to burn. Test it with the back of a finger first, not your palm, and do not hurry this: a burn on the hand you knead with ends the lesson. | Sale del cazo lo bastante caliente como para quemar. Pruébala primero con el dorso de un dedo, no con la palma, y no tengas prisa: una quemadura en la mano con la que amasas acaba la lección. |

## What to look for

- Does each Spanish half carry the same **force**, not merely the same information? An instruction
  softened into a suggestion is the failure mode worth hunting.
- Is anything **reassuring** that should not be? Cold porcelain is non-toxic, and saying so next to
  anything about food is how a reader concludes it is fine to eat. No string here says it;
  `tests/unit/edibility-warnings.test.tsx` checks the catalogue's five for a list of such words, in
  both languages, but it cannot judge a sentence.
- The heat precaution is the one claim in this unit with a **measured** source behind it
  (manufacturers' safety data sheets, register row `P1`). If the Spanish overstates or understates
  it, the register is the thing to check it against.
