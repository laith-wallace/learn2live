const jonGuymer = {
  name: 'Jon Guymer',
  role: 'Chief Operating Officer, Kiyan Prince Foundation',
  portrait: '/images/jon-guymer.webp',
};

const steveChalke = {
  name: 'Revd Dr Steve Chalke MBE',
  role: 'Founder of Oasis',
  portrait: '/images/steve-chalke.webp',
};

/**
 * Every attributed quote on the site, word for word from the content doc.
 * Placeholder quotes in the doc ("[Short quote from a young person ...]")
 * are not listed: they appear only once Jermaine supplies them.
 */
export const QUOTES = {
  markPrince: {
    text:
      'When I came and watched Our Son, I thought, this guy is taking over from Tyler Perry, mate, trust me. This is powerful because it changes families, it changes communities and it changes society.',
    name: 'Dr Mark Prince MBE',
    portrait: '/images/mark-prince.webp',
    role: 'Founder, Kiyan Prince Foundation',
  },
  steveChalkeShort: {
    text:
      'What makes Jermaine’s work and voice so powerful is his extraordinary ability to turn personal tragedy into a determination to bring hope, healing and opportunity to others.',
    ...steveChalke,
  },
  steveChalkeLong: {
    text:
      'What makes Jermaine’s work and voice so powerful is his extraordinary ability to turn personal tragedy into a determination to bring hope, healing and opportunity to others. Through his creativity, personal insight and deep professional understanding of young people, he brings an important and authentic voice to our national conversation about justice and the potential in every person.',
    ...steveChalke,
  },
  steveChalkePartner: {
    text:
      'Through his creativity, personal insight and deep professional understanding of young people, he brings an important and authentic voice to our national conversation about justice and the potential in every person.',
    ...steveChalke,
  },
  greenwichAchieved: {
    text: 'What the VRU wanted to achieve is what we wanted to achieve, and we definitely achieved it.',
    name: 'Royal Borough of Greenwich',
    role: 'Children’s Services, on What We Carry',
  },
  greenwichReminding: {
    text:
      'Normally, we’re the ones reminding them. This time, they were reminding us. It showed me they were genuinely looking forward to coming.',
    name: 'Royal Borough of Greenwich',
    role: 'Children’s Services',
  },
  jonGuymerShort: {
    text:
      'Jermaine brings credibility, compassion and a genuine sense of purpose to his work. I would wholeheartedly recommend him to any organisation seeking to engage, educate and inspire young people through meaningful conversation.',
    ...jonGuymer,
  },
  jonGuymerLong: {
    text:
      'Jermaine Wong made an exceptional contribution to the Kiyan Prince Foundation’s Summer Camp, delivering a powerful and deeply personal talk that resonated with the young people in attendance. His ability to draw upon his own lived experiences, communicate with authenticity and sensitivity, and encourage young people to reflect on their choices is truly impressive. The feedback we received from an experienced professional within the youth and social change sector was outstanding, highlighting the power and skill of his delivery. Jermaine brings credibility, compassion and a genuine sense of purpose to his work. I would wholeheartedly recommend him to any organisation seeking to engage, educate and inspire young people through meaningful conversation.',
    ...jonGuymer,
  },
  amyLudlow: {
    text:
      'Jermaine made a profound contribution to the Restoration Revolution; a heady and galvanising mixture of grief, hope, joy, rage, and above all determination to seize opportunities for change in every moment they arise.',
    name: 'Dr Amy Ludlow',
    portrait: '/images/amy-ludlow.webp',
    portraitTransform: 'translate(8%, 13%) scale(1.28)',
    role: 'Chief Executive, SHiFT',
  },
  colinBurton: {
    text: 'An excellent production highlighting the issue of Child Sexual Exploitation in a very powerful way.',
    name: 'Colin Burton',
    role: 'Senior Behaviour Mentor, Stoke Newington School and Sixth Form, on an earlier version of the play',
  },
};

// One complete version per published testimonial. Keep unpublished material
// and excerpts out of this list. Portraits come from the quote records.
export const TESTIMONIALS = [
  QUOTES.amyLudlow,
  QUOTES.markPrince,
  QUOTES.steveChalkeLong,
  QUOTES.jonGuymerLong,
];
