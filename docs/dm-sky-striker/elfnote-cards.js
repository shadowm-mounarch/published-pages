const cards = [
  {
    "id": 26077387,
    "name": "Sky Striker Ace - Raye",
    "type": "Effect Monster",
    "race": "Warrior",
    "text": "(Quick Effect): You can Tribute this card; Special Summon 1 \"Sky Striker Ace\" monster from your Extra Deck to the Extra Monster Zone. While this card is in your GY, if a face-up \"Sky Striker Ace\" Link Monster you control is destroyed by battle, or leaves the field because of an opponent's card effect: You can Special Summon this card. You can only use each effect of \"Sky Striker Ace - Raye\" once per turn.",
    "zone": "main",
    "base": 3
  },
  {
    "id": 37351133,
    "name": "Sky Striker Ace - Roze",
    "type": "Effect Monster",
    "race": "Warrior",
    "text": "If a \"Sky Striker Ace\" monster(s) is Normal or Special Summoned, except \"Sky Striker Ace - Roze\" (except during the Damage Step): You can Special Summon this card from your hand. If an opponent's monster in the Extra Monster Zone is destroyed by battle, or leaves the field because of your card effect, while this card is in your GY: You can Special Summon this card, then you can negate the effects of 1 face-up monster your opponent controls, until the end of this turn. You can only use each effect of \"Sky Striker Ace - Roze\" once per turn.",
    "zone": "main",
    "base": 1
  },
  {
    "id": 46986414,
    "name": "Dark Magician",
    "type": "Normal Monster",
    "race": "Spellcaster",
    "text": "''The ultimate wizard in terms of attack and defense.''",
    "zone": "main",
    "base": 1
  },
  {
    "id": 14558127,
    "name": "Ash Blossom & Joyous Spring",
    "type": "Tuner Monster",
    "race": "Zombie",
    "text": "When a card or effect is activated that includes any of these effects (Quick Effect): You can discard this card; negate that effect.\r\n● Add a card from the Deck to the hand.\r\n● Special Summon from the Deck.\r\n● Send a card from the Deck to the GY.\r\nYou can only use this effect of \"Ash Blossom & Joyous Spring\" once per turn.",
    "zone": "main",
    "base": 3
  },
  {
    "id": 41350417,
    "name": "Dark Magical Curtain",
    "type": "Spell Card",
    "race": "Quick-Play",
    "text": "Each player can Special Summon 1 DARK Spellcaster monster from their hand or Deck (but neither player can activate their effects this turn), then if you Special Summoned a monster whose original name is \"Dark Magician\" or \"Dark Magician Girl\", you can add 1 Spell/Trap that mentions \"Dark Magician\" from your Deck to your hand, except \"Dark Magical Curtain\". You can only activate 1 \"Dark Magical Curtain\" per turn.",
    "zone": "main",
    "base": 3
  },
  {
    "id": 22283204,
    "name": "The Gaze of Timaeus",
    "type": "Spell Card",
    "race": "Quick-Play",
    "text": "Target 1 \"Dark Magician\" or \"Dark Magician Girl\" in your field or GY; Fusion Summon 1 Fusion Monster from your Extra Deck that mentions that monster as material, by shuffling it into the Deck as material (this is treated as a Fusion Summon with \"The Eye of Timaeus\"), but banish it during the End Phase of the next turn. You can only activate 1 \"The Gaze of Timaeus\" per turn.",
    "zone": "main",
    "base": 1
  },
  {
    "id": 63166095,
    "name": "Sky Striker Mobilize - Engage!",
    "type": "Spell Card",
    "race": "Normal",
    "text": "If you control no monsters in your Main Monster Zone: Add 1 \"Sky Striker\" card from your Deck to your hand, except \"Sky Striker Mobilize - Engage!\", then, if you have 3 or more Spells in your GY, you can draw 1 card.",
    "zone": "main",
    "base": 3
  },
  {
    "id": 9726840,
    "name": "Sky Striker Mobilize - Linkage!",
    "type": "Spell Card",
    "race": "Quick-Play",
    "text": "If you control no monsters in your Main Monster Zone: You cannot Special Summon monsters from the Extra Deck for the rest of this turn after this card resolves, except \"Sky Striker Ace\" monsters, also send 1 other card you control to the GY, and if you do, Special Summon 1 \"Sky Striker Ace\" monster from your Extra Deck to the Extra Monster Zone, and if you have at least 1 LIGHT and 1 DARK \"Sky Striker Ace\" monsters on your field and/or in your GY, the Summoned monster gains 1000 ATK.",
    "zone": "main",
    "base": 2
  },
  {
    "id": 98338152,
    "name": "Sky Striker Mecha - Widow Anchor",
    "type": "Spell Card",
    "race": "Quick-Play",
    "text": "If you control no monsters in your Main Monster Zone: Target 1 face-up Effect Monster on the field; negate that face-up monster's effects until the end of this turn, then, if you have 3 or more Spells in your GY, you can take control of that monster until the End Phase.",
    "zone": "main",
    "base": 3
  },
  {
    "id": 52340444,
    "name": "Sky Striker Mecha - Hornet Drones",
    "type": "Spell Card",
    "race": "Quick-Play",
    "text": "If you control no monsters in your Main Monster Zone: Special Summon 1 \"Sky Striker Ace Token\" (Warrior/DARK/Level 1/ATK 0/DEF 0) in Defense Position, which cannot be Tributed, and if you have 3 or more Spells in your GY when this effect resolves, the Token's ATK/DEF become 1500 instead.",
    "zone": "main",
    "base": 1
  },
  {
    "id": 51227866,
    "name": "Sky Striker Mecha - Shark Cannon",
    "type": "Spell Card",
    "race": "Quick-Play",
    "text": "If you control no monsters in your Main Monster Zone: Target 1 monster in your opponent's GY; banish that monster, or, if you have 3 or more Spells in your GY, you can Special Summon that monster to your field instead, but it cannot attack.",
    "zone": "main",
    "base": 1
  },
  {
    "id": 99550630,
    "name": "Sky Striker Maneuver - Afterburners!",
    "type": "Spell Card",
    "race": "Normal",
    "text": "If you control no monsters in your Main Monster Zone: Target 1 face-up monster on the field; destroy it, then, if you have 3 or more Spells in your GY, you can destroy 1 Spell/Trap on the field.",
    "zone": "main",
    "base": 1
  },
  {
    "id": 24010609,
    "name": "Sky Striker Mecha Modules - Multirole",
    "type": "Spell Card",
    "race": "Continuous",
    "text": "Once per turn: You can target 1 other card you control; send that card to the GY, also your opponent cannot activate cards or effects in response to your Spell Card activations for the rest of this turn (even if this card leaves the field). (You can only gain the previous effect once per turn.) Once per turn, during the End Phase: You can Set \"Sky Striker\" Spells with different names from your GY, up to the number of \"Sky Striker\" Spell Cards you activated this turn while this card was face-up on your field, but banish them when they leave the field.",
    "zone": "main",
    "base": 1
  },
  {
    "id": 34433770,
    "name": "Sky Striker Special Maneuver - Lemnisgate!",
    "type": "Spell Card",
    "race": "Quick-Play",
    "text": "Target an equal number of \"Sky Striker Ace\" monsters and \"Sky Striker\" Spells in your GY; shuffle them into the Deck, then, for every 3 shuffled cards, you can return up to 1 card on the field to the hand. If a \"Sky Striker\" monster(s) is Special Summoned to your field, while this card is in your GY (except during the Damage Step): You can banish this card; immediately after this effect resolves, Link Summon 1 \"Sky Striker Ace\" Link Monster. You can only use each effect of \"Sky Striker Special Maneuver - Lemnisgate!\" once per turn.",
    "zone": "main",
    "base": 1
  },
  {
    "id": 32807846,
    "name": "Reinforcement of the Army",
    "type": "Spell Card",
    "race": "Normal",
    "text": "Add 1 Level 4 or lower Warrior monster from your Deck to your hand.",
    "zone": "main",
    "base": 1
  },
  {
    "id": 24299458,
    "name": "Forbidden Droplet",
    "type": "Spell Card",
    "race": "Quick-Play",
    "text": "Send any number of other cards from your hand and/or field to the GY; choose that many Effect Monsters your opponent controls, and until the end of this turn, their ATK is halved, also their effects are negated. In response to this card's activation, your opponent cannot activate cards, or the effects of cards, with the same original type (Monster/Spell/Trap) as the cards sent to the GY to activate this card. You can only activate 1 \"Forbidden Droplet\" per turn.",
    "zone": "main",
    "base": 3
  },
  {
    "id": 10045474,
    "name": "Infinite Impermanence",
    "type": "Trap Card",
    "race": "Normal",
    "text": "Target 1 face-up monster your opponent controls; negate its effects (until the end of this turn), then, if this card was Set before activation and is on the field at resolution, for the rest of this turn all other Spell/Trap effects in this column are negated. If you control no cards, you can activate this card from your hand.",
    "zone": "main",
    "base": 2
  },
  {
    "id": 35269904,
    "name": "Triple Tactics Thrust",
    "type": "Spell Card",
    "race": "Normal",
    "text": "If your opponent has activated a monster effect during this turn: Set 1 Normal Spell/Trap directly from your Deck, except \"Triple Tactics Thrust\", or if your opponent controls a monster, you can add it to your hand instead. That Set card cannot be activated this turn. You can only activate 1 \"Triple Tactics Thrust\" per turn.",
    "zone": "main",
    "base": 1
  },
  {
    "id": 18144506,
    "name": "Harpie's Feather Duster",
    "type": "Spell Card",
    "race": "Normal",
    "text": "Destroy all Spell and Trap Cards your opponent controls.",
    "zone": "main",
    "base": 1
  },
  {
    "id": 12580477,
    "name": "Raigeki",
    "type": "Spell Card",
    "race": "Normal",
    "text": "Destroy all monsters your opponent controls.",
    "zone": "main",
    "base": 1
  },
  {
    "id": 25311006,
    "name": "Triple Tactics Talent",
    "type": "Spell Card",
    "race": "Normal",
    "text": "If your opponent has activated a monster effect during your Main Phase this turn: Activate 1 of these effects;\r\n● Draw 2 cards.\r\n● Take control of 1 monster your opponent controls until the End Phase.\r\n● Look at your opponent's hand, and choose 1 card from it to shuffle into the Deck.\r\nYou can only activate 1 \"Triple Tactics Talent\" per turn.",
    "zone": "main",
    "base": 1
  },
  {
    "id": 50005218,
    "name": "Sky Striker Airspace - Area Zero",
    "type": "Spell Card",
    "race": "Field",
    "text": "You can target 1 other card you control; excavate the top 3 cards of your Deck, and if you do, you can add 1 excavated \"Sky Striker\" card to your hand, also shuffle the rest into the Deck, then, if you excavated a \"Sky Striker\" card, send the targeted card to the GY. If this card in the Field Zone is sent to the GY by a card effect: You can Special Summon 1 \"Sky Striker Ace\" monster from your Deck. You can only use each effect of \"Sky Striker Airspace - Area Zero\" once per turn.",
    "zone": "main",
    "base": 0
  },
  {
    "id": 63288573,
    "name": "Sky Striker Ace - Kagari",
    "type": "Link Monster",
    "race": "Machine",
    "text": "1 non-FIRE \"Sky Striker Ace\" monster\r\nIf this card is Special Summoned: You can target 1 \"Sky Striker\" Spell in your GY; add it to your hand. Gains 100 ATK for each Spell in your GY. You can only Special Summon \"Sky Striker Ace - Kagari(s)\" once per turn.",
    "zone": "extra",
    "base": 3
  },
  {
    "id": 90673288,
    "name": "Sky Striker Ace - Shizuku",
    "type": "Link Monster",
    "race": "Machine",
    "text": "1 non-WATER \"Sky Striker Ace\" monster\r\nMonsters your opponent controls lose 100 ATK/DEF for each Spell in your GY. Once per turn, during the End Phase, if this card was Special Summoned this turn: You can add 1 \"Sky Striker\" Spell from your Deck to your hand, with a name different from the cards in your GY. You can only Special Summon \"Sky Striker Ace - Shizuku(s)\" once per turn.",
    "zone": "extra",
    "base": 2
  },
  {
    "id": 8491308,
    "name": "Sky Striker Ace - Hayate",
    "type": "Link Monster",
    "race": "Machine",
    "text": "1 non-WIND \"Sky Striker Ace\" monster\nYou can only Special Summon \"Sky Striker Ace - Hayate(s)\" once per turn. This card can attack directly. After damage calculation, if this card battled: You can send 1 \"Sky Striker\" card from your Deck to the GY.",
    "zone": "extra",
    "base": 1
  },
  {
    "id": 76072561,
    "name": "Sky Striker Ace = Zero",
    "type": "Link Monster",
    "race": "Machine",
    "text": "2 \"Sky Striker Ace\" monsters\r\nYou can only Special Summon \"Sky Striker Ace = Zero(s)\" once per turn. Cannot be used as Link Material. If this card is Special Summoned: You can add 1 \"Sky Striker\" Spell from your Deck or GY to your hand. (Quick Effect): You can Tribute this card; Special Summon 1 \"Sky Striker Ace - Raye\" and 1 \"Sky Striker Ace - Roze\" from your Deck and/or GY, then you can destroy 1 card on the field. You can only use 1 \"Sky Striker Ace = Zero\" effect per turn, and only once that turn.",
    "zone": "extra",
    "base": 2
  },
  {
    "id": 12421694,
    "name": "Sky Striker Ace - Kaina",
    "type": "Link Monster",
    "race": "Machine",
    "text": "1 non-EARTH \"Sky Striker Ace\" monster\r\nIf this card is Special Summoned: You can target 1 face-up monster your opponent controls; it cannot attack until the end of your opponent's turn. Each time you activate a \"Sky Striker\" Spell Card, or its effect, gain 100 LP immediately after the card or effect resolves. You can only Special Summon \"Sky Striker Ace - Kaina(s)\" once per turn.",
    "zone": "extra",
    "base": 0
  },
  {
    "id": 75147529,
    "name": "Sky Striker Ace - Zeke",
    "type": "Link Monster",
    "race": "Machine",
    "text": "2 monsters, including a \"Sky Striker Ace\" monster\r\nMust be Link Summoned. You can only Special Summon \"Sky Striker Ace - Zeke(s)\" once per turn. If this card is Link Summoned: You can target 1 face-up monster on the field; banish it until your opponent's next End Phase. Once per turn: You can target 1 other card you control; this card gains 1000 ATK, then, send the targeted card to the GY.",
    "zone": "extra",
    "base": 1
  },
  {
    "id": 98462037,
    "name": "Sky Striker Ace - Azalea",
    "type": "Link Monster",
    "race": "Machine",
    "text": "2 LIGHT and/or DARK monsters\r\nMust be Link Summoned. You can only Special Summon \"Sky Striker Ace - Azalea(s)\" once per turn. If this card is Special Summoned: You can target 1 card on the field; destroy it, then, if you have 3 or less Spells in your GY, send this card to the GY. Once per turn, at the start of the Damage Step, if this card battles an opponent's monster: You can banish 1 Spell from your GY; destroy that opponent's monster.",
    "zone": "extra",
    "base": 1
  },
  {
    "id": 63013339,
    "name": "Sky Striker Ace - Camellia",
    "type": "Link Monster",
    "race": "Machine",
    "text": "2 Effect Monsters\r\nMust first be Link Summoned. You can only Special Summon \"Sky Striker Ace - Camellia(s)\" once per turn. Once per turn, if you have 3 or less Spells in your GY: You can send 1 \"Sky Striker\" card from your Deck to the GY. If this card is sent to the GY: You can target 1 monster your opponent controls; Special Summon this card to your opponent's field (but shift control to its owner during the End Phase of this turn), and if you do, send that targeted monster to the GY.",
    "zone": "extra",
    "base": 0
  },
  {
    "id": 37818794,
    "name": "Red-Eyes Dark Dragoon",
    "type": "Fusion Monster",
    "race": "Spellcaster",
    "text": "\"Dark Magician\" + \"Red-Eyes Black Dragon\" or 1 Dragon Effect Monster\r\nCannot be destroyed by card effects. Neither player can target this card with card effects. During your Main Phase: You can destroy 1 monster your opponent controls, and if you do, inflict damage to your opponent equal to that monster's original ATK. You can use this effect a number of times per turn up to the number of Normal Monsters used as Fusion Material for this card. Once per turn, when a card or effect is activated (Quick Effect): You can discard 1 card; negate the activation, and if you do, destroy that card, and if you do that, this card gains 1000 ATK.",
    "zone": "extra",
    "base": 1
  },
  {
    "id": 59400890,
    "name": "Dark Magician of Destruction",
    "type": "Fusion Monster",
    "race": "Spellcaster",
    "text": "\"Dark Magician\" + 1 LIGHT or DARK monster\r\nMust be either Fusion Summoned, or Special Summoned (from your Extra Deck) during the turn a Spell Card or effect is activated, by banishing 1 Level 6 or higher DARK Spellcaster monster you control as material. You can only Special Summon \"Dark Magician of Destruction\" once per turn this way, no matter which method you use. This card's name becomes \"Dark Magician\" while on the field or in the GY. If this card is Special Summoned: You can add 1 \"Dark Magician\" or 1 card that mentions it from your Deck to your hand.",
    "zone": "extra",
    "base": 1
  },
  {
    "id": 88570003,
    "name": "Dark Magician, the Pharaoh's Servant",
    "type": "Effect Monster",
    "race": "Spellcaster",
    "text": "This card's name becomes \"Dark Magician\" while on the field or in the GY. You can only use 1 of the following effects of \"Dark Magician, the Pharaoh's Servant\" per turn, and only once that turn. If this card is in your hand: You can reveal 1 Spell in your hand; Special Summon this card, then you can Set 1 Spell/Trap that mentions \"Dark Magician\" from your Deck. (Quick Effect): You can discard 1 Spell; destroy all Spells/Traps your opponent controls.",
    "zone": "main",
    "base": 2
  },
  {
    "id": 102380,
    "name": "Lava Golem",
    "type": "Effect Monster",
    "race": "Fiend",
    "text": "Cannot be Normal Summoned/Set. Must first be Special Summoned (from your hand) to your opponent's field by Tributing 2 monsters they control. You cannot Normal Summon/Set the turn you Special Summon this card. Once per turn, during your Standby Phase: Take 1000 damage.",
    "zone": "main",
    "base": 2
  },
  {
    "id": 2314238,
    "name": "Dark Magic Attack",
    "type": "Spell Card",
    "race": "Normal",
    "text": "If you control \"Dark Magician\": Destroy all Spells and Traps your opponent controls.",
    "zone": "main",
    "base": 1
  },
  {
    "id": 4993187,
    "name": "W:P Fancy Ball",
    "type": "Link Monster",
    "race": "Cyberse",
    "text": "2+ Effect Monsters\r\nWhen your opponent activates a monster effect on the field or GY (Quick Effect): You can banish this card that was Special Summoned this turn until the End Phase; negate that effect, and if you do, banish it. During your opponent's Main Phase, you can (Quick Effect): Immediately after this effect resolves, Link Summon 1 Link Monster, and if this card you control would be used as material for that Link Summon, you can also use 1 Link-2 or lower monster your opponent controls. Neither player can activate the effects of Link Monsters in response to this effect's activation. You can only use each effect of \"W:P Fancy Ball\" once per turn.",
    "zone": "extra",
    "base": 1
  },
  {
    "id": 27519978,
    "name": "Charmer Quartet in Bloom",
    "type": "Link Monster",
    "race": "Spellcaster",
    "text": "2+ monsters\r\nGains 300 ATK for each different Attribute on the field. Once, while this card is face-up on the field, during the Main Phase (Quick Effect): You can target 2 monsters in your GY with the same Attribute but different Types, or with the same Type but different Attributes; Special Summon both, also until the end of the next turn, this card and the Special Summoned monsters cannot be used as material for a Fusion, Synchro, Xyz, or Link Summon. You can only use this effect of \"Charmer Quartet in Bloom\" once per turn.",
    "zone": "extra",
    "base": 1
  },
  {
    "id": 23530726,
    "name": "Surgical Striker - S.P.E.C.T.R.A.",
    "type": "Link Monster",
    "race": "Machine",
    "text": "2+ monsters, including a Link Monster\r\n(This card is always treated as a \"Sky Striker Ace\" card.)\r\nMust first be Link Summoned. Loses 3000 ATK while you have no Spells in your GY. When your opponent activates a card or effect as Chain Link 2 or higher (Quick Effect): You can banish 2 Spells from your hand and/or GY; negate that effect, then you can destroy 1 card your opponent controls. You can only use this effect of \"Surgical Striker - S.P.E.C.T.R.A.\" once per turn.",
    "zone": "extra",
    "base": 1
  }
];
