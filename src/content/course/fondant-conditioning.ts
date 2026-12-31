import type { AuthoredLesson } from '../authoring';

/**
 * Lesson 1. Fondant: conditioning it, and keeping it.
 *
 * The file name is the lesson identifier and `scripts/check-claims.mjs` enforces that, because a
 * location in the claims register must resolve to one lesson and never to another.
 *
 * Written in Spanish first and in English as its own text, not word for word (research D7). Every
 * number a learner meets here has a row in the register pointing at it; where no reliable source
 * existed the number was dropped rather than dressed up, which is why the storage step gives no
 * temperature and no shelf life.
 */
export const fondantConditioning: AuthoredLesson = {
  id: 'fondant-conditioning',
  title: {
    en: 'Fondant: getting it ready, and keeping it',
    es: 'El fondant: ponerlo a punto y conservarlo',
  },
  objective: {
    en: 'Paste that bends without cracking, rolled evenly, and put away so it is still usable next week.',
    es: 'Una pasta que se dobla sin agrietarse, estirada a un grosor parejo, y guardada de modo que la semana que viene siga sirviendo.',
  },
  craft: 'fondant',
  difficulty: 'beginner',
  estimatedMinutes: 35,
  cover: {
    asset: 'fondant-conditioning-cover',
    alt: {
      en: 'A finished white fondant disc on a board beside a rolling pin and a light dusting of cornstarch.',
      es: 'Un disco de fondant blanco terminado sobre una tabla, junto a un rodillo y un poco de maicena espolvoreada.',
    },
  },
  materials: [
    { material: 'fondant-paste', quantity: { amount: 200, unit: 'g' }, substitutes: [] },
    { material: 'cornstarch', quantity: { amount: 15, unit: 'g' }, substitutes: [] },
  ],
  tools: ['rolling-pin', 'craft-knife', 'smoother'],
  templates: ['fondant-disc-template'],
  steps: [
    {
      position: 1,
      instruction: {
        en: 'Dust the work surface with a little cornstarch and rub some between your palms. Enough to stop the paste sticking, not enough to see a white layer.',
        es: 'Espolvorea la mesa con un poco de maicena y frótate otro poco entre las palmas. El justo para que la pasta no se pegue, no tanto como para ver una capa blanca.',
      },
      hazards: [],
      image: {
        asset: 'fondant-conditioning-1',
        alt: {
          en: 'A pale work surface lightly dusted with cornstarch, with two hands rubbing powder between the palms.',
          es: 'Una mesa clara espolvoreada ligeramente con maicena, con dos manos frotando el polvo entre las palmas.',
        },
      },
      tip: {
        en: 'Too much cornstarch dries the paste and makes it crack later. You can always add more.',
        es: 'Pasarse de maicena reseca la pasta y hace que se agriete más tarde. Añadir más siempre se puede.',
      },
    },
    {
      position: 2,
      instruction: {
        en: 'Knead the paste, folding it over itself and pressing down with the heel of your hand. Keep going while the edges still crack when you fold it.',
        es: 'Amasa la pasta: dóblala sobre sí misma y aplasta con el talón de la mano. Sigue mientras los bordes todavía se agrieten al doblarla.',
      },
      hazards: [],
      image: {
        asset: 'fondant-conditioning-2',
        alt: {
          en: 'Hands folding a ball of white fondant over itself and pressing it down with the heel of one hand.',
          es: 'Unas manos doblando una bola de fondant blanco sobre sí misma y aplastándola con el talón de una mano.',
        },
      },
    },
    {
      position: 3,
      instruction: {
        en: 'Test it: press a thumb into the paste. It is ready when the dent stays put and its edges do not tear.',
        es: 'Compruébalo: hunde el pulgar en la pasta. Está lista cuando la huella se queda marcada y sus bordes no se desgarran.',
      },
      hazards: [],
      image: {
        asset: 'fondant-conditioning-3',
        alt: {
          en: 'A thumb pressed into a smooth round of fondant, leaving a clean dent with unbroken edges.',
          es: 'Un pulgar hundido en una masa lisa de fondant, dejando una huella limpia con los bordes enteros.',
        },
      },
      tip: {
        en: 'If it tears, it needs more kneading. If it feels wet and clings to you, let it sit uncovered for a few minutes before carrying on.',
        es: 'Si se desgarra, le falta amasado. Si la notas húmeda y se te pega, déjala destapada unos minutos antes de seguir.',
      },
    },
    {
      position: 4,
      instruction: {
        en: 'Roll it out from the middle outwards, turning it a quarter turn between passes, to about 3 mm thick.',
        es: 'Estírala desde el centro hacia fuera, girándola un cuarto de vuelta entre pasada y pasada, hasta unos 3 mm de grosor.',
      },
      hazards: [],
      image: {
        asset: 'fondant-conditioning-4',
        alt: {
          en: 'A rolling pin flattening a sheet of fondant on a dusted surface, the sheet turned at an angle to the pin.',
          es: 'Un rodillo aplanando una lámina de fondant sobre una superficie espolvoreada, con la lámina girada respecto al rodillo.',
        },
      },
      tip: {
        en: 'Turning it stops it sticking and keeps the thickness even. If you can see the surface faintly through the sheet, you are close.',
        es: 'Girarla evita que se pegue y mantiene el grosor parejo. Si se intuye la superficie a través de la lámina, vas bien.',
      },
    },
    {
      position: 5,
      template: 'fondant-disc-template',
      instruction: {
        en: 'Cut a disc with the craft knife, drawing the blade towards you in one pass rather than sawing at it.',
        es: 'Recorta un disco con el bisturí, tirando de la hoja hacia ti de una sola pasada en lugar de serrar.',
      },
      hazards: ['blade'],
      precaution: {
        en: 'The blade is sharp enough to cut you without resistance. Cut away from your holding hand, put the knife down between cuts, and never catch a falling blade.',
        es: 'La hoja corta sin que notes resistencia. Corta en dirección contraria a la mano que sujeta, deja el bisturí en la mesa entre corte y corte, y nunca intentes agarrar una hoja que se cae.',
      },
      image: {
        asset: 'fondant-conditioning-5',
        alt: {
          en: 'A craft knife drawn through a sheet of fondant in a single clean pass, the other hand flat and well clear of the blade.',
          es: 'Un bisturí atravesando una lámina de fondant en una pasada limpia, con la otra mano plana y bien lejos de la hoja.',
        },
      },
    },
    {
      position: 6,
      instruction: {
        en: 'Run the smoother over the disc in small circles, pressing lightly, until the surface stops showing the marks of your fingers.',
        es: 'Pasa el alisador por el disco en círculos pequeños, apretando poco, hasta que la superficie deje de mostrar las marcas de los dedos.',
      },
      hazards: [],
      image: {
        asset: 'fondant-conditioning-6',
        alt: {
          en: 'A flat plastic smoother moving in a circle over a disc of fondant, the surface behind it noticeably glossier.',
          es: 'Un alisador plano de plástico moviéndose en círculo sobre un disco de fondant, con la superficie tras él visiblemente más brillante.',
        },
      },
    },
    {
      position: 7,
      instruction: {
        en: 'Leave the disc uncovered until the surface no longer feels tacky when you touch it with a knuckle.',
        es: 'Deja el disco destapado hasta que la superficie ya no se note pegajosa al tocarla con un nudillo.',
      },
      hazards: [],
      image: {
        asset: 'fondant-conditioning-7',
        alt: {
          en: 'A finished fondant disc resting on a board, a knuckle touching its surface to test it.',
          es: 'Un disco de fondant terminado reposando sobre una tabla, con un nudillo tocando su superficie para probarla.',
        },
      },
      tip: {
        en: 'A knuckle, not a fingertip: fingertips leave prints on a surface you have just spent a step smoothing.',
        es: 'Un nudillo, no la yema: las yemas dejan huella en una superficie que acabas de alisar durante todo un paso.',
      },
    },
    {
      position: 8,
      instruction: {
        en: 'Wrap what is left tightly in film, press the air out, and put it in a sealed container in a cool, dark cupboard. Not the fridge.',
        es: 'Envuelve bien lo que sobre en film, saca el aire apretando, y guárdalo en un recipiente hermético en un armario fresco y oscuro. En la nevera no.',
      },
      hazards: [],
      image: {
        asset: 'fondant-conditioning-8',
        alt: {
          en: 'A block of fondant wrapped tightly in film and placed inside a sealed box, with a refrigerator shut in the background.',
          es: 'Un bloque de fondant bien envuelto en film y metido en una caja hermética, con un frigorífico cerrado al fondo.',
        },
      },
      tip: {
        en: 'Fondant keeps because there is too little free water in it for anything to grow, not because of preservatives: below a water activity of 0.6 no microorganism grows at all. The fridge works against that — the paste comes out colder than the room, water condenses on it, and the surface turns sticky.',
        es: 'El fondant se conserva porque tiene muy poca agua libre para que algo crezca, no por conservantes: por debajo de una actividad de agua de 0,6 no crece ningún microorganismo. La nevera juega en contra: la pasta sale más fría que la habitación, el agua se condensa encima y la superficie se vuelve pegajosa.',
      },
    },
  ],
  produces: ['fondant-disc'],
  /**
   * The short check for this lesson.
   *
   * Two text questions and one comparison, each naming the step it checks, each option carrying
   * its own reason in both languages. The comparison came two phases later, with its two
   * photographs and with `R-CHECKPOINT-NO-COMPARISON`: until a comparison existed that rule would
   * have failed every build. Which fault it shows was settled by the maintainer before any prompt
   * was written, and is recorded in specs/010-practice-checkpoints/faults.md.
   */
  checkpoint: {
    questions: [
      {
        kind: 'text',
        id: 'ready-to-roll',
        step: 3,
        prompt: {
          en: 'How do you know the paste is ready to roll out?',
          es: '¿Cómo sabes que la pasta está lista para estirar?',
        },
        answer: 'dent-stays',
        options: [
          {
            id: 'dent-stays',
            label: {
              en: 'Press a thumb in: the dent stays put and its edges do not tear.',
              es: 'Hundes el pulgar: la marca se queda y los bordes no se rompen.',
            },
            reason: {
              en: 'It is a test you can feel, and it answers both questions at once — paste that tears needs more kneading, paste that clings needs a few minutes uncovered.',
              es: 'Es una prueba que se nota con la mano, y responde a las dos cosas a la vez: si se rompe, le falta amasado; si se pega, le faltan unos minutos destapada.',
            },
          },
          {
            id: 'looks-shiny',
            label: {
              en: 'The outside has turned smooth and shiny.',
              es: 'Por fuera queda lisa y brillante.',
            },
            reason: {
              en: 'The surface smooths over long before the inside gives way, which is why the thumb goes in rather than along.',
              es: 'La superficie se alisa mucho antes de que el interior ceda, y por eso el pulgar entra en vez de pasar por encima.',
            },
          },
          {
            id: 'ten-minutes',
            label: {
              en: 'You have kneaded it for ten minutes.',
              es: 'Llevas diez minutos amasándola.',
            },
            reason: {
              en: 'A time is not a test. The same ten minutes do different things to cold paste and to warm paste.',
              es: 'Un tiempo no es una prueba. Esos mismos diez minutos no hacen lo mismo con una pasta fría que con una templada.',
            },
          },
        ],
      },
      {
        kind: 'text',
        id: 'how-much-cornstarch',
        step: 1,
        prompt: {
          en: 'How much cornstarch belongs on the work surface?',
          es: '¿Cuánta maicena va en la mesa de trabajo?',
        },
        answer: 'enough-not-white',
        options: [
          {
            id: 'enough-not-white',
            label: {
              en: 'Enough to stop the paste sticking, not enough to see a white layer.',
              es: 'La justa para que la pasta no se pegue, no tanta como para ver una capa blanca.',
            },
            reason: {
              en: 'You can always add more, and that is the point: too much cannot be taken back out.',
              es: 'Siempre puedes añadir más, y de eso se trata: lo que sobra ya no se saca.',
            },
          },
          {
            id: 'white-layer',
            label: {
              en: 'Enough to coat the surface white.',
              es: 'La suficiente para dejar la mesa blanca.',
            },
            reason: {
              en: 'That much dries the paste and makes it crack later, when the cracking is no longer fixable by kneading.',
              es: 'Esa cantidad reseca la pasta y la agrieta más tarde, cuando amasar ya no lo arregla.',
            },
          },
          {
            id: 'none',
            label: {
              en: 'None: a clean surface is better.',
              es: 'Ninguna: mejor la mesa limpia.',
            },
            reason: {
              en: 'With none the paste sticks to the board and tears when you lift it.',
              es: 'Sin nada, la pasta se pega a la tabla y se rompe al levantarla.',
            },
          },
        ],
      },
      {
        kind: 'comparison',
        id: 'which-is-ready',
        step: 3,
        prompt: {
          en: 'Which of these is ready to roll out?',
          es: '¿Cuál de estas está lista para estirar?',
        },
        answer: 'ready',
        options: [
          {
            id: 'dry',
            label: {
              en: 'The one cracked open along the fold.',
              es: 'La que se abrió en grietas por el doblez.',
            },
            reason: {
              en: 'Cracks at the fold mean it is still too dry — and that chalky surface is the cornstarch that dried it.',
              es: 'Las grietas en el doblez significan que todavía está demasiado seca, y esa superficie como de tiza es la maicena que la resecó.',
            },
            image: {
              asset: 'checkpoint-fondant-dry',
              alt: {
                en: 'A ball of white fondant folded once, the fold split open into dry cracks, the surface chalky with cornstarch.',
                es: 'Una bola de fondant blanco doblada una vez, con el doblez abierto en grietas secas y la superficie como de tiza por la maicena.',
              },
            },
          },
          {
            id: 'ready',
            label: {
              en: 'The one with a thumb dent holding its shape.',
              es: 'La que conserva la marca del pulgar.',
            },
            reason: {
              en: 'The fold is unbroken and the dent stays put: that is the test the step gives, and it needs no ruler.',
              es: 'El doblez no se rompe y la marca se queda: esa es la prueba que da el paso, y no hace falta regla.',
            },
            image: {
              asset: 'checkpoint-fondant-ready',
              alt: {
                en: 'A ball of white fondant folded once, the fold smooth and unbroken, a clean thumb dent holding its shape.',
                es: 'Una bola de fondant blanco doblada una vez, con el doblez liso y entero, y una marca de pulgar limpia que se mantiene.',
              },
            },
          },
        ],
      },
    ],
  },
};
