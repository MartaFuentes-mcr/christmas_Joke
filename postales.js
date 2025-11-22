const postales = [
  {
    id: 1,
    title: "Level 1: Start Game",
    message: "¡Feliz inicio! Que el árbol no se caiga antes de que empieces a jugar.",
    icon: "🎮",
    song: "asset/Feliz_Navidad_Indian_Christmas_Remix.mp3"
  },
  {
    id: 2,
    title: "Level 2: Debugging Love",
    message: "Debugging navideño: si el reno se queda sin batería, ¡reinicia el trineo!",
    icon: "👾",
    song: "asset/Jingle_Bell_Rock_indian_Christmas_Remix.mp3"
  },
  {
    id: 3,
    title: "Level 3: Asset Acquired",
    message: "Asset desbloqueado: un abrazo envuelto en luces LED.",
    icon: "💎",
    song: "asset/Last_Christmas_Indian_Christmas_Remix.mp3"
  },
  {
    id: 4,
    title: "Level 4: Loading...",
    message: "Cargando… ¡más rápido que el elfo en su café!",
    icon: "💾",
    song: "asset/Rocking_Around_The_Christmas_Tree_Indian_Christmas_Remix.mp3"
  },
  {
    id: 5,
    title: "Level 5: Checkpoint Reached",
    message: "Checkpoint: ¡has sobrevivido a la primera nevada de código!",
    icon: "🚩",
    song: "asset/Santa_Tell_Me.mp3"
  },
  {
    id: 6,
    title: "Level 6: New Skill Unlocked",
    message: "Nuevo skill: envolver regalos sin errores de empaquetado.",
    icon: "✨",
    song: "asset/Sleigh_Ride_Indian_Christmas_Remix.mp3"
  },
  {
    id: 7,
    title: "Level 7: Boss Battle?",
    message: "Boss battle: el Grinch quiere robar tu Wi‑Fi.",
    icon: "⚔️",
    song: "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Up%20on%20a%20Housetop.mp3"
  },
  {
    id: 8,
    title: "Level 8: High Score",
    message: "High Score: ¡has superado a Santa en entrega de paquetes!",
    icon: "🏆",
    song: "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Angels%20We%20Have%20Heard%20on%20High.mp3"
  },
  {
    id: 9,
    title: "Level 9: Power Up",
    message: "Power Up: una taza de chocolate caliente con extra cacao.",
    icon: "🍄",
    song: "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Jingle%20Bells.mp3"
  },
  {
    id: 10,
    title: "Level 10: Quest Log",
    message: "Quest Log: revisa tu lista, ¡todos los regalos están en el repo!",
    icon: "📜",
    song: "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Deck%20the%20Halls%20B.mp3"
  },
  {
    id: 11,
    title: "Level 11: NPC Interaction",
    message: "NPC: el muñeco de nieve te da un consejo: no te derritas.",
    icon: "💬",
    song: "https://incompetech.com/music/royalty-free/mp3-royaltyfree/We%20Wish%20You%20a%20Merry%20Christmas.mp3"
  },
  {
    id: 12,
    title: "Level 12: Inventory Full",
    message: "Inventario lleno: ¡más fotos de gatos con gorros que espacio disponible!",
    icon: "🎒",
    song: "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Silent%20Night.mp3"
  },
  {
    id: 13,
    title: "Level 13: Glitch Free",
    message: "Glitch Free: ¡todo funciona como luces de Navidad en sincronía!",
    icon: "🕹️",
    song: "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Oh%20Holy%20Night.mp3"
  },
  {
    id: 14,
    title: "Level 14: Beta Tester",
    message: "Beta Tester: probando el nuevo modo 'Nochebuena sin bugs'.",
    icon: "🧪",
    song: "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Dance%20of%20the%20Sugar%20Plum%20Fairy.mp3"
  },
  {
    id: 15,
    title: "Level 15: Patch Notes",
    message: "Patch Notes: se corrigió el error de los calcetines desaparecidos.",
    icon: "📝",
    song: "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Up%20on%20a%20Housetop.mp3"
  },
  {
    id: 16,
    title: "Level 16: Rendering...",
    message: "Rendering...: cada frame brilla como la estrella de Belén.",
    icon: "🎨",
    song: "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Angels%20We%20Have%20Heard%20on%20High.mp3"
  },
  {
    id: 17,
    title: "Level 17: Frame Rate",
    message: "Frame Rate: 60fps? Mejor 144fps para deslizar regalos.",
    icon: "⚡",
    song: "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Jingle%20Bells.mp3"
  },
  {
    id: 18,
    title: "Level 18: Multiplayer",
    message: "Multiplayer: juega en modo cooperativo, ¡todos a cantar villancicos!",
    icon: "👥",
    song: "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Deck%20the%20Halls%20B.mp3"
  },
  {
    id: 19,
    title: "Level 19: Easter Egg",
    message: "Easter Egg: encuentra el pavo escondido y gana puntos extra.",
    icon: "🥚",
    song: "https://incompetech.com/music/royalty-free/mp3-royaltyfree/We%20Wish%20You%20a%20Merry%20Christmas.mp3"
  },
  {
    id: 20,
    title: "Level 20: Speedrun",
    message: "Speedrun: entrega los regalos antes de que suene el primer campanazo.",
    icon: "⏱️",
    song: "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Silent%20Night.mp3"
  },
  {
    id: 21,
    title: "Level 21: Game Over?",
    message: "Game Over? Nunca, ¡el espíritu navideño es infinito!",
    icon: "🔄",
    song: "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Oh%20Holy%20Night.mp3"
  },
  {
    id: 22,
    title: "Level 22: Credits",
    message: "Credits: música por los duendes, arte por los renos.",
    icon: "🎬",
    song: "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Dance%20of%20the%20Sugar%20Plum%20Fairy.mp3"
  },
  {
    id: 23,
    title: "Level 23: Bonus Stage",
    message: "Bonus Stage: ¡una segunda ronda de galletas de jengibre!",
    icon: "⭐",
    song: "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Up%20on%20a%20Housetop.mp3"
  },
  {
    id: 24,
    title: "Level 24: Final Boss",
    message: "Final Boss: la campana suena, ¡has completado el Advent!",
    icon: "🎄",
    song: "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Angels%20We%20Have%20Heard%20on%20High.mp3"
  },
  {
    id: 25,
    title: "Level 25: Loadout",
    message: "Arma desbloqueada: <em>Rifle de Asalto</em>. Prepárate para la batalla final.",
    icon: "🔫",
    song: "asset/Loadout_Weapon.mp3"
  }
];