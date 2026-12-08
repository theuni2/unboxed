export interface BlogFact {
  label: string;
  value: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  readTime: string;
  publishedLabel: string;
  coverImage: string;
  coverAlt: string;
  coverCaption: string;
  coverZoom?: boolean;
  excerpt: string;
  pullQuote: string;
  facts: BlogFact[];
  paragraphs: string[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "edavalath-kakkat-janaki-ammal",
    title: "Edavalath Kakkat Janaki Ammal",
    subtitle:
      "The woman who broke barriers in science and proved that curiosity and knowledge have no gender.",
    category: "Science & Botany",
    readTime: "3 min read",
    publishedLabel: "UNBOXED Blog · Pioneer Spotlight",
    coverImage: "/images/janaki-ammal.jpg",
    coverAlt: "Archival portrait of Indian botanist Edavalath Kakkat Janaki Ammal",
    coverCaption:
      "Edavalath Kakkat Janaki Ammal (1897–1984), pioneering Indian botanist and cytogeneticist.",
    coverZoom: true,
    excerpt:
      "Born in 1897 in Thalassery, Kerala, Edavalath Kakkat Janaki Ammal refused to let society's expectations decide her future—earning a botany doctorate and becoming one of India's most respected scientists.",
    pullQuote:
      "Her story reminds us that talent, intelligence and ambition are not limited by gender. She showed that women belong in laboratories, universities and every space where knowledge is created.",
    facts: [
      { label: "Born", value: "1897 · Thalassery, Kerala" },
      { label: "Specialty", value: "Botany, Plant Genetics & Cytogenetics" },
      { label: "Doctorate", value: "University of Michigan, USA" },
      {
        label: "Research",
        value: "Sugarcane breeding, John Innes Horticultural Institution (England)",
      },
    ],
    paragraphs: [
      "Born in 1897 in Thalassery, Kerala, Edavalath Kakkat Janaki Ammal grew up in a time when women had very limited opportunities to pursue higher education and scientific careers. However, she refused to let society's expectations decide her future. Her interest in plants and science led her to pursue higher studies in botany, eventually earning a doctorate from the University of Michigan in the United States.",
      "Janaki Ammal became one of India's most respected botanists, specialising in plant genetics and cytogenetics. Her research contributed significantly to the study of sugarcane and helped improve understanding of plant breeding. She also worked with several prestigious scientific institutions, including the John Innes Horticultural Institution in England.",
      "Her achievements were particularly remarkable because she entered a field where women, especially Indian women, were rarely given recognition. She continued her research despite the challenges of working in a male-dominated scientific environment.",
      "Beyond her scientific contributions, Janaki Ammal also cared deeply about India's natural environment and the importance of preserving native plants. Her dedication to science and nature made her an important figure in Indian scientific history.",
      "Her story reminds us that talent, intelligence and ambition are not limited by gender. She showed that women belong in laboratories, universities and every space where knowledge is created.",
    ],
  },
  {
    slug: "purnima-devi-barman",
    title: "Purnima Devi Barman",
    subtitle:
      "The woman who turned her love for wildlife into a movement that empowered hundreds of women.",
    category: "Wildlife & Conservation",
    readTime: "3 min read",
    publishedLabel: "UNBOXED Blog · Changemaker Spotlight",
    coverImage: "/images/purnima-devi-barman.jpg",
    coverAlt: "Wildlife biologist Purnima Devi Barman holding binoculars outdoors",
    coverCaption:
      "Purnima Devi Barman, Assam-based wildlife biologist and founder of the Hargila Army.",
    coverZoom: false,
    excerpt:
      "Born in Assam, Purnima Devi Barman turned local conservation of the greater adjutant stork into the Hargila Army—empowering village women as environmental leaders and earning the UN Champions of the Earth award.",
    pullQuote:
      "Her story reminds us that leadership has no gender and that even the most unexpected individuals can become powerful voices for change.",
    facts: [
      { label: "Origin", value: "Assam, India" },
      { label: "Role", value: "Wildlife Biologist & Conservationist" },
      {
        label: "Movement",
        value: "Hargila Army (protecting the greater adjutant stork)",
      },
      {
        label: "Recognition",
        value: "United Nations Champions of the Earth Award (2022)",
      },
    ],
    paragraphs: [
      "Born in Assam, Purnima Devi Barman developed a deep interest in nature and wildlife from an early age. As a wildlife biologist, she became particularly interested in protecting the greater adjutant stork, locally known as the Hargila. At the time, these birds were often disliked by local communities because of their appearance and nesting habits. Their population was declining, and protecting them was a major challenge.",
      "Instead of limiting her work to scientific research, Purnima realised that conservation would only succeed if local communities became involved. She began working with women in villages across Assam, encouraging them to understand the importance of protecting the Hargila and its natural habitat. Her efforts eventually led to the creation of the Hargila Army, a community-based group made up largely of local women who actively participate in conservation activities.",
      "Through this initiative, women who were often expected to remain within traditional household roles became environmental leaders. They organised awareness campaigns, protected nesting sites and encouraged their communities to care for the birds. What began as an effort to save one endangered species gradually became a movement that brought women together for a shared purpose.",
      "Her work received international recognition, including the United Nations' Champions of the Earth award in 2022. Purnima demonstrated that environmental protection is not just the responsibility of scientists or governments; ordinary people can also create meaningful change.",
      "Her story reminds us that leadership has no gender and that even the most unexpected individuals can become powerful voices for change.",
    ],
  },
  {
    slug: "dakshayani-velayudhan",
    title: "Dakshayani Velayudhan",
    subtitle:
      "The woman who challenged caste discrimination and became a voice for equality in India's Constitution.",
    category: "Constitution & Justice",
    readTime: "3 min read",
    publishedLabel: "UNBOXED Blog · Trailblazer Spotlight",
    coverImage: "/images/dakshayani-velayudhan.jpg",
    coverAlt: "Archival portrait of Dakshayani Velayudhan",
    coverCaption:
      "Dakshayani Velayudhan (1912–1978), member of India's Constituent Assembly.",
    coverZoom: false,
    excerpt:
      "Born in 1912 in Kerala, Dakshayani Velayudhan overcame caste and gender barriers to become one of India's first Dalit women graduates and the only Dalit woman in the 1946 Constituent Assembly.",
    pullQuote:
      "Her story reminds us that equality is not something that should be granted to a select few; it is something everyone deserves. She continues to inspire us to question discrimination and make space for voices that have historically been ignored.",
    facts: [
      { label: "Born", value: "1912 · Cochin region (Kerala)" },
      {
        label: "Milestone",
        value: "One of the first Dalit women in India to graduate",
      },
      {
        label: "Assembly",
        value: "Only Dalit woman in the 1946 Constituent Assembly of India",
      },
      {
        label: "Advocacy",
        value: "Equal rights, dignity, and social justice",
      },
    ],
    paragraphs: [
      "Born in 1912 in the Cochin region of present-day Kerala, Dakshayani Velayudhan grew up in a society where caste discrimination restricted opportunities for many people. Despite these barriers, she pursued education and became one of the first Dalit women in India to graduate. At a time when education for women from marginalised communities was far from accessible, her achievement was a powerful statement against social inequality.",
      "Her journey did not stop there. In 1946, she became the only Dalit woman in the Constituent Assembly of India. At a time when women from marginalised communities were rarely represented in positions of power, she made her voice heard and stood for equality, dignity and social justice.",
      "During the Constituent Assembly debates, Dakshayani spoke about the importance of building a society where every individual could enjoy equal rights and opportunities. She believed that political independence alone was not enough if social discrimination continued to exist. Her vision was of an India where people were respected regardless of their caste or background.",
      "Dakshayani's courage and determination challenged the boundaries society had created around caste, gender and representation. She proved that a person's background should never determine their ability to contribute to the nation.",
      "Her story reminds us that equality is not something that should be granted to a select few; it is something everyone deserves. She continues to inspire us to question discrimination and make space for voices that have historically been ignored.",
    ],
  },
  {
    slug: "arunachalam-muruganantham",
    title: "Arunachalam Muruganantham",
    subtitle:
      "The man who challenged menstrual taboos and proved that breaking stereotypes sometimes begins with an uncomfortable conversation.",
    category: "Health & Social Innovation",
    readTime: "3 min read",
    publishedLabel: "UNBOXED Blog · Changemaker Spotlight",
    coverImage: "/images/arunachalam-muruganantham.jpg",
    coverAlt:
      "Portrait of social entrepreneur and inventor Arunachalam Muruganantham",
    coverCaption:
      "Arunachalam Muruganantham, social entrepreneur and inventor known as the 'Pad Man of India'.",
    coverZoom: false,
    excerpt:
      "Born in 1962 in Coimbatore, Tamil Nadu, Arunachalam Muruganantham challenged menstrual taboos by building a low-cost sanitary pad-making machine—turning dignity, health, and livelihoods into a community movement.",
    pullQuote:
      "What makes his story particularly powerful is that he challenged a stereotype that many people never thought twice about. He showed that menstrual health is not just a women's issue but a matter of health, dignity and equality.",
    facts: [
      { label: "Born", value: "1962 · Coimbatore, Tamil Nadu" },
      { label: "Known As", value: "The 'Pad Man of India'" },
      {
        label: "Innovation",
        value: "Low-cost sanitary pad-making machine for self-help groups",
      },
      {
        label: "Impact",
        value: "Affordable menstrual hygiene & women-led livelihoods",
      },
    ],
    paragraphs: [
      "Born in 1962 in Coimbatore, Tamil Nadu, Arunachalam Muruganantham grew up in a financially struggling family. His life took a different direction when he noticed that his wife was unable to afford sanitary pads and had to rely on unhygienic alternatives during menstruation. This made him realise how many women were facing similar difficulties because menstrual hygiene products were expensive and inaccessible.",
      "Determined to find a solution, he began experimenting with ways to produce affordable sanitary pads. However, his work was not welcomed by everyone. Menstruation was considered a taboo subject, and his decision to research something that society expected men to stay away from led to criticism, embarrassment and even isolation from people around him.",
      "Despite these challenges, Arunachalam refused to give up. After years of experimentation, he developed a low-cost sanitary pad-making machine that could be used by small-scale manufacturers and women's self-help groups. His innovation made it possible for more women to access affordable menstrual hygiene products while also creating opportunities for women to earn an income.",
      "He became popularly known as the 'Pad Man of India', and his remarkable journey later inspired the Bollywood film Pad Man.",
      "What makes his story particularly powerful is that he challenged a stereotype that many people never thought twice about. He showed that menstrual health is not just a women's issue but a matter of health, dignity and equality.",
      "His journey reminds us that no subject should be considered too uncomfortable to discuss when people's well-being is at stake.",
    ],
  },
  {
    slug: "kailash-satyarthi",
    title: "Kailash Satyarthi",
    subtitle:
      "The man who dedicated his life to fighting child labour and giving children back their childhood.",
    category: "Children's Rights & Education",
    readTime: "3 min read",
    publishedLabel: "UNBOXED Blog · Human Rights Spotlight",
    coverImage: "/images/kailash-satyarthi.jpg",
    coverAlt:
      "Portrait of Nobel Peace Prize laureate and child rights activist Kailash Satyarthi",
    coverCaption:
      "Kailash Satyarthi, founder of Bachpan Bachao Andolan and 2014 Nobel Peace Prize laureate.",
    coverZoom: false,
    excerpt:
      "Born in 1954 in Vidisha, Madhya Pradesh, electrical engineer Kailash Satyarthi founded Bachpan Bachao Andolan in 1980 to rescue children from forced labour—earning the 2014 Nobel Peace Prize.",
    pullQuote:
      "Kailash's story challenges the belief that children must sacrifice their education and childhood because of poverty or difficult circumstances. He reminds us that every child deserves dignity, freedom and the opportunity to build their own future.",
    facts: [
      { label: "Born", value: "1954 · Vidisha, Madhya Pradesh" },
      { label: "Background", value: "Electrical Engineer" },
      {
        label: "Movement",
        value: "Founded Bachpan Bachao Andolan (1980)",
      },
      {
        label: "Recognition",
        value: "Nobel Peace Prize (2014, shared with Malala Yousafzai)",
      },
    ],
    paragraphs: [
      "Born in 1954 in Vidisha, Madhya Pradesh, Kailash Satyarthi grew up noticing the inequalities that existed around him. Even as a young boy, he was disturbed by the sight of children being forced to work instead of attending school. While many people considered child labour an unavoidable consequence of poverty, Kailash believed that every child deserved an opportunity to learn, grow and enjoy their childhood.",
      "After completing his education as an electrical engineer, he made a life-changing decision to dedicate himself to protecting children's rights. In 1980, he founded Bachpan Bachao Andolan, an organisation committed to rescuing children from forced labour, exploitation and trafficking. His work involved challenging powerful systems that benefited from child labour and helping children return to education and safer environments.",
      "His journey was not easy. Fighting child exploitation meant confronting deeply rooted social and economic problems. Nevertheless, he continued his efforts through rescue operations, awareness campaigns and advocacy for stronger child protection measures. His work helped bring international attention to the issue of child labour and the importance of children's right to education.",
      "In 2014, Kailash Satyarthi received the Nobel Peace Prize, which he shared with Malala Yousafzai, in recognition of their efforts to promote children's rights and education.",
      "Kailash's story challenges the belief that children must sacrifice their education and childhood because of poverty or difficult circumstances. He reminds us that every child deserves dignity, freedom and the opportunity to build their own future.",
      "His journey teaches us that standing up for those who cannot always stand up for themselves is one of the most meaningful ways to create change.",
    ],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
