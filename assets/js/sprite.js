/*
 * The hero sprite, shared by the title scene and the walkable world.
 * Drawn at 2x the scenes' resolution. Short dark swept-up hair, white shirt and dark tie, like Alen's photo.
 */
const HERO_SPRITE = {
  sprite: [
   '.........KKKKKKK........',
   '.......KKhhhHHHHK.......',
   '......KHhhHHHHHHHK......',
   '.....KHhHHHHHHHHHHK.....',
   '....KHHHHHHHHHHHHHK.....',
   '....KHHHHHHHHHHHHHK.....',
   '....KHSSSSSSSSSSSHK.....',
   '....KHSSSSSSSSSSSsK.....',
   '...KsHSHHHSSSSHHHsK.....',
   '...KsSSSESSSSSESSsK.....',
   '...KsSSSESSSSSESSsK.....',
   '....KSSSSSSSsSSSSsK.....',
   '....KSSSSKWWWKSSSK......',
   '.....KSSSSKKKSSSK.......',
   '......KKSSSSSSKK........',
   '........KsSSsK..........',
   '.....KKKWWTTWWKKK.......',
   '....KWWWWwTTwWWWWK......',
   '...KWWWWWWTTWWWWWWK.....',
   '...KWWWWWWTTWWWWWwK.....',
   '..KWWKWWWWTTWWWWKwwK....',
   '..KWWKWWWWtTWWWWKWwK....',
   '..KWWKWWWWTTWWWWKWwK....',
   '..KWWKWWWWWTTWWWKWwK....',
   '..KSSKWWWWWWWWWWKSSK....',
   '..KSSKPPPPPPPPPPKSSK....',
   '...KK.KPPPPPPPPK.KK.....',
   '......KPPPPPPPPK........',
   '......KPPPpKPPpK........',
   '......KPPPpKPPpK........',
   '......KPPPpKPPpK........',
   '......KPPPpKPPpK........',
   '......KPPPpKPPpK........',
   '......KPPPpKPPpK........',
   '.....KBBBBKKBBBBK.......',
   '.....KBBBBK.KBBBBK......',
   '.....KKKKK...KKKKK......',
  ],
  palette: {
    K: '#140828', H: '#2a1a12', h: '#4a3020', S: '#f0c09a', s: '#c98a68', E: '#140828', W: '#f6f4ff', w: '#c9c3e6',
    T: '#1a1030', t: '#3a2f5a', P: '#2e3366', p: '#1f2348', B: '#4a2c1c'
  }
};
