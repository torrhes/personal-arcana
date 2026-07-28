import type { ArcanumId } from '../lib/arcanum';

export type Locale = 'pt' | 'en';
export type DetailGroup = { label: string; items: string[] };
export type Copy = {
  name: string;
  keywords: string;
  intro: string;
  context: string;
  profile: DetailGroup[];
  cautions: DetailGroup[];
};
export type Arcanum = {
  id: ArcanumId;
  number: string;
  symbol: string;
  image: string;
  pt: Copy;
  en: Copy;
};

export const arcana: Arcanum[] = [
  {
    id: 1,
    number: '1',
    symbol: '☿',
    image: '../dist/assets/img/01.png',
    pt: {
      name: 'O MAGO',
      keywords: 'Intercâmbio e Comunicabilidade',
      intro:
        'Intercâmbio e Comunicabilidade O Mago é o Arcano Maior número I e simboliza o poder de transformar potencial em ação concreta, reunindo talento, iniciativa, comunicação e domínio. Ele traz a mensagem de que seus talentos e seus próprios dons são as chaves para o seu sucesso em qualquer situação. É amplamente percebido pela sua habilidade em navegar pelas situações sociais, podendo ser traduzido como carisma.',
      context:
        'Acontecimento marcante a nível psicológico por volta de 1 ano de idade.',
      profile: [
        {
          label: 'Comunicação e Expressão',
          items: [
            'Habilidade comunicativa em larga escala; brinca com as palavras; gosto aguçado pela leitura e escrita.'
          ]
        },
        {
          label: 'Personalidade Dinâmica',
          items: [
            'Astúcia e dinamismo; versatilidade e poder de ação; capacidade de se adaptar a tudo (natureza mimética); desdobra-se em tudo que faz.'
          ]
        },
        {
          label: 'Mentalidade',
          items: [
            'Mente agitada e curiosa; racionalismo que tende a suprimir a emoção; busca funcionalidade das coisas; aprende tudo com rapidez.'
          ]
        },
        {
          label: 'Comportamento',
          items: [
            'Natureza pueril e jovial; gosto por novidades; inquietação; quer fazer tudo ao mesmo tempo; vive o agora, sem preocupações excessivas com o futuro.'
          ]
        },
        {
          label: 'Relações',
          items: [
            'Mediador(a) nas situações; às vezes individualista; pode parecer inconveniente aos outros; precisa estar perto de pessoas jovens.'
          ]
        },
        {
          label: 'Atividades',
          items: [
            'Habilidades manuais; empreendedor(a); desloca-se com frequência; capacidade de sair criativamente das situações.'
          ]
        }
      ],
      cautions: [
        {
          label: 'Cuidado com',
          items: [
            'Mentira (sua ou dos outros); dispersão de tempo e talentos; suprimir emoções pelo excesso de racionalismo.'
          ]
        },
        {
          label: 'Organização',
          items: ['Organize-se em seus documentos, papéis e objetos pessoais.']
        },
        {
          label: 'Saúde',
          items: [
            'Atenção ao sistema nervoso, circulação, aparelho fonador e respiratório.'
          ]
        },
        {
          label: 'Desafios',
          items: [
            'Dúvidas acerca da própria capacidade; necessidade de estabelecer uma base de valores sólida.'
          ]
        },
        {
          label: 'Pontos Fortes',
          items: [
            'Presença de espírito; originalidade e autenticidade; eficácia nas tarefas; impulsivo(a) e bem-humorado(a).'
          ]
        }
      ]
    },
    en: {
      name: 'THE MAGICIAN',
      keywords: 'Exchange and Communicability',
      intro:
        'Exchange and Communicability The Magician is Major Arcana number I and symbolizes the power to transform potential into concrete action, bringing together talent, initiative, communication, and mastery. He brings the message that your talents and gifts are the keys to your success in any situation. He is widely perceived for his ability to navigate social situations, which can be translated as charisma.',
      context: 'Significant psychological event around 1 year of age.',
      profile: [
        {
          label: 'Communication and Expression',
          items: [
            'Large-scale communicative ability; plays with words; keen taste for reading and writing.'
          ]
        },
        {
          label: 'Dynamic Personality',
          items: [
            'Cunning and dynamism; versatility and power of action; ability to adapt to everything (mimetic nature); multiplies in everything they do.'
          ]
        },
        {
          label: 'Mindset',
          items: [
            'Agitated and curious mind; rationalism that tends to suppress emotion; seeks functionality in things; learns everything quickly.'
          ]
        },
        {
          label: 'Behavior',
          items: [
            'Childlike and jovial nature; taste for novelty; restlessness; wants to do everything at once; lives in the now, without excessive future worries.'
          ]
        },
        {
          label: 'Relationships',
          items: [
            'Mediator in situations; sometimes individualistic; may seem inconvenient to others; needs to be around young people.'
          ]
        },
        {
          label: 'Activities',
          items: [
            'Manual skills; entrepreneurial; moves around frequently; ability to creatively get out of situations.'
          ]
        }
      ],
      cautions: [
        {
          label: 'Beware of',
          items: [
            "Lies (yours or others'); dispersion of time and talents; suppressing emotions through excessive rationalism."
          ]
        },
        {
          label: 'Organization',
          items: ['Organize your documents, papers, and personal objects.']
        },
        {
          label: 'Health',
          items: [
            'Attention to the nervous system, circulation, speech, and respiratory system.'
          ]
        },
        {
          label: 'Challenges',
          items: [
            'Doubts about your own capacity; need to establish a solid value base.'
          ]
        },
        {
          label: 'Strengths',
          items: [
            'Presence of mind; originality and authenticity; effectiveness in tasks; impulsive and good-humored.'
          ]
        }
      ]
    }
  },
  {
    id: 2,
    number: '2',
    symbol: '☾',
    image: '../dist/assets/img/02.png',
    pt: {
      name: 'A SACERDOTISA',
      keywords: 'Compreensão e Serenidade',
      intro:
        'Compreensão e Serenidade A Sacerdotisa representa o acúmulo máximo da sabedoria em nossa polaridade feminina. Ela simboliza uma figura materna, grande detentora de conhecimento, mas que precisa protegê-lo de influências. Não é uma carta de ação ou de movimento — é uma parada obrigatória, onde é preciso refletir. É um lembrete de que não temos como saber de tudo acerca de uma situação.',
      context: 'Acontecimento importante por volta de 2 anos de idade.',
      profile: [
        {
          label: 'Natureza Interior',
          items: [
            'Espírito meditativo; intuição aguçada; silêncio e observação; melancolia; reservas.'
          ]
        },
        {
          label: 'Relações',
          items: [
            'Vê na mãe sua bússola pessoal; dependência emocional; busca do par ideal; apega-se demais aos outros; muito solicitado(a); atenção à família.'
          ]
        },
        {
          label: 'Comportamento',
          items: [
            'Natureza caseira; cuidado e zelo; timidez ou inibição; cede demais; assume o cuidado de alguém próximo.'
          ]
        },
        {
          label: 'Interesses',
          items: [
            'Interesse pela educação; gosto pela leitura; servir é uma de suas funções primordiais.'
          ]
        }
      ],
      cautions: [
        {
          label: 'Aspectos a Trabalhar',
          items: [
            'Vença a passividade e o conformismo; desenvolva mais força de vontade; não se reprima emocionalmente; não se feche em si mesmo(a); supere-se.'
          ]
        },
        {
          label: 'Organização',
          items: [
            'Organize seus papéis; vire a página de seu passado; não deixe para amanhã o que pode fazer hoje.'
          ]
        },
        {
          label: 'Economia',
          items: ['Economia e moderação; não desperdice tempo com futilidades.']
        },
        {
          label: 'Autoconfiança',
          items: [
            'Não desconsidere seu conhecimento; mantenha-se firme em suas metas.'
          ]
        },
        {
          label: 'Saúde',
          items: [
            'Atenção ao aparelho digestivo, bexiga, olhos, sistema celular e líquidos do corpo.'
          ]
        },
        {
          label: 'Comportamento',
          items: [
            'Pode contradizer-se com facilidade; evite comentários maliciosos; seja mais ambicioso(a); trabalhe a acomodação.'
          ]
        }
      ]
    },
    en: {
      name: 'THE HIGH PRIESTESS',
      keywords: 'Understanding and Serenity',
      intro:
        'Understanding and Serenity The High Priestess represents the maximum accumulation of wisdom in our feminine polarity. She symbolizes a maternal figure, a great holder of knowledge, who needs to protect it from influences. She is not a card of action or movement — she is a mandatory stop, where reflection is needed. She is a reminder that we cannot know everything about a situation.',
      context: 'Important event around 2 years of age.',
      profile: [
        {
          label: 'Inner Nature',
          items: [
            'Meditative spirit; sharp intuition; silence and observation; melancholy; reserves.'
          ]
        },
        {
          label: 'Relationships',
          items: [
            'Sees the mother as a personal compass; emotional dependence; search for the ideal partner; attaches too much to others; much sought after; attention to family.'
          ]
        },
        {
          label: 'Behavior',
          items: [
            'Homebound nature; care and zeal; shyness or inhibition; gives in too much; takes on the care of someone close.'
          ]
        },
        {
          label: 'Interests',
          items: [
            'Interest in education; love for reading; serving as one of their primary functions.'
          ]
        }
      ],
      cautions: [
        {
          label: 'Aspects to Work On',
          items: [
            "Overcome passivity and conformism; develop more willpower; don't repress emotions; don't close yourself off; surpass yourself."
          ]
        },
        {
          label: 'Organization',
          items: [
            "Organize your papers; turn the page on your past; don't put off until tomorrow what you can do today."
          ]
        },
        {
          label: 'Finances',
          items: ["Economy and moderation; don't waste time on trivialities."]
        },
        {
          label: 'Self-confidence',
          items: ["Don't disregard your knowledge; stay firm in your goals."]
        },
        {
          label: 'Health',
          items: [
            'Attention to the digestive system, bladder, eyes, cellular system, and body fluids.'
          ]
        },
        {
          label: 'Behavior',
          items: [
            'Can contradict yourself easily; avoid malicious comments; be more ambitious; work on accommodation.'
          ]
        }
      ]
    }
  },
  {
    id: 3,
    number: '3',
    symbol: '♀',
    image: '../dist/assets/img/03.png',
    pt: {
      name: 'A IMPERATRIZ',
      keywords: 'Beleza e Criação',
      intro:
        'Beleza e Criação A Imperatriz é o Arcano Maior III e simboliza abundância, fertilidade, criatividade e cuidado. Ela incorpora a força da natureza e produz vida. Costuma indicar o momento em que algo plantado está pronto para florescer. Representa fertilidade, criação, intuição e domínio sobre os instintos básicos.',
      context:
        'Acontecimento importante a nível psicológico por volta de 3 anos de idade.',
      profile: [
        {
          label: 'Natureza Emocional',
          items: [
            'Força emocional; romantismo; alegria de viver; embevecimento; sensualidade; natureza envolvente e festiva.'
          ]
        },
        {
          label: 'Criatividade',
          items: [
            'Capacidade de gerar muitos projetos e ideias; fertilidade; idealismo; espontaneidade.'
          ]
        },
        {
          label: 'Estética',
          items: [
            'Senso estético apurado; gosta de decorar e embelezar ambientes; atração por cores alegres e artigos finos/de alta qualidade.'
          ]
        },
        {
          label: 'Comportamento',
          items: [
            'Simpatia; natureza agradável; aprecia namorar e viver momentos afetivos intensamente; quer se impor socialmente; aprecia estar à frente dos projetos.'
          ]
        },
        {
          label: 'Relações',
          items: [
            'Percebe a mãe como símbolo de alegria e liberdade; atrai os outros para si; exigente nas relações; luta pelos sonhos; sedução.'
          ]
        },
        {
          label: 'Feminilidade',
          items: [
            'Valorização do feminino; para a mulher, a gravidez é algo fundamental; para o homem, ter um filho é uma glória.'
          ]
        }
      ],
      cautions: [
        {
          label: 'Cuidado com',
          items: [
            'Narcisismo; ciúmes; infidelidade; inconstância e volubilidade; superficialidade; não espere que o que quer venha sempre fácil demais.'
          ]
        },
        {
          label: 'Gastos',
          items: ['Muitos gastos pessoais; progressos materiais; indulgência.']
        },
        {
          label: 'Relações',
          items: [
            'Evite chantagens afetivas; pode atrair competição de pessoas do mesmo sexo.'
          ]
        },
        {
          label: 'Comportamento',
          items: [
            'Falta-lhe bom senso às vezes; libertação de conceitos; vença a superficialidade.'
          ]
        },
        {
          label: 'Saúde',
          items: [
            'Regência sobre gônadas, pele, garganta, glicose e vitaminas; expressão corporal.'
          ]
        },
        {
          label: 'Pontos Fortes',
          items: [
            'Vitalidade e atividade; riqueza interior; motivação pessoal; o Amor é a base de tudo.'
          ]
        }
      ]
    },
    en: {
      name: 'THE EMPRESS',
      keywords: 'Beauty and Creation',
      intro:
        'Beauty and Creation The Empress is Major Arcana III and symbolizes abundance, fertility, creativity, and care. She embodies the force of nature and produces life. She often indicates the moment when something planted is ready to bloom. Represents fertility, creation, intuition, and mastery over basic instincts.',
      context: 'Important psychological event around 3 years of age.',
      profile: [
        {
          label: 'Emotional Nature',
          items: [
            'Emotional strength; romanticism; joy of living; enchantment; sensuality; engaging and festive nature.'
          ]
        },
        {
          label: 'Creativity',
          items: [
            'Capacity to generate many projects and ideas; fertility; idealism; spontaneity.'
          ]
        },
        {
          label: 'Aesthetics',
          items: [
            'Refined aesthetic sense; enjoys decorating and beautifying environments; attraction to cheerful colors and fine/high-quality items.'
          ]
        },
        {
          label: 'Behavior',
          items: [
            'Sympathy; pleasant nature; enjoys dating and living emotional moments intensely; wants to impose herself socially; enjoys being ahead of projects.'
          ]
        },
        {
          label: 'Relationships',
          items: [
            'Perceives the mother as a symbol of joy and freedom; attracts others to herself; demanding in relationships; fights for dreams; seduction.'
          ]
        },
        {
          label: 'Femininity',
          items: [
            'Values the feminine; for women, pregnancy is fundamental; for men, having a child is a glory.'
          ]
        }
      ],
      cautions: [
        {
          label: 'Beware of',
          items: [
            "Narcissism; jealousy; infidelity; inconstancy and fickleness; superficiality; don't expect what you want to come too easily."
          ]
        },
        {
          label: 'Expenses',
          items: ['Many personal expenses; material progress; indulgence.']
        },
        {
          label: 'Relationships',
          items: [
            'Avoid emotional blackmail; may attract competition from people of the same sex.'
          ]
        },
        {
          label: 'Behavior',
          items: [
            'Sometimes lacks common sense; liberation from concepts; overcome superficiality.'
          ]
        },
        {
          label: 'Health',
          items: [
            'Governs gonads, skin, throat, glucose, and vitamins; body expression.'
          ]
        },
        {
          label: 'Strengths',
          items: [
            'Vitality and activity; inner richness; personal motivation; Love is the foundation of everything.'
          ]
        }
      ]
    }
  },
  {
    id: 4,
    number: '4',
    symbol: '♃',
    image: '../dist/assets/img/04.png',
    pt: {
      name: 'O IMPERADOR',
      keywords: 'Segurança e Estabilidade',
      intro:
        'Segurança e Estabilidade O Imperador representa a estrutura, a ordem, a clareza e a realidade. Ele encarna a força e faz as coisas se tornarem realidade. Representa o amadurecimento da vontade e a capacidade de assumir responsabilidades. Em uma leitura, sugere que você está prestes a alcançar seus objetivos ou está no caminho certo.',
      context:
        'Acontecimento importante que marca por volta de 4 anos de idade.',
      profile: [
        {
          label: 'Natureza e Personalidade',
          items: [
            'Autoridade; firmeza e controle; vontade imperiosa; determinação quando realmente quer algo; diligência e elaboração.'
          ]
        },
        {
          label: 'Relações',
          items: [
            'O pai exerceu forte influência (falta dele ou grande ligação); idealiza o sexo oposto; competitividade com figuras masculinas; protetor(a).'
          ]
        },
        {
          label: 'Trabalho e Finanças',
          items: [
            'Preocupação com dinheiro e recursos; produtividade profissional; luta para manter o patrimônio; administração; o dinheiro pode ser fonte de muito prazer ou muitos problemas.'
          ]
        },
        {
          label: 'Comportamento',
          items: [
            'Gosta de estabelecer a ordem; defende muito o que é seu; busca as coisas concretas; praticidade e concretização.'
          ]
        }
      ],
      cautions: [
        {
          label: 'Aspectos a Trabalhar',
          items: [
            'Vença a acomodação/inércia; trabalhe sua teimosia; vença a possessividade; não seja tão auto-suficiente; saiba ceder quando necessário.'
          ]
        },
        {
          label: 'Relacionamentos',
          items: [
            'Comprometimento e fidelidade; respeite a opinião do próximo.'
          ]
        },
        {
          label: 'Planejamento',
          items: [
            'Planejamento pessoal; invista em si mesmo(a); saiba que tudo tem seu devido lugar e momento; quebre a monotonia.'
          ]
        },
        {
          label: 'Equilíbrio',
          items: [
            'Não se exceda; o corpo tem primordial importância; entenda suas motivações emocionais; evite o formalismo.'
          ]
        },
        {
          label: 'Saúde',
          items: [
            'Atenção ao fígado, nervo ciático, intestino, sistema endócrino.'
          ]
        },
        {
          label: 'Pontos Fortes',
          items: [
            'Credibilidade; eficiência pessoal; empenho máximo; busca pela riqueza das coisas.'
          ]
        }
      ]
    },
    en: {
      name: 'THE EMPEROR',
      keywords: 'Security and Stability',
      intro:
        'Security and Stability The Emperor represents structure, order, clarity, and reality. He embodies strength and makes things become reality. Represents the maturation of will and the ability to take responsibility. In a reading, he suggests you are about to achieve your goals or are on the right path.',
      context: 'Important event marking around 4 years of age.',
      profile: [
        {
          label: 'Nature and Personality',
          items: [
            'Authority; firmness and control; imperious will; determination when they truly want something; diligence and elaboration.'
          ]
        },
        {
          label: 'Relationships',
          items: [
            'Father exerted strong influence (absence or strong bond); idealizes the opposite sex; competitiveness with male figures; protective.'
          ]
        },
        {
          label: 'Work and Finances',
          items: [
            'Concern with money and resources; professional productivity; struggle to maintain assets; administration; money can be a source of great pleasure or many problems.'
          ]
        },
        {
          label: 'Behavior',
          items: [
            'Likes to establish order; fiercely defends what is theirs; seeks concrete things; practicality and realization.'
          ]
        }
      ],
      cautions: [
        {
          label: 'Aspects to Work On',
          items: [
            "Overcome accommodation/inertia; work on stubbornness; overcome possessiveness; don't be so self-sufficient; learn to give in when necessary."
          ]
        },
        {
          label: 'Relationships',
          items: ["Commitment and fidelity; respect others' opinions."]
        },
        {
          label: 'Planning',
          items: [
            'Personal planning; invest in yourself; know that everything has its proper place and time; break the monotony.'
          ]
        },
        {
          label: 'Balance',
          items: [
            "Don't overdo it; the body has primordial importance; understand your emotional motivations; avoid formalism."
          ]
        },
        {
          label: 'Health',
          items: [
            'Attention to the liver, sciatic nerve, intestines, and endocrine system.'
          ]
        },
        {
          label: 'Strengths',
          items: [
            'Credibility; personal efficiency; maximum commitment; pursuit of the richness of things.'
          ]
        }
      ]
    }
  },
  {
    id: 5,
    number: '5',
    symbol: '♉',
    image: '../dist/assets/img/05.png',
    pt: {
      name: 'O PAPA',
      keywords: 'Moral e Cultura',
      intro: 'Moral e Cultura',
      context:
        'Acontecimento marcante a nível psicológico por volta de 5 anos de idade.',
      profile: [
        {
          label: 'Natureza Intelectual',
          items: [
            'Espírito filosófico e religioso; senso moral, ética e dever; questiona tudo e todos; interesse por assuntos ligados ao Universo e Deus.'
          ]
        },
        {
          label: 'Conhecimento',
          items: [
            'Ciência; gosta de ensinar tudo o que sabe; livros são uma paixão; aprecia estudar e debater assuntos de interesse.'
          ]
        },
        {
          label: 'Relacionamentos',
          items: [
            'Pai ou avô como instrutor; relacionamento afetivo com pessoa mais madura que instrua ou ensine; deseja estar em acordo com todos.'
          ]
        },
        {
          label: 'Comportamento',
          items: [
            'Seriedade; ideias e convicções fortes; aristocracia; respeito e postura; passa credibilidade.'
          ]
        }
      ],
      cautions: [
        {
          label: 'Cuidado com',
          items: [
            'Seguir dogmas ou doutrinas cegamente; formalismo; ansiedade; absolutismo.'
          ]
        },
        {
          label: 'Organização',
          items: [
            'Cuidado com papéis ou documentos; organize-se; administração de bens ou posses.'
          ]
        },
        {
          label: 'Autoconhecimento',
          items: [
            'Aprenda a ouvir a voz interior; cicatrize velhas feridas; coloque seus sonhos em prática.'
          ]
        },
        {
          label: 'Comunicação',
          items: [
            'Poder pela comunicação; dom de curar principalmente pelo VERBO; não revele seus planos aos outros.'
          ]
        },
        {
          label: 'Saúde',
          items: [
            'Atenção às coronárias, medula e circulação sanguínea; sintonia interior.'
          ]
        },
        {
          label: 'Pontos Fortes',
          items: [
            'Fé poderosa; sentimento histórico; supremacia intelectual; pragmatismo ou ceticismo equilibrado; empenho com amor em tudo.'
          ]
        }
      ]
    },
    en: {
      name: 'THE HIEROPHANT',
      keywords: 'Morality and Culture',
      intro: 'Morality and Culture',
      context: 'Significant psychological event around 5 years of age.',
      profile: [
        {
          label: 'Intellectual Nature',
          items: [
            'Philosophical and religious spirit; moral sense, ethics, and duty; questions everything and everyone; interest in matters related to the Universe and God.'
          ]
        },
        {
          label: 'Knowledge',
          items: [
            'Science; enjoys teaching everything they know; books are a passion; enjoys studying and debating topics of interest.'
          ]
        },
        {
          label: 'Relationships',
          items: [
            'Father or grandfather as instructor; affective relationship with more mature person who instructs or teaches; desires to be in agreement with everyone.'
          ]
        },
        {
          label: 'Behavior',
          items: [
            'Seriousness; strong ideas and convictions; aristocracy; respect and posture; conveys credibility.'
          ]
        }
      ],
      cautions: [
        {
          label: 'Beware of',
          items: [
            'Blindly following dogmas or doctrines; formalism; anxiety; absolutism.'
          ]
        },
        {
          label: 'Organization',
          items: [
            'Be careful with papers or documents; organize yourself; administration of assets or possessions.'
          ]
        },
        {
          label: 'Self-knowledge',
          items: [
            'Learn to listen to your inner voice; heal old wounds; put your dreams into practice.'
          ]
        },
        {
          label: 'Communication',
          items: [
            "Power through communication; gift of healing mainly through the WORD; don't reveal your plans to others."
          ]
        },
        {
          label: 'Health',
          items: [
            'Attention to coronary arteries, spinal cord, and blood circulation; inner harmony.'
          ]
        },
        {
          label: 'Strengths',
          items: [
            'Powerful faith; historical feeling; intellectual supremacy; balanced pragmatism or skepticism; commitment with love in everything.'
          ]
        }
      ]
    }
  },
  {
    id: 6,
    number: '6',
    symbol: '♊',
    image: '../dist/assets/img/06.png',
    pt: {
      name: 'OS ENAMORADOS',
      keywords: 'Escolha e Livre-Arbítrio',
      intro: 'Escolha e Livre-Arbítrio',
      context:
        'Acontecimento marcante a nível psicológico por volta de 6 anos de idade.',
      profile: [
        {
          label: 'Natureza Afetiva',
          items: [
            'Amor pelo amor; busca da realização afetiva e dependência emocional; faz da relação seu TUDO; carente afetivamente; romantismo; sofre por antecipação.'
          ]
        },
        {
          label: 'Personalidade',
          items: [
            'Sociabilidade e simpatia; generosidade; delicadeza e carinho; instabilidade de humor/temperamento; quer estar bem com todos.'
          ]
        },
        {
          label: 'Criatividade',
          items: [
            'Aprecia as artes (poesia, artesanato, moda, música); senso estético; idealismo e imaginação fértil; sonha com um mundo melhor.'
          ]
        },
        {
          label: 'Comportamento',
          items: [
            'Instinto protetor; aprecia festas/encontros em grupo; coloca o coração em tudo o que faz; positivo nas relações sociais/trabalho em equipe; cria amizades com facilidade.'
          ]
        }
      ],
      cautions: [
        {
          label: 'Desafios',
          items: [
            'Indecisão e dúvidas acerca da própria capacidade; pode titubear diante de desafios; escolher é difícil; cuidado com o dualismo.'
          ]
        },
        {
          label: 'Relações',
          items: [
            'Cuidado com chantagens emocionais; trabalhe a subserviência (saiba dizer NÃO); quer apaziguar brigas e conflitos; decepciona-se por esperar demais do outro.'
          ]
        },
        {
          label: 'Autoconhecimento',
          items: [
            'Vença as inibições frente ao seu potencial; deseja aprovação pessoal; precisa trabalhar a concentração.'
          ]
        },
        {
          label: 'Saúde',
          items: ['Cuide do coração, cabelos, unhas e gânglios em geral.']
        },
        {
          label: 'Pontos Fortes',
          items: [
            'Deseja ser compreendida à altura; sensibilidade aguçada; busca o belo e harmonioso à sua volta; generosidade.'
          ]
        },
        {
          label: 'Aspectos a Trabalhar',
          items: [
            'Cuidado com o conformismo; evite a instabilidade emocional; desejo de aprovação pessoal.'
          ]
        }
      ]
    },
    en: {
      name: 'THE LOVERS',
      keywords: 'Choice and Free Will',
      intro: 'Choice and Free Will',
      context: 'Significant psychological event around 6 years of age.',
      profile: [
        {
          label: 'Affective Nature',
          items: [
            "Love for love's sake; pursuit of emotional fulfillment and dependency; makes relationships their EVERYTHING; emotionally needy; romanticism; suffers in anticipation."
          ]
        },
        {
          label: 'Personality',
          items: [
            'Sociability and sympathy; generosity; delicacy and affection; mood/temperament instability; wants to be on good terms with everyone.'
          ]
        },
        {
          label: 'Creativity',
          items: [
            'Appreciates the arts (poetry, crafts, fashion, music); aesthetic sense; idealism and fertile imagination; dreams of a better world.'
          ]
        },
        {
          label: 'Behavior',
          items: [
            'Protective instinct; enjoys parties/group gatherings; puts heart into everything they do; positive in social relationships/teamwork; makes friends easily.'
          ]
        }
      ],
      cautions: [
        {
          label: 'Challenges',
          items: [
            'Indecision and doubts about own capacity; may hesitate before challenges; choosing is difficult; beware of dualism.'
          ]
        },
        {
          label: 'Relationships',
          items: [
            'Beware of emotional blackmail; work on subservience (learn to say NO); wants to pacify fights and conflicts; gets disappointed by expecting too much from others.'
          ]
        },
        {
          label: 'Self-knowledge',
          items: [
            'Overcome inhibitions regarding your potential; desires personal approval; needs to work on concentration.'
          ]
        },
        {
          label: 'Health',
          items: [
            'Take care of heart, hair, nails, and lymph nodes in general.'
          ]
        },
        {
          label: 'Strengths',
          items: [
            'Desires to be understood; sharp sensitivity; seeks beauty and harmony around; generosity.'
          ]
        },
        {
          label: 'Aspects to Work On',
          items: [
            'Beware of conformism; avoid emotional instability; desire for personal approval.'
          ]
        }
      ]
    }
  },
  {
    id: 7,
    number: '7',
    symbol: '☄',
    image: '../dist/assets/img/07.png',
    pt: {
      name: 'O CARRO',
      keywords: 'Superação, Direcionamento e Conquista',
      intro:
        'Superação, Direcionamento e Conquista O Carro é o Arcano que simboliza vitória, determinação, força de vontade e o domínio sobre as forças opostas da vida. Ele representa a capacidade de superar obstáculos e seguir em frente com foco, utilizando a razão para controlar os instintos e as emoções. É a carta do guerreiro que, através da disciplina e da autoconfiança, conquista aquilo que almeja, estabelecendo um caminho de sucesso e realização.',
      context:
        'Acontecimento marcante a nível psicológico por volta de 7 anos de idade.',
      profile: [
        {
          label: 'Determinação e Foco',
          items: [
            'Vontade inabalável e capacidade de manter o objetivo em vista; não desiste facilmente e luta pelo que quer.'
          ]
        },
        {
          label: 'Liderança e Controle',
          items: [
            'Habilidade natural para comandar e dirigir situações e pessoas; sabe equilibrar forças opostas (razão e emoção, passado e futuro).'
          ]
        },
        {
          label: 'Superação de Desafios',
          items: [
            'Enfrenta adversidades com coragem e agilidade, transformando obstáculos em degraus para o sucesso.'
          ]
        },
        {
          label: 'Mente Prática',
          items: [
            'Planeja com cuidado suas ações e age com objetividade, sendo racional e eficiente em suas decisões.'
          ]
        },
        {
          label: 'Autossuficiência',
          items: [
            'Confia plenamente em suas próprias capacidades e não depende excessivamente da aprovação alheia.'
          ]
        },
        {
          label: 'Ambição Saudável',
          items: [
            'Gosta de competir e de ser reconhecido por suas conquistas, sempre buscando novos horizontes e desafios.'
          ]
        }
      ],
      cautions: [
        {
          label: 'Cuidado com o Ego',
          items: [
            'O excesso de orgulho e arrogância pode cegar; nem sempre vencer sozinho é a melhor opção. Aprenda a valorizar a equipe.'
          ]
        },
        {
          label: 'Evite a Tirania',
          items: [
            'Controlar tudo e todos gera desgaste; saiba delegar e confiar no próximo.'
          ]
        },
        {
          label: 'Domínio da Agressividade',
          items: [
            'A impaciência e a agressividade podem atrapalhar suas conquistas; canalize essa energia de forma positiva.'
          ]
        },
        {
          label: 'Escute a Intuição',
          items: [
            'Não se deixe levar apenas pela razão e pela vontade própria; ouça também a sua voz interior.'
          ]
        },
        {
          label: 'Saúde',
          items: [
            'Atenção à cabeça, face, sistema nervoso e estômago (áreas do chacra frontal e plexo solar). O estresse pode ser um grande inimigo.'
          ]
        },
        {
          label: 'Equilíbrio',
          items: [
            'A vitória material não deve sufocar a vida afetiva e familiar; busque um caminho de mão dupla entre o sucesso exterior e a paz interior.'
          ]
        },
        {
          label: 'Impulsividade',
          items: [
            'Cuidado com decisões precipitadas, especialmente em relação a viagens ou mudanças bruscas. Planeje antes de agir.'
          ]
        }
      ]
    },
    en: {
      name: 'THE CHARIOT',
      keywords: 'Overcoming, Direction, and Conquest',
      intro:
        "Overcoming, Direction, and Conquest The Chariot is the Arcana that symbolizes victory, determination, willpower, and mastery over life's opposing forces. It represents the ability to overcome obstacles and move forward with focus, using reason to control instincts and emotions. It is the card of the warrior who, through discipline and self-confidence, conquers what they desire, establishing a path of success and fulfillment.",
      context: 'Significant psychological event around 7 years of age.',
      profile: [
        {
          label: 'Determination and Focus',
          items: [
            "Unwavering will and ability to keep the goal in sight; doesn't give up easily and fights for what they want."
          ]
        },
        {
          label: 'Leadership and Control',
          items: [
            'Natural ability to command and direct situations and people; knows how to balance opposing forces (reason and emotion, past and future).'
          ]
        },
        {
          label: 'Overcoming Challenges',
          items: [
            'Faces adversity with courage and agility, transforming obstacles into stepping stones to success.'
          ]
        },
        {
          label: 'Practical Mind',
          items: [
            'Carefully plans actions and acts with objectivity, being rational and efficient in decisions.'
          ]
        },
        {
          label: 'Self-sufficiency',
          items: [
            "Fully trusts their own abilities and doesn't depend excessively on others' approval."
          ]
        },
        {
          label: 'Healthy Ambition',
          items: [
            'Enjoys competing and being recognized for achievements, always seeking new horizons and challenges.'
          ]
        }
      ],
      cautions: [
        {
          label: 'Beware of Ego',
          items: [
            "Excessive pride and arrogance can blind; winning alone isn't always the best option. Learn to value the team."
          ]
        },
        {
          label: 'Avoid Tyranny',
          items: [
            'Controlling everything and everyone causes wear and tear; learn to delegate and trust others.'
          ]
        },
        {
          label: 'Manage Aggressiveness',
          items: [
            'Impatience and aggressiveness can hinder your conquests; channel this energy positively.'
          ]
        },
        {
          label: 'Listen to Intuition',
          items: [
            "Don't let yourself be carried away only by reason and will; also listen to your inner voice."
          ]
        },
        {
          label: 'Health',
          items: [
            'Attention to head, face, nervous system, and stomach (chakras of the brow and solar plexus). Stress can be a great enemy.'
          ]
        },
        {
          label: 'Balance',
          items: [
            "Material victory shouldn't suffocate emotional and family life; seek a two-way path between outer success and inner peace."
          ]
        },
        {
          label: 'Impulsiveness',
          items: [
            'Beware of rash decisions, especially regarding travel or abrupt changes. Plan before acting.'
          ]
        }
      ]
    }
  },
  {
    id: 8,
    number: '8',
    symbol: '⚖',
    image: '../dist/assets/img/08.png',
    pt: {
      name: 'A JUSTIÇA',
      keywords: 'Retidão e Equilíbrio',
      intro:
        'Retidão e Equilíbrio A Justiça fala do nosso senso de certo ou errado. Simboliza equilíbrio, verdade e responsabilidade. Como Arcano Pessoal, destaca a importância da racionalidade e do respeito às regras, sendo necessário evitar o excesso de rigidez. Representa equilíbrio, karma e escolhas éticas.',
      context:
        'Acontecimento marcante a nível psicológico por volta de 8 anos de idade.',
      profile: [
        {
          label: 'Natureza Ética',
          items: [
            'Senso de justiça apurado; princípio e honestidade; segue as leis e procura aplicá-las na prática; autoridade.'
          ]
        },
        {
          label: 'Personalidade',
          items: [
            'Magnitude e comportamento refinado; deseja obter máximo respeito dos outros; quer ser ouvido(a) e fazer valer sua vontade; confiança adquirida.'
          ]
        },
        {
          label: 'Relações',
          items: [
            'Desafios na relação a dois; conflitos de poder com figuras masculinas; sociabiliza-se escolhendo bem com quem se relacionar; mãe severa ou distante emocionalmente.'
          ]
        },
        {
          label: 'Trabalho',
          items: [
            'Produtividade; capacidade criativa a nível técnico; poder absoluto pelas palavras; assuntos burocráticos e legais são testes para você.'
          ]
        }
      ],
      cautions: [
        {
          label: 'Autocuidado',
          items: [
            'Dúvidas acerca da capacidade; muitas vezes dura demais consigo mesma; não seja tão severa consigo mesma; cuidado com a inflexibilidade; pune-se quando não consegue exatamente o que programou.'
          ]
        },
        {
          label: 'Relacionamentos',
          items: [
            'Cuidado com o autoritarismo; busque imparcialidade nas discussões.'
          ]
        },
        {
          label: 'Comportamento',
          items: [
            'Busca segurança máxima; instinto protetor e defesa de seu território; previdência; controle emocional.'
          ]
        },
        {
          label: 'Desafios',
          items: [
            'Cuidado com o conformismo; orgulho intelectual; falsa modéstia; temperamento encimesmado.'
          ]
        },
        {
          label: 'Saúde',
          items: [
            'Atenção aos rins e aparelho circulatório; o trabalho é a válvula de escape; receio de cometer enganos.'
          ]
        },
        {
          label: 'Pontos Fortes',
          items: [
            'Firmeza e controle; empenho máximo; maturidade adquirida a duras penas.'
          ]
        }
      ]
    },
    en: {
      name: 'STRENGTH',
      keywords: 'Righteousness and Balance',
      intro:
        'Righteousness and Balance Strength speaks of our sense of right and wrong. Symbolizes balance, truth, and responsibility. As a Personal Arcana, it highlights the importance of rationality and respect for rules, while avoiding excessive rigidity. Represents balance, karma, and ethical choices.',
      context: 'Significant psychological event around 8 years of age.',
      profile: [
        {
          label: 'Ethical Nature',
          items: [
            'Keen sense of justice; principle and honesty; follows laws and tries to apply them in practice; authority.'
          ]
        },
        {
          label: 'Personality',
          items: [
            'Magnitude and refined behavior; desires maximum respect from others; wants to be heard and have their will prevail; acquired confidence.'
          ]
        },
        {
          label: 'Relationships',
          items: [
            'Challenges in relationships; power conflicts with male figures; socializes by carefully choosing relationships; severe or emotionally distant mother.'
          ]
        },
        {
          label: 'Work',
          items: [
            'Productivity; creative ability at a technical level; absolute power through words; bureaucratic and legal matters are tests for you.'
          ]
        }
      ],
      cautions: [
        {
          label: 'Self-care',
          items: [
            "Doubts about ability; often too hard on themselves; don't be so severe with yourself; beware of inflexibility; punishes themselves when they don't achieve exactly what they planned."
          ]
        },
        {
          label: 'Relationships',
          items: [
            'Beware of authoritarianism; seek impartiality in discussions.'
          ]
        },
        {
          label: 'Behavior',
          items: [
            'Seeks maximum security; protective instinct and defense of territory; providence; emotional control.'
          ]
        },
        {
          label: 'Challenges',
          items: [
            'Beware of conformism; intellectual pride; false modesty; withdrawn temperament.'
          ]
        },
        {
          label: 'Health',
          items: [
            'Attention to kidneys and circulatory system; work is the escape valve; fear of making mistakes.'
          ]
        },
        {
          label: 'Strengths',
          items: [
            'Firmness and control; maximum commitment; hard-won maturity.'
          ]
        }
      ]
    }
  },
  {
    id: 9,
    number: '9',
    symbol: '♍',
    image: '../dist/assets/img/09.png',
    pt: {
      name: 'O EREMITA',
      keywords: 'Sabedoria Aplicada, Parcimônia e Auto-Respeito',
      intro:
        'Sabedoria Aplicada, Parcimônia e Auto-Respeito O Eremita é o símbolo da busca interior, da prudência e do conhecimento profundo que se alcança por meio da experiência. Representa a introspecção e o conhecimento, mas também fala de recolhimento interior. Simboliza uma procura pela verdade e pelo seu eu interior.',
      context:
        'Fase de maturação iniciada por volta de 9 anos: aprendeu as coisas cedo.',
      profile: [
        {
          label: 'Natureza Interior',
          items: [
            'Gosta de esclarecer todas as dúvidas; capacidade de orientar; espírito meditativo; introspecção.'
          ]
        },
        {
          label: 'Relações',
          items: [
            'Falta do pai (afetivamente) ou pai muito rígido; gosto afetivo por pessoas mais velhas/muito maduras; afeto por avô ou avó (vínculo afetivo forte); parte de sua missão é ajudar pessoas idosas.'
          ]
        },
        {
          label: 'Comportamento',
          items: [
            'Desejo de ficar sozinho diante de dificuldades; necessidade de morar sozinho ou não estar preso a nada; respeita as leis e princípios humanos; não seja turrão consigo mesmo.'
          ]
        },
        {
          label: 'Interesses',
          items: [
            'Interesse por história ou eventos passados; gosto por pedras (cristais), objetos antigos, relógios e souvenirs.'
          ]
        }
      ],
      cautions: [
        {
          label: 'Autoconhecimento',
          items: [
            'Respeite o tempo (tudo tem sua hora); não seja intransigente; evite o ceticismo/pragmatismo; não se limite em hipótese alguma.'
          ]
        },
        {
          label: 'Relacionamentos',
          items: [
            'Dificuldades com cursos e estudos no passado; consegue o que quer de pessoas bem mais velhas; seja solícita sempre.'
          ]
        },
        {
          label: 'Comportamento',
          items: [
            'Cuidado com a frieza e distanciamento; evite manias de querer resultados à sua maneira; não tente conseguir coisas através de "atalhos"; não se acomode.'
          ]
        },
        {
          label: 'Saúde',
          items: [
            'Cuidado com ossos, cabeça e aparelho digestivo (radicais livres); longevidade; fertilidade baixa.'
          ]
        },
        {
          label: 'Pontos Fortes',
          items: [
            'Devagar e sempre; ponderação e bom-senso; sua vida mudará materialmente para melhor principalmente depois dos 45 anos.'
          ]
        }
      ]
    },
    en: {
      name: 'THE HERMIT',
      keywords: 'Applied Wisdom, Frugality, and Self-Respect',
      intro:
        "Applied Wisdom, Frugality, and Self-Respect The Hermit is the symbol of inner search, prudence, and deep knowledge achieved through experience. Represents introspection and knowledge, but also speaks of inner withdrawal. Symbolizes a search for truth and one's inner self.",
      context:
        'Maturation phase initiated around 9 years: learned things early.',
      profile: [
        {
          label: 'Inner Nature',
          items: [
            'Likes to clarify all doubts; ability to guide; meditative spirit; introspection.'
          ]
        },
        {
          label: 'Relationships',
          items: [
            'Absence of father (emotionally) or very rigid father; affection for older/very mature people; affection for grandfather or grandmother (strong affective bond); part of their mission is to help elderly people.'
          ]
        },
        {
          label: 'Behavior',
          items: [
            "Desire to be alone in the face of difficulty; need to live alone or not be attached to anything; respects laws and human principles; don't be stubborn with yourself."
          ]
        },
        {
          label: 'Interests',
          items: [
            'Interest in history or past events; taste for stones (crystals), antique objects, watches, and souvenirs.'
          ]
        }
      ],
      cautions: [
        {
          label: 'Self-knowledge',
          items: [
            "Respect time (everything has its hour); don't be intransigent; avoid skepticism/pragmatism; don't limit yourself under any circumstances."
          ]
        },
        {
          label: 'Relationships',
          items: [
            'Difficulties with courses and studies in the past; gets what they want from much older people; always be helpful.'
          ]
        },
        {
          label: 'Behavior',
          items: [
            'Beware of coldness and distancing; avoid obsessions with wanting results your way; don\'t try to get things through "shortcuts"; don\'t settle.'
          ]
        },
        {
          label: 'Health',
          items: [
            'Care for bones, head, and digestive system (free radicals); longevity; low fertility.'
          ]
        },
        {
          label: 'Strengths',
          items: [
            'Slowly but surely; moderation and common sense; your life will improve materially mainly after 45 years.'
          ]
        }
      ]
    }
  },
  {
    id: 10,
    number: '10',
    symbol: '⊕',
    image: '../dist/assets/img/10.png',
    pt: {
      name: 'A RODA DA FORTUNA',
      keywords: 'Renovação e Ciclo',
      intro: 'Renovação e Ciclo',
      context:
        'Acontecimento importante a nível psicológico por volta de 10 anos.',
      profile: [
        {
          label: 'Natureza Intelectual',
          items: [
            'Aprende com rapidez; metódico(a) ou sistemático(a); mente mecanicista (lógica e prática); crítico(a) consigo mesmo(a).'
          ]
        },
        {
          label: 'Comportamento',
          items: [
            'Muda tudo a toda hora; insatisfação e inconformismo; interesses variados; desinteressa-se fácil; os outros não acompanham seu ritmo.'
          ]
        },
        {
          label: 'Interesses',
          items: [
            'Aprecia automóveis ou corridas; máquinas ou aparelhos; estimativas e estatística; amplia ao máximo o conhecimento.'
          ]
        },
        {
          label: 'Relações',
          items: [
            'Conhece um círculo grande de pessoas; imparcialidade; quer igualdade.'
          ]
        }
      ],
      cautions: [
        {
          label: 'Autocuidado',
          items: [
            'Cuidado com a instabilidade pessoal; muitos altos e baixos; dúvidas acerca da capacidade; mente agitada.'
          ]
        },
        {
          label: 'Comportamento',
          items: [
            'Não "ande em círculos" em suas atividades; evite o extremismo; não se feche em si mesmo(a); evite a intolerância.'
          ]
        },
        {
          label: 'Trabalho',
          items: [
            'Preocupação com seu destino profissional; esforço contínuo; quer globalizar (abraçar) todos os assuntos; faça as coisas uma de cada vez.'
          ]
        },
        {
          label: 'Saúde',
          items: [
            'Atenção a ouvidos, metabolismo, circulação e área neuromuscular; cuidado com o desgaste emocional.'
          ]
        },
        {
          label: 'Pontos Fortes',
          items: [
            'Habilidoso(a); atrai prosperidade quando despojado; eficácia; curiosidade; pensamentos criativos.'
          ]
        }
      ]
    },
    en: {
      name: 'THE WHEEL OF FORTUNE',
      keywords: 'Renewal and Cycle',
      intro: 'Renewal and Cycle',
      context: 'Important psychological event around 10 years.',
      profile: [
        {
          label: 'Intellectual Nature',
          items: [
            'Learns quickly; methodical or systematic; mechanistic mind (logical and practical); critical of oneself.'
          ]
        },
        {
          label: 'Behavior',
          items: [
            "Changes everything all the time; dissatisfaction and nonconformism; varied interests; loses interest easily; others can't keep up with their pace."
          ]
        },
        {
          label: 'Interests',
          items: [
            'Appreciates automobiles or racing; machines or devices; estimates and statistics; expands knowledge to the maximum.'
          ]
        },
        {
          label: 'Relationships',
          items: [
            'Knows a large circle of people; impartiality; wants equality.'
          ]
        }
      ],
      cautions: [
        {
          label: 'Self-care',
          items: [
            'Beware of personal instability; many ups and downs; doubts about ability; agitated mind.'
          ]
        },
        {
          label: 'Behavior',
          items: [
            'Don\'t "go in circles" in your activities; avoid extremism; don\'t close yourself off; avoid intolerance.'
          ]
        },
        {
          label: 'Work',
          items: [
            'Concern with professional destiny; continuous effort; wants to globalize (embrace) all subjects; do things one at a time.'
          ]
        },
        {
          label: 'Health',
          items: [
            'Attention to ears, metabolism, circulation, and neuromuscular area; beware of emotional wear.'
          ]
        },
        {
          label: 'Strengths',
          items: [
            'Skillful; attracts prosperity when detached; effectiveness; curiosity; creative thinking.'
          ]
        }
      ]
    }
  },
  {
    id: 11,
    number: '11',
    symbol: '♌',
    image: '../dist/assets/img/11.png',
    pt: {
      name: 'A FORÇA',
      keywords: 'Auto-Controle e Vontade Dirigida',
      intro:
        'Auto-Controle e Vontade Dirigida A Força fala sobre resiliência, paciência e domínio próprio. Representa o momento de lidar com situações desafiadoras. Traz mensagens positivas principalmente em relação ao equilíbrio e controle das emoções. Como Arcano Pessoal, indica uma pessoa que aprende a dominar as próprias emoções e desenvolver autocontrole, muitas vezes passando por situações que exigem essa aprendizagem.',
      context:
        'Aprendizado por volta de 11 anos: um fato que marca o psicológico.',
      profile: [
        {
          label: 'Personalidade',
          items: [
            'Vontade imperativa, objetivismo e energia; determinação para chegar onde quer; inteligência sobre os instintos; magnetismo pessoal; disposição física e coragem.'
          ]
        },
        {
          label: 'Comportamento',
          items: [
            'Inquietação mental e curiosidade por tudo; sinceridade e franqueza; não gosta de estar preso a regras ou dogmas; luta contra o poder e monopólio.'
          ]
        },
        {
          label: 'Relações',
          items: [
            'Detesta ser dirigido(a) ou liderado(a); sexualidade forte e atuante; não cobre de seu parceiro o que ele não pode dar; evite disputas.'
          ]
        },
        {
          label: 'Interesses',
          items: [
            'Habilidade com atividades de raciocínio rápido; desejo de fazer algo grandioso; quer viver coisas novas.'
          ]
        }
      ],
      cautions: [
        {
          label: 'Autocuidado',
          items: [
            'Cuidado com explosões de temperamento; impulsividade é inimiga do seu sucesso; não seja tão perfeccionista; ansiedade; não tente resultados a curto prazo.'
          ]
        },
        {
          label: 'Comportamento',
          items: [
            'Luta contra o EGO; não faça de sua vida um "cabo-de-guerra"; evite a competitividade; trabalhe sua teimosia.'
          ]
        },
        {
          label: 'Trabalho',
          items: [
            'Empenho em querer dar o melhor de si; expectativas permanentes quanto ao trabalho; administre o que tem sabiamente.'
          ]
        },
        {
          label: 'Saúde',
          items: [
            'Cuidado com área neuromuscular, gônadas, taxa de glicose, vida estressante; atividades como Yoga e Tai Chi são indicadas.'
          ]
        },
        {
          label: 'Pontos Fortes',
          items: [
            'Crescimento pessoal através da focalização de metas; colaboração; crie novas oportunidades para si.'
          ]
        }
      ]
    },
    en: {
      name: 'JUSTICE',
      keywords: 'Self-Control and Directed Will',
      intro:
        'Self-Control and Directed Will Justice speaks about resilience, patience, and self-mastery. Represents the moment to deal with challenging situations. Brings positive messages mainly regarding balance and emotional control. As a Personal Arcana, indicates a person who learns to master their own emotions and develop self-control, often going through situations that require this learning.',
      context: 'Learning around 11 years: an event that marks the psyche.',
      profile: [
        {
          label: 'Personality',
          items: [
            'Imperative will, objectivism, and energy; determination to get where they want; intelligence over instincts; personal magnetism; physical disposition and courage.'
          ]
        },
        {
          label: 'Behavior',
          items: [
            "Mental restlessness and curiosity about everything; sincerity and frankness; doesn't like being bound by rules or dogmas; fights against power and monopoly."
          ]
        },
        {
          label: 'Relationships',
          items: [
            "Hates being directed or led; strong and active sexuality; don't demand from your partner what they can't give; avoid disputes."
          ]
        },
        {
          label: 'Interests',
          items: [
            'Skill with fast-reasoning activities; desire to do something great; wants to experience new things.'
          ]
        }
      ],
      cautions: [
        {
          label: 'Self-care',
          items: [
            "Beware of temper outbursts; impulsiveness is the enemy of your success; don't be so perfectionist; anxiety; don't try for short-term results."
          ]
        },
        {
          label: 'Behavior',
          items: [
            'Fights against the EGO; don\'t make your life a "tug-of-war"; avoid competitiveness; work on your stubbornness.'
          ]
        },
        {
          label: 'Work',
          items: [
            'Commitment to giving your best; permanent expectations regarding work; manage what you have wisely.'
          ]
        },
        {
          label: 'Health',
          items: [
            'Care for neuromuscular area, gonads, glucose levels, stressful life; activities like Yoga and Tai Chi are recommended.'
          ]
        },
        {
          label: 'Strengths',
          items: [
            'Personal growth through goal focusing; collaboration; create new opportunities for yourself.'
          ]
        }
      ]
    }
  },
  {
    id: 12,
    number: '12',
    symbol: '♆',
    image: '../dist/assets/img/12.png',
    pt: {
      name: 'O PENDURADO',
      keywords: 'Sacrifício e Abnegação',
      intro:
        'Sacrifício e Abnegação O Pendurado representa rendição consciente, mudança de perspectiva e sacrifício transformador. Sua postura de cabeça para baixo não é um acidente ou punição, mas uma nova visão para encarar a vida. Indica um estado de suspensão que pode evocar sentimentos de aprisionamento, mas que na verdade convida a uma profunda reflexão.',
      context:
        'Acontecimento marcante a nível psicológico por volta de 12 anos.',
      profile: [
        {
          label: 'Natureza Interior',
          items: [
            'Espírito dedicado; intuição aguçada; reflexão e compreensão; espiritualismo intenso; busca interior ou pelo transcendental.'
          ]
        },
        {
          label: 'Relações',
          items: [
            'Muito carente emocionalmente; carinho e cuidado; sensibilidade quanto à dor do outro; presa emocionalmente ao passado; ligada à família ou raízes.'
          ]
        },
        {
          label: 'Comportamento',
          items: [
            'Insatisfação com as coisas; renúncias pessoais; desapego material; doa-se muito e perde energia; sensibilidade; timidez; aceitação.'
          ]
        },
        {
          label: 'Interesses',
          items: [
            'Êxtase através de experiências espirituais; caridade e doação; compaixão por pessoas carentes, desprotegidas ou animais abandonados.'
          ]
        }
      ],
      cautions: [
        {
          label: 'Autocuidado',
          items: [
            'Não se deixe escravizar pelos outros; cuidado com complexo de vítima; não se martirize; evite a acomodação; não espere as coisas acontecerem — vá à luta.'
          ]
        },
        {
          label: 'Relacionamentos',
          items: [
            'Não faça do parceiro seu DEUS ou HERÓI; cuidado com dependência emocional; medo dos infortúnios ou fatalidade.'
          ]
        },
        {
          label: 'Comportamento',
          items: [
            'Precisa superar seus limites pessoais; seja mais prático(a); realista e objetiva; produza criando; não se apegue a nada (risco de perder).'
          ]
        },
        {
          label: 'Saúde',
          items: [
            'Debilidade orgânica; atenção às pernas, sistema imunológico, pulmões, circulação, ovários.'
          ]
        },
        {
          label: 'Pontos Fortes',
          items: [
            'Oportunidade de superar karmas negativos; vê as coisas por outro ângulo; redenção; saiba ajudar quem se ajuda.'
          ]
        }
      ]
    },
    en: {
      name: 'THE HANGED MAN',
      keywords: 'Sacrifice and Selflessness',
      intro:
        'Sacrifice and Selflessness The Hanged Man represents conscious surrender, change of perspective, and transformative sacrifice. His upside-down posture is not an accident or punishment, but a new way of seeing life. Indicates a state of suspension that may evoke feelings of imprisonment, but actually invites deep reflection.',
      context: 'Significant psychological event around 12 years.',
      profile: [
        {
          label: 'Inner Nature',
          items: [
            'Dedicated spirit; sharp intuition; reflection and understanding; intense spiritualism; inner search for the transcendental.'
          ]
        },
        {
          label: 'Relationships',
          items: [
            "Very emotionally needy; affection and care; sensitivity to others' pain; emotionally tied to the past; connected to family or roots."
          ]
        },
        {
          label: 'Behavior',
          items: [
            'Dissatisfaction with things; personal renunciations; material detachment; gives too much and loses energy; sensitivity; shyness; acceptance.'
          ]
        },
        {
          label: 'Interests',
          items: [
            'Ecstasy through spiritual experiences; charity and donation; compassion for needy, unprotected people or abandoned animals.'
          ]
        }
      ],
      cautions: [
        {
          label: 'Self-care',
          items: [
            "Don't let yourself be enslaved by others; beware of victim complex; don't martyr yourself; avoid accommodation; don't wait for things to happen — go fight."
          ]
        },
        {
          label: 'Relationships',
          items: [
            "Don't make your partner your GOD or HERO; beware of emotional dependence; fear of misfortunes or fatality."
          ]
        },
        {
          label: 'Behavior',
          items: [
            "Need to overcome personal limits; be more practical; realistic and objective; produce by creating; don't cling to anything (risk of losing)."
          ]
        },
        {
          label: 'Health',
          items: [
            'Organic debility; attention to legs, immune system, lungs, circulation, ovaries.'
          ]
        },
        {
          label: 'Strengths',
          items: [
            'Opportunity to overcome negative karmas; sees things from another angle; redemption; know how to help those who help themselves.'
          ]
        }
      ]
    }
  },
  {
    id: 13,
    number: '13',
    symbol: '♏',
    image: '../dist/assets/img/13.png',
    pt: {
      name: 'A MORTE',
      keywords: 'Renascimento Pessoal e Desapego Material',
      intro:
        'Renascimento Pessoal e Desapego Material A Morte, também conhecida como o Arcano sem Nome, simboliza transformação profunda, encerramentos e renascimento. Está associada ao signo de Escorpião, indicando que transformações profundas podem estar em jogo. Quando duas pessoas estão bem, esta carta indica também o desejo profundo e a intensidade da relação, que vai além das aparências.',
      context:
        'Acontecimento marcante a nível psicológico por volta de 13 anos.',
      profile: [
        {
          label: 'Natureza Interior',
          items: [
            'Muito trabalho no plano físico — nada é muito fácil; entende a dor do outro; humildade não é humilhar-se; fidelidade aos princípios de Vida.'
          ]
        },
        {
          label: 'Comportamento',
          items: [
            'Desafios através das constantes mudanças; planejamento e observação são alavancas para o sucesso; preserva o máximo o que tem; delicadeza e zelo.'
          ]
        },
        {
          label: 'Relações',
          items: [
            'Falta de um dos pais afetivamente; medo de perder entes queridos; dificuldade de impor limites; não deixe que os outros determinem sua Vida.'
          ]
        },
        {
          label: 'Interesses',
          items: [
            'Atração por assuntos ligados à morte e reencarnação; mexer com a terra, plantando; trabalho como referencial.'
          ]
        }
      ],
      cautions: [
        {
          label: 'Autocuidado',
          items: [
            'Lute contra a inércia/preguiça; trabalhe sua inibição; vença fantasmas do passado; não lamente as perdas; não sofra por antecipação.'
          ]
        },
        {
          label: 'Relações',
          items: [
            'Cuidado com subserviência — saiba dizer NÃO; não se machuque afetivamente esperando do outro toda compreensão; humildade.'
          ]
        },
        {
          label: 'Comportamento',
          items: [
            'Renuncie o que não faz mais sentido; seja constante no que faz; leve até o final o que começou; aja com firmeza.'
          ]
        },
        {
          label: 'Saúde',
          items: [
            'Atenção a ossos, dentes, sistema imunológico e endócrino; vença depressões trabalhando no que gosta; sua terapia é a ocupacional.'
          ]
        },
        {
          label: 'Pontos Fortes',
          items: [
            'Você determina as mudanças; nada é definitivo; escolha cuidadosamente suas atividades; viva intensamente o AGORA.'
          ]
        }
      ]
    },
    en: {
      name: 'DEATH',
      keywords: 'Personal Rebirth and Material Detachment',
      intro:
        'Personal Rebirth and Material Detachment Death, also known as the Nameless Arcana, symbolizes deep transformation, endings, and rebirth. Associated with the sign of Scorpio, indicating that profound transformations may be at play. When two people are in a good place, this card also indicates deep desire and intensity in the relationship, which goes beyond appearances.',
      context: 'Significant psychological event around 13 years.',
      profile: [
        {
          label: 'Inner Nature',
          items: [
            "Much work on the physical plane — nothing comes too easily; understands others' pain; humility is not humiliation; fidelity to life principles."
          ]
        },
        {
          label: 'Behavior',
          items: [
            'Challenges through constant changes; planning and observation are levers for success; preserves what they have as much as possible; delicacy and care.'
          ]
        },
        {
          label: 'Relationships',
          items: [
            "Absence of one parent emotionally; fear of losing loved ones; difficulty setting boundaries; don't let others determine your life."
          ]
        },
        {
          label: 'Interests',
          items: [
            'Attraction to matters related to death and reincarnation; working with the earth, planting; work as a reference point.'
          ]
        }
      ],
      cautions: [
        {
          label: 'Self-care',
          items: [
            "Fight against inertia/laziness; work on your inhibitions; overcome ghosts of the past; don't mourn losses; don't suffer in anticipation."
          ]
        },
        {
          label: 'Relationships',
          items: [
            "Beware of subservience — learn to say NO; don't hurt yourself affectively by expecting full understanding from others; humility."
          ]
        },
        {
          label: 'Behavior',
          items: [
            'Renounce what no longer makes sense; be constant in what you do; see things through to the end; act with firmness.'
          ]
        },
        {
          label: 'Health',
          items: [
            'Attention to bones, teeth, immune and endocrine systems; overcome depression by working on what you love; your therapy is occupational.'
          ]
        },
        {
          label: 'Strengths',
          items: [
            'You determine the changes; nothing is definitive; carefully choose your activities; live the NOW intensely.'
          ]
        }
      ]
    }
  },
  {
    id: 14,
    number: '14',
    symbol: '♐',
    image: '../dist/assets/img/14.png',
    pt: {
      name: 'A TEMPERANÇA',
      keywords: 'Alquimia e Auto-Transformação',
      intro:
        'Alquimia e Auto-Transformação A Temperança representa equilíbrio, harmonia e transformação alquímica das energias. Seus significados principais são o equilíbrio, a paciência e a moderação, mostrando que você consegue ter progresso. Simboliza comedimento, moderação e meticulosidade em relação a praticamente tudo na vida.',
      context:
        'Acontecimento marcante a nível psicológico por volta de 14 anos.',
      profile: [
        {
          label: 'Natureza Intelectual',
          items: [
            'Espírito indagador; ciência e tecnologia podem atrair; mente aguçada; sintonizado com tendências mundiais; inventividade.'
          ]
        },
        {
          label: 'Comportamento',
          items: [
            'Moderação e ponderação; motivação pessoal; inconformismo; transforma os ambientes; luta pela liberdade; quer alçar voo e atingir o alto.'
          ]
        },
        {
          label: 'Relações',
          items: [
            'Amigo(a) e participativo(a); relações afetivas bem-sucedidas baseadas na amizade mútua; quer agradar a todos; cooperativismo.'
          ]
        },
        {
          label: 'Interesses',
          items: [
            'Sensibilidade a sons; apreciador de boa música; funcionalidade; poder de cura pelas mãos (Reiki, Cristais, Passes Magnéticos).'
          ]
        }
      ],
      cautions: [
        {
          label: 'Autocuidado',
          items: [
            'Trabalhe sua parte emocional e conflitos; sempre precisa esperar; não pode estar preso a dogmas ou doutrinas.'
          ]
        },
        {
          label: 'Saúde',
          items: [
            'Atenção à área neurológica, muscular, glândulas, próstata, cabeça e pressão; a saúde pode ser muito testada.'
          ]
        },
        {
          label: 'Comportamento',
          items: [
            'Teimosia em relação às suas ideias; deseja superar-se nas tarefas; incondicionalidade; cuidado com a intolerância.'
          ]
        },
        {
          label: 'Responsabilidades',
          items: [
            'Pode cuidar ou assumir responsabilidade de alguém doente na família; confronto de ideias.'
          ]
        },
        {
          label: 'Pontos Fortes',
          items: [
            'Segue sua cabeça e é seu líder; apartidário; observação; estabeleça metas claras.'
          ]
        }
      ]
    },
    en: {
      name: 'TEMPERANCE',
      keywords: 'Alchemy and Self-Transformation',
      intro:
        'Alchemy and Self-Transformation Temperance represents balance, harmony, and alchemical transformation of energies. Its main meanings are balance, patience, and moderation, showing that you can make progress. Symbolizes restraint, moderation, and meticulousness regarding practically everything in life.',
      context: 'Significant psychological event around 14 years.',
      profile: [
        {
          label: 'Intellectual Nature',
          items: [
            'Inquiring spirit; science and technology may attract; sharp mind; tuned to world trends; inventiveness.'
          ]
        },
        {
          label: 'Behavior',
          items: [
            'Moderation and prudence; personal motivation; nonconformism; transforms environments; fights for freedom; wants to take flight and reach heights.'
          ]
        },
        {
          label: 'Relationships',
          items: [
            'Friendly and participative; successful affective relationships based on mutual friendship; wants to please everyone; cooperativism.'
          ]
        },
        {
          label: 'Interests',
          items: [
            'Sensitivity to sounds; appreciates good music; functionality; healing power through hands (Reiki, Crystals, Magnetic Passes).'
          ]
        }
      ],
      cautions: [
        {
          label: 'Self-care',
          items: [
            'Work on your emotional part and conflicts; always needs to wait; cannot be bound by dogmas or doctrines.'
          ]
        },
        {
          label: 'Health',
          items: [
            'Attention to neurological area, muscles, glands, prostate, head, and blood pressure; health may be greatly tested.'
          ]
        },
        {
          label: 'Behavior',
          items: [
            'Stubbornness regarding your ideas; desires to surpass yourself in tasks; unconditionality; beware of intolerance.'
          ]
        },
        {
          label: 'Responsibilities',
          items: [
            'May care for or take responsibility for a sick family member; confrontation of ideas.'
          ]
        },
        {
          label: 'Strengths',
          items: [
            'Follows own head and is their own leader; non-partisan; observation; set clear goals.'
          ]
        }
      ]
    }
  },
  {
    id: 15,
    number: '15',
    symbol: '♑',
    image: '../dist/assets/img/15.png',
    pt: {
      name: 'O DIABO',
      keywords: 'Domínio e Poder',
      intro:
        'Domínio e Poder O Diabo tem a ver com nossos instintos: luxúria, desejos, ambições, bens materiais e sexo. É uma carta de dualidade. Representa provas espirituais, ilusões do ego e armadilhas do caminho — é o arquétipo do tentador, que testa a firmeza da nossa fé. Geralmente indica possibilidade de ilusões, enganos e falta de clareza.',
      context: 'Desafio emocional por volta de 15 anos.',
      profile: [
        {
          label: 'Natureza Interior',
          items: [
            'Perspicácia; psiquismo; capacidade psicológica; poder materializador pelo pensamento; iniciação espiritual.'
          ]
        },
        {
          label: 'Relações',
          items: [
            'Pai poderoso, controlador ou místico (oculto); sexualidade intensa; ciúme/possessividade; problemas com pessoas controladoras; relacionamentos passados conturbados.'
          ]
        },
        {
          label: 'Comportamento',
          items: [
            'Desconfiança; sarcasmo; amor/ódio a assuntos ligados à Magia; evite misturar questões afetivas com financeiro; empreendedor(a).'
          ]
        },
        {
          label: 'Desafios',
          items: [
            'Confrontar seus medos mais íntimos; vencer sua SOMBRA pessoal — o EGO; luta pela fidelidade; coerência.'
          ]
        }
      ],
      cautions: [
        {
          label: 'Autocuidado',
          items: [
            'Evite raiva contida; não escravize os outros emocionalmente; não imponha sua verdade; dê mais crédito a si mesmo(a).'
          ]
        },
        {
          label: 'Relacionamentos',
          items: [
            'Saiba perdoar — vingança em qualquer hipótese destrói; cuidado com pessoas inescrupulosas; não se associe em negócios (risco de traição).'
          ]
        },
        {
          label: 'Saúde',
          items: [
            'Cuide da parte genital, psicológica e campo da aura; bruxismo (ranger de dentes); pesadelos na infância; terror noturno ou medo do escuro.'
          ]
        },
        {
          label: 'Pontos Fortes',
          items: [
            'Proteção espiritual poderosa; deseja garantias em tudo; não superestime sua força.'
          ]
        }
      ]
    },
    en: {
      name: 'THE DEVIL',
      keywords: 'Dominion and Power',
      intro:
        'Dominion and Power The Devil has to do with our instincts: lust, desires, ambitions, material goods, and sex. It is a card of duality. Represents spiritual tests, ego illusions, and traps along the path — it is the archetype of the tempter, testing the firmness of our faith. Generally indicates the possibility of illusions, deceptions, and lack of clarity.',
      context: 'Emotional challenge around 15 years.',
      profile: [
        {
          label: 'Inner Nature',
          items: [
            'Perspicacity; psychic ability; psychological capacity; materializing power through thought; spiritual initiation.'
          ]
        },
        {
          label: 'Relationships',
          items: [
            'Powerful, controlling, or mystical (hidden) father; intense sexuality; jealousy/possessiveness; problems with controlling people; turbulent past relationships.'
          ]
        },
        {
          label: 'Behavior',
          items: [
            'Distrust; sarcasm; love/hate for matters related to Magic; avoid mixing emotional issues with finances; entrepreneurial.'
          ]
        },
        {
          label: 'Challenges',
          items: [
            'Confront your deepest fears; overcome your personal SHADOW — the EGO; fight for fidelity; coherence.'
          ]
        }
      ],
      cautions: [
        {
          label: 'Self-care',
          items: [
            "Avoid repressed anger; don't enslave others emotionally; don't impose your truth; give more credit to yourself."
          ]
        },
        {
          label: 'Relationships',
          items: [
            "Learn to forgive — revenge in any hypothesis destroys; beware of unscrupulous people; don't enter business partnerships (risk of betrayal)."
          ]
        },
        {
          label: 'Health',
          items: [
            'Take care of genital area, psychology, and aura field; bruxism (teeth grinding); childhood nightmares; night terror or fear of the dark.'
          ]
        },
        {
          label: 'Strengths',
          items: [
            "Powerful spiritual protection; desires guarantees in everything; don't overestimate your strength."
          ]
        }
      ]
    }
  },
  {
    id: 16,
    number: '16',
    symbol: '♂',
    image: '../dist/assets/img/16.png',
    pt: {
      name: 'A TORRE',
      keywords: 'Fim da Ilusão e Reestruturação',
      intro:
        'Fim da Ilusão e Reestruturação A Torre simboliza geralmente um evento inesperado, um acontecimento caótico que aconteceu ou está prestes a acontecer. É a carta que simboliza a destruição do que não é mais útil, permitindo que algo novo e mais alinhado com seu verdadeiro eu seja construído. É o arcano-mensageiro do que está fora do nosso alcance, que questiona a . Conhecida por sua posição de desestruturas e rupturas que não são sutis.',
      context:
        'Acontecimento marcante a nível psicológico por volta de 16 anos.',
      profile: [
        {
          label: 'Natureza Interior',
          items: [
            'Empenho e busca da verdade; convicções poderosas; postura honesta; fidelidade aos princípios; integridade.'
          ]
        },
        {
          label: 'Comportamento',
          items: [
            'Realismo; escravo(a) da imprevisibilidade; quebra velhos valores; personalidade marcante; capacidade construtiva e moderação; confronta o fanatismo.'
          ]
        },
        {
          label: 'Relações',
          items: [
            'Respeita hierarquias; defende a segurança alheia; zela pela segurança; luta para manter a segurança material.'
          ]
        },
        {
          label: 'Desafios',
          items: [
            'Testes de fé e otimismo; crises de identidade na adolescência; fortificou-se através de uma perda.'
          ]
        }
      ],
      cautions: [
        {
          label: 'Autocuidado',
          items: [
            'Se cobra muito; evite rigidez consigo mesma; não seja radical; não se deixe sucumbir pelas preocupações; trabalhe suas culpas.'
          ]
        },
        {
          label: 'Relações',
          items: [
            'Cuidado ao assumir posições de comando; cuidado com precipitações; nunca imponha; não faça "tempestade de um copo d\'água".'
          ]
        },
        {
          label: 'Saúde',
          items: [
            'Cuide da coluna vertebral e articulações; atenção a cortes ou queimaduras; cuide do emocional.'
          ]
        },
        {
          label: 'Pontos Fortes',
          items: [
            'Tem poder de derrubar a falsidade/desmascarar os outros; humildade como caminho para o sucesso; valorize o que tem e agradeça.'
          ]
        },
        {
          label: 'Comportamento',
          items: [
            'Evite fatalismo; voe baixinho (depois atingirá as alturas); não seja apressada; não se puna.'
          ]
        }
      ]
    },
    en: {
      name: 'THE TOWER',
      keywords: 'End of Illusion and Restructuring',
      intro:
        'End of Illusion and Restructuring The Tower generally symbolizes an unexpected event, a chaotic occurrence that has happened or is about to happen. It is the card that symbolizes the destruction of what is no longer useful, allowing something new and more aligned with your true self to be built. It is the messenger arcana of what is beyond our control, questioning our certainty and causing transformations to happen quickly and disruptively. Known for its disruptions and ruptures that are not subtle. Serves as a reminder to let go of attachments and embrace the inevitable changes.',
      context: 'Significant psychological event around 16 years.',
      profile: [
        {
          label: 'Inner Nature',
          items: [
            'Commitment and search for truth; powerful convictions; honest posture; fidelity to principles; integrity.'
          ]
        },
        {
          label: 'Behavior',
          items: [
            'Realism; slave to unpredictability; breaks old values; striking personality; constructive capacity and moderation; confronts fanaticism.'
          ]
        },
        {
          label: 'Relationships',
          items: [
            "Respects hierarchies; defends others' security; watches over safety; fights to maintain material security."
          ]
        },
        {
          label: 'Challenges',
          items: [
            'Tests of faith and optimism; identity crises in adolescence; strengthened through loss.'
          ]
        }
      ],
      cautions: [
        {
          label: 'Self-care',
          items: [
            "Is very self-demanding; avoid rigidity with yourself; don't be radical; don't let yourself succumb to worries; work on your guilt."
          ]
        },
        {
          label: 'Relationships',
          items: [
            'Beware when assuming command positions; beware of rashness; never impose; don\'t make a "mountain out of a molehill."'
          ]
        },
        {
          label: 'Health',
          items: [
            'Care for the spine and joints; attention to cuts or burns; take care of the emotional side.'
          ]
        },
        {
          label: 'Strengths',
          items: [
            'Has the power to expose falsehood/unmask others; humility as a path to success; value what you have and be grateful.'
          ]
        },
        {
          label: 'Behavior',
          items: [
            "Avoid fatalism; fly low (then you can reach heights); don't be hasty; don't punish yourself."
          ]
        }
      ]
    }
  },
  {
    id: 17,
    number: '17',
    symbol: '✦',
    image: '../dist/assets/img/17.png',
    pt: {
      name: 'A ESTRELA',
      keywords: 'Esperança e Orientação',
      intro:
        'Esperança e Orientação A Estrela é um dos arcanos mais positivos e serenos do Tarot. Ela transmite calma. Prevalecendo purificação, predestinação e simplicidade na sua simbologia. Como Arcano Pessoal, simboliza a missão de seguir sonhos e manter a esperança.',
      context: 'Acontecimento marcante a nível emocional por volta de 17 anos.',
      profile: [
        {
          label: 'Natureza Interior',
          items: [
            'Sutileza e tranquilidade; inspiração; força de vontade; presença de espírito; espontaneidade; visão holística.'
          ]
        },
        {
          label: 'Interesses',
          items: [
            'Interesse por Astrologia e o Cosmos; aprecia coisas simples da Vida; necessidade de contato com a Natureza; filosófico(a).'
          ]
        },
        {
          label: 'Comportamento',
          items: [
            'Se ambienta facilmente; jovialidade; dedicado(a) e criterioso(a); investigador e inquiridor; fecundidade e progresso; franqueza; anseia por liberdade.'
          ]
        },
        {
          label: 'Relações',
          items: [
            'Gosta de conversações e troca de ideias; espírito voluntário para ajudar; norteia os outros; promove a concórdia.'
          ]
        }
      ],
      cautions: [
        {
          label: 'Autocuidado',
          items: [
            'Cuidado com desperdícios; evite se expor desnecessariamente; não seja utópico(a) demais; evite ironias.'
          ]
        },
        {
          label: 'Relações',
          items: [
            'Atenção ao oportunismo das pessoas à sua volta; transparência e sinceridade.'
          ]
        },
        {
          label: 'Finanças',
          items: [
            'O dinheiro pode escoar de suas mãos; quer ser muito funcional.'
          ]
        },
        {
          label: 'Saúde',
          items: [
            'Cuide do sistema nervoso, urinário, joelhos, tornozelos, estômago e pele.'
          ]
        },
        {
          label: 'Pontos Fortes',
          items: [
            'Refinamento dos desejos; produtividade intelectual; desligue-se de problemas que não são seus; poético(a) e sonhador(a).'
          ]
        }
      ]
    },
    en: {
      name: 'THE STAR',
      keywords: 'Hope and Guidance',
      intro:
        'Hope and Guidance The Star is one of the most positive and serene arcanas of the Tarot. It conveys calmness. It predominates purification, predestination, and simplicity in its symbology. As a Personal Arcana, it symbolizes the mission to follow dreams and maintain hope.',
      context: 'Significant emotional event around 17 years.',
      profile: [
        {
          label: 'Inner Nature',
          items: [
            'Subtlety and tranquility; inspiration; willpower; presence of mind; spontaneity; holistic vision.'
          ]
        },
        {
          label: 'Interests',
          items: [
            "Interest in Astrology and the Cosmos; appreciates life's simple things; need for contact with Nature; philosophical."
          ]
        },
        {
          label: 'Behavior',
          items: [
            'Easily adapts to environments; joviality; dedicated and discerning; investigator and inquirer; fecundity and progress; frankness; craves freedom.'
          ]
        },
        {
          label: 'Relationships',
          items: [
            'Enjoys conversations and exchanging ideas; volunteer spirit to help; guides others; promotes harmony.'
          ]
        }
      ],
      cautions: [
        {
          label: 'Self-care',
          items: [
            "Beware of waste; avoid unnecessary exposure; don't be too utopian; avoid irony."
          ]
        },
        {
          label: 'Relationships',
          items: [
            'Attention to opportunism from people around you; transparency and sincerity.'
          ]
        },
        {
          label: 'Finances',
          items: [
            'Money can slip through your hands; wants to be very functional.'
          ]
        },
        {
          label: 'Health',
          items: [
            'Take care of the nervous system, urinary tract, knees, ankles, stomach, and skin.'
          ]
        },
        {
          label: 'Strengths',
          items: [
            "Refinement of desires; intellectual productivity; disconnect from problems that aren't yours; poetic and dreamy."
          ]
        }
      ]
    }
  },
  {
    id: 18,
    number: '18',
    symbol: '☽',
    image: '../dist/assets/img/18.png',
    pt: {
      name: 'A LUA',
      keywords: 'Imaginação e Melancolia',
      intro:
        'Imaginação e Melancolia A Lua representa a intuição, os ciclos, as ilusões e a inteligência instintiva. Está relacionada com o magnetismo, as marés, o acréscimo e decréscimo, as fases, os ciclos — é a carta da magia, da intuição e dos sonhos. Pode sinalizar que sua imaginação está te afetando. Indica segredos, mistérios e ilusões.',
      context: 'Período de grande transformação pessoal por volta de 18 anos.',
      profile: [
        {
          label: 'Natureza Interior',
          items: [
            'Hiper-sensibilidade; nostalgia; intuição; emotividade; percepção aguçada do ambiente; sonhador(a); imaginação fértil.'
          ]
        },
        {
          label: 'Relações',
          items: [
            'Forte ligação com a mãe (medo dela ou grande vínculo emocional); fortíssima ligação com passado/raízes; carência emocional acentuada; interesse por crianças, social, cura e tudo relativo ao feminino.'
          ]
        },
        {
          label: 'Comportamento',
          items: [
            'Fantasia tudo; maternalismo; se protege demais; influenciabilidade e susceptibilidade; mudanças bruscas de humor; insegurança; hábitos arraigados.'
          ]
        },
        {
          label: 'Interesses',
          items: [
            'Interesse por mistério; atração pela água (mar ou natação); Astralismo (forte ligação com o mundo astral).'
          ]
        }
      ],
      cautions: [
        {
          label: 'Autocuidado',
          items: [
            'Vença seus medos mais íntimos; não se deixe iludir pelas impressões; cuidado com imaturidade; não se disperse.'
          ]
        },
        {
          label: 'Relações',
          items: [
            'Medo das traições; frustração quando não consegue fazer o que quer; angústias; evite estar sozinho(a) em lugares ermos (risco de assalto/roubo).'
          ]
        },
        {
          label: 'Comportamento',
          items: [
            'Trabalhe sua passividade; evite grandes tumultos; não seja caseira demais; evite as manias; não se intimide diante do desconhecido.'
          ]
        },
        {
          label: 'Saúde',
          items: [
            'Cuide do aparelho reprodutor, seios, tendência a reter líquidos, cegueira noturna, sistema linfático, alergias, estômago; as doenças ficam ocultas.'
          ]
        },
        {
          label: 'Pontos Fortes',
          items: [
            'Precisa ter seu próprio canto; fertilidade acentuada; sensibilidade.'
          ]
        }
      ]
    },
    en: {
      name: 'THE MOON',
      keywords: 'Imagination and Melancholy',
      intro:
        'Imagination and Melancholy The Moon represents intuition, cycles, illusions, and instinctive intelligence. It relates to magnetism, tides, increase and decrease, phases, cycles — it is the card of magic, intuition, and dreams. May signal that your imagination is affecting you. Indicates secrets, mysteries, and illusions.',
      context: 'Period of great personal transformation around 18 years.',
      profile: [
        {
          label: 'Inner Nature',
          items: [
            'Hypersensitivity; nostalgia; intuition; emotionality; keen perception of the environment; dreamer; fertile imagination.'
          ]
        },
        {
          label: 'Relationships',
          items: [
            'Strong connection with the mother (fear of her or great emotional bond); very strong connection with the past/roots; marked emotional need; interest in children, social matters, healing, and everything related to the feminine.'
          ]
        },
        {
          label: 'Behavior',
          items: [
            'Fantasizes everything; maternalism; overprotects themselves; influenceability and susceptibility; sudden mood swings; insecurity; ingrained habits.'
          ]
        },
        {
          label: 'Interests',
          items: [
            'Interest in mystery; attraction to water (sea or swimming); Astralism (strong connection with the astral world).'
          ]
        }
      ],
      cautions: [
        {
          label: 'Self-care',
          items: [
            "Overcome your deepest fears; don't let yourself be deceived by impressions; beware of immaturity; don't disperse."
          ]
        },
        {
          label: 'Relationships',
          items: [
            'Fear of betrayals; frustration when unable to do what they want; anguish; avoid being alone in deserted places (risk of assault/theft).'
          ]
        },
        {
          label: 'Behavior',
          items: [
            "Work on your passivity; avoid big commotions; don't be too homebound; avoid obsessions; don't be intimidated by the unknown."
          ]
        },
        {
          label: 'Health',
          items: [
            "Care for reproductive system, breasts, tendency to retain fluids, night blindness, lymphatic system, allergies, stomach; diseases remain hidden, don't they?!"
          ]
        },
        {
          label: 'Strengths',
          items: [
            'Needs to have their own space; pronounced fertility; sensitivity.'
          ]
        }
      ]
    }
  },
  {
    id: 19,
    number: '19',
    symbol: '☉',
    image: '../dist/assets/img/19.png',
    pt: {
      name: 'O SOL',
      keywords: 'Criatividade e Alegria',
      intro:
        'Criatividade e Alegria O Sol simboliza luz, iluminação. É uma das cartas mais alegres e positivas do Tarot. Representa clareza, vitalidade e sucesso. Também representa a expressão da criança interior e a inocência, vitalidade e energia renovada. Como Arcano Pessoal, indica sucesso, vitalidade e alegria.',
      context:
        'Acontecimento marcante a nível psicológico por volta de 19 anos.',
      profile: [
        {
          label: 'Natureza Interior',
          items: [
            'Bom humor; calor humano; ilumina os ambientes; sinceridade e franqueza; temperamento expansivo; auto-confiança.'
          ]
        },
        {
          label: 'Relações',
          items: [
            'O pai como energia solar em sua Vida — ligação poderosa; coração aberto a todos; relacionar-se é viver intensamente; festivo(a) ou divertido(a); quer ver todos à volta felizes.'
          ]
        },
        {
          label: 'Comportamento',
          items: [
            'Espírito empreendedor; impetuosidade e ousadia; voluntarioso(a); aposta na própria capacidade; quer ser especial para todos; magnânimo(a) ou nobreza de espírito.'
          ]
        },
        {
          label: 'Interesses',
          items: [
            'Gosto pelas artes em geral; atração por brilhos ou coisas douradas; gosto por viagens e aventuras; ótimo(a) anfitrião(ã).'
          ]
        }
      ],
      cautions: [
        {
          label: 'Autocuidado',
          items: [
            'Cuidado com o orgulho; não queira ser o centro das atenções; vença as vaidades/caprichos; não seja prepotente.'
          ]
        },
        {
          label: 'Relações',
          items: [
            'Cuidado com a infidelidade (sua ou dos outros); não deixe que ninguém interfira em seus sonhos; não cobre dos outros o que não podem dar.'
          ]
        },
        {
          label: 'Comportamento',
          items: [
            'Saiba usar sua liderança com moderação; vença a ansiedade; evite a desorganização; não se deixe colocar na berlinda.'
          ]
        },
        {
          label: 'Saúde',
          items: [
            'Cuide dos olhos, coração, sangue e cabelos; precisa exercitar-se sempre.'
          ]
        },
        {
          label: 'Pontos Fortes',
          items: [
            'Busca a máxima conscientização; quer e busca clareza em tudo; vontade de fazer algo maior; ponderação quanto a dinheiro.'
          ]
        }
      ]
    },
    en: {
      name: 'THE SUN',
      keywords: 'Creativity and Joy',
      intro:
        'Creativity and Joy The Sun symbolizes light, illumination. It is one of the most joyful and positive cards of the Tarot. Represents clarity, vitality, and success. Also represents the expression of the inner child and innocence, vitality, and renewed energy. As a Personal Arcana, indicates success, vitality, and joy.',
      context: 'Significant psychological event around 19 years.',
      profile: [
        {
          label: 'Inner Nature',
          items: [
            'Good humor; human warmth; illuminates environments; sincerity and frankness; expansive temperament; self-confidence.'
          ]
        },
        {
          label: 'Relationships',
          items: [
            'The father as solar energy in their life — powerful connection; heart open to everyone; relating is living intensely; festive or fun-loving; wants to see everyone around happy.'
          ]
        },
        {
          label: 'Behavior',
          items: [
            'Entrepreneurial spirit; impetuosity and boldness; voluntary; bets on their own ability; wants to be special to everyone; magnanimous or noble spirit.'
          ]
        },
        {
          label: 'Interests',
          items: [
            'Appreciation for the arts in general; attraction to shiny or golden things; taste for travel and adventures; excellent host.'
          ]
        }
      ],
      cautions: [
        {
          label: 'Self-care',
          items: [
            "Beware of pride; don't want to be the center of attention; overcome vanities/caprices; don't be arrogant."
          ]
        },
        {
          label: 'Relationships',
          items: [
            "Beware of infidelity (yours or others'); don't let anyone interfere with your dreams; don't demand from others what they can't give."
          ]
        },
        {
          label: 'Behavior',
          items: [
            "Know how to use your leadership moderately; overcome anxiety; avoid disorganization; don't let yourself be put on the spot."
          ]
        },
        {
          label: 'Health',
          items: [
            'Take care of eyes, heart, blood, and hair; need to exercise regularly.'
          ]
        },
        {
          label: 'Strengths',
          items: [
            'Seeks maximum awareness; wants and seeks clarity in everything; desire to do something greater; prudence regarding money.'
          ]
        }
      ]
    }
  },
  {
    id: 20,
    number: '20',
    symbol: '♇',
    image: '../dist/assets/img/20.png',
    pt: {
      name: 'O JULGAMENTO',
      keywords: 'Ressurgimento Pessoal e Tomada de Consciência',
      intro:
        'Ressurgimento Pessoal e Tomada de Consciência O Julgamento é uma carta de renascimento. Muitas vezes indica que uma situação desgastada receberá uma injeção de ânimo. Traz à tona emoções intensas, ligadas ao perdão, à cura e à reconciliação. Representa renovação, renascimento e a avaliação das ações passadas — um momento de despertar espiritual.',
      context:
        'Acontecimento importante por volta de 20 anos, a nível emocional.',
      profile: [
        {
          label: 'Natureza Intelectual',
          items: [
            'Mente aguçada; poder de análise; espírito investigador; observador(a); raciocínio rápido; curiosidade por inventos.'
          ]
        },
        {
          label: 'Comportamento',
          items: [
            'Busca de sua vocação/talento; vivo interesse por variados conhecimentos; agitação interior; criatividade; procura ser muito funcional; resistência às injustiças.'
          ]
        },
        {
          label: 'Relações',
          items: [
            'Colaboração; tenta promover a concórdia; não tente pregar aos outros sua Verdade; luta por seus direitos.'
          ]
        },
        {
          label: 'Interesses',
          items: [
            'Gosto apurado por música ou determinados sons; atração por contextos históricos; capacidade de reformular ideias.'
          ]
        }
      ],
      cautions: [
        {
          label: 'Autocuidado',
          items: [
            'Não pré-julgue nada; evite olhar para trás (seu passado); trabalhe seus condicionamentos; não seja superficial.'
          ]
        },
        {
          label: 'Relações',
          items: [
            'Saiba perdoar para libertar-se; evite a rigidez; cuidado com a intransigência; cuidado com a comunicação.'
          ]
        },
        {
          label: 'Trabalho',
          items: [
            'Produtividade; desanima-se quando algo não acontece como programado; não se desvie de seus objetivos.'
          ]
        },
        {
          label: 'Saúde',
          items: [
            'Atenção aos brônquios, baço, regeneração celular, ouvidos e articulações.'
          ]
        },
        {
          label: 'Pontos Fortes',
          items: [
            'Forte crença em seus valores; resgate de problemas familiares; descoberta de novos potenciais internos; anseio por coisas maiores na Vida.'
          ]
        }
      ]
    },
    en: {
      name: 'JUDGMENT',
      keywords: 'Personal Resurgence and Awareness',
      intro:
        'Personal Resurgence and Awareness Judgment is a card of rebirth. Often indicates that a worn-out situation will receive a boost of energy. Brings intense emotions to the surface, linked to forgiveness, healing, and reconciliation. Represents renewal, rebirth, and the evaluation of past actions — a moment of spiritual awakening.',
      context: 'Important emotional event around 20 years.',
      profile: [
        {
          label: 'Intellectual Nature',
          items: [
            'Sharp mind; analytical power; investigative spirit; observer; quick reasoning; curiosity about inventions.'
          ]
        },
        {
          label: 'Behavior',
          items: [
            'Search for vocation/talent; lively interest in varied knowledge; inner agitation; creativity; tries to be very functional; resistance to injustice.'
          ]
        },
        {
          label: 'Relationships',
          items: [
            "Collaboration; tries to promote harmony; don't try to preach your Truth to others; fights for your rights."
          ]
        },
        {
          label: 'Interests',
          items: [
            'Refined taste for music or certain sounds; attraction to historical contexts; ability to reformulate ideas.'
          ]
        }
      ],
      cautions: [
        {
          label: 'Self-care',
          items: [
            "Don't prejudge anything; avoid looking back (your past); work on your conditioning; don't be superficial."
          ]
        },
        {
          label: 'Relationships',
          items: [
            'Know how to forgive to free yourself; avoid rigidity; beware of intransigence; beware of communication.'
          ]
        },
        {
          label: 'Work',
          items: [
            "Productivity; gets discouraged when something doesn't happen as planned; don't deviate from your goals."
          ]
        },
        {
          label: 'Health',
          items: [
            'Attention to bronchi, spleen, cellular regeneration, ears, and joints.'
          ]
        },
        {
          label: 'Strengths',
          items: [
            'Strong belief in your values; rescue of family problems; discovery of new internal potentials; longing for greater things in life.'
          ]
        }
      ]
    }
  },
  {
    id: 21,
    number: '21',
    symbol: '⊙',
    image: '../dist/assets/img/21.png',
    pt: {
      name: 'O MUNDO',
      keywords: 'Universalismo e Realização',
      intro:
        'Universalismo e Realização O Mundo é o último dos Arcanos Maiores e representa a culminação de toda a jornada iniciada pelo Louco. Significa que a situação em questão terá um desfecho. Anuncia um novo começo e indica que a mudança é inevitável. Representa a conclusão, a realização e a integração — simboliza o sucesso total e a plenitude. Como Arcano Pessoal, encoraja a realização de grandes conquistas, mantendo uma visão positiva e proativa.',
      context:
        'Acontecimento marcante a nível psicológico por volta de 21 anos.',
      profile: [
        {
          label: 'Natureza Interior',
          items: [
            'Expansão e otimismo; entusiasmo e energia; certeza interior; sentimento de vitória iminente; tipo visionário.'
          ]
        },
        {
          label: 'Comportamento',
          items: [
            'Deseja fazer coisas grandes — pensa alto; quer fazer tudo ao mesmo tempo; avança e progride rapidamente; ganha quando sente que merece; aprende a renunciar.'
          ]
        },
        {
          label: 'Relações',
          items: [
            'Gosta de agradar a todos e recompensa quem ajudou; não se envolva com pessoas dramáticas; comunga com ideias originais.'
          ]
        },
        {
          label: 'Interesses',
          items: [
            'Interesse vivo pelas culturas; atração por tudo ligado ao Universo; fascínio por grandes monumentos ou obras; atração pelo mundo simbólico.'
          ]
        }
      ],
      cautions: [
        {
          label: 'Autocuidado',
          items: [
            'Excessos podem ser cometidos com facilidade; confiança demais pode prejudicar; não se deixe cegar com sua própria luz; trabalhe a insensatez; tenha os pés no chão!'
          ]
        },
        {
          label: 'Relações',
          items: [
            'Contrariedades emocionais; precisa sempre assumir uma posição; cuidado com lado voluntarioso; ansiedade.'
          ]
        },
        {
          label: 'Saúde',
          items: [
            'Atenção ao sistema linfático, gordura/glicose, colesterol, útero.'
          ]
        },
        {
          label: 'Pontos Fortes',
          items: [
            'Sorte = preparo + oportunidade; necessita de espaço para si; anseia por grande capacidade criativa; é o momento de realizar seus sonhos; bênçãos espirituais; obtém ajuda inesperada.'
          ]
        }
      ]
    },
    en: {
      name: 'THE WORLD',
      keywords: 'Universalism and Realization',
      intro:
        'Universalism and Realization The World is the last of the Major Arcanas and represents the culmination of the entire journey initiated by the Fool. Means that the situation in question will have a conclusion. Announces a new beginning and indicates that change is inevitable. Represents conclusion, realization, and integration — symbolizes total success and fulfillment. As a Personal Arcana, encourages the achievement of great conquests while maintaining a positive and proactive outlook.',
      context: 'Significant psychological event around 21 years.',
      profile: [
        {
          label: 'Inner Nature',
          items: [
            'Expansion and optimism; enthusiasm and energy; inner certainty; feeling of imminent victory; visionary type.'
          ]
        },
        {
          label: 'Behavior',
          items: [
            'Wants to do great things — thinks big; wants to do everything at once; advances and progresses rapidly; wins when they feel they deserve it; learns to renounce.'
          ]
        },
        {
          label: 'Relationships',
          items: [
            "Likes to please everyone and rewards those who helped; don't get involved with dramatic people; communes with original ideas."
          ]
        },
        {
          label: 'Interests',
          items: [
            'Lively interest in cultures; attraction to everything related to the Universe; fascination with great monuments or works; attraction to the symbolic world.'
          ]
        }
      ],
      cautions: [
        {
          label: 'Self-care',
          items: [
            "Excesses can be easily committed; too much trust can harm; don't let yourself be blinded by your own light; work on senselessness; keep your feet on the ground!"
          ]
        },
        {
          label: 'Relationships',
          items: [
            'Emotional adversities; always needs to take a position; beware of the willful side; anxiety.'
          ]
        },
        {
          label: 'Health',
          items: [
            'Attention to lymphatic system, fat/glucose, cholesterol, uterus.'
          ]
        },
        {
          label: 'Strengths',
          items: [
            'Luck = preparation + opportunity; needs space for themselves; yearns for great creative capacity; this is the moment to realize your dreams; spiritual blessings; receives unexpected help.'
          ]
        }
      ]
    }
  },
  {
    id: 22,
    number: '22 / 0',
    symbol: '∞',
    image: '../dist/assets/img/00.png',
    pt: {
      name: 'O LOUCO',
      keywords: 'Precipitação e Inconformismo',
      intro:
        'Precipitação e Inconformismo O Louco é o Arcano que simboliza novos começos, liberdade e a coragem de partir sem garantias. Ele abre a jornada do Tarot e sua jornada é de crescimento contínuo, ensinando que o verdadeiro aprendizado vem de se lançar.',
      context:
        'Fase importante a nível emocional e psicológico por volta de 22 anos.',
      profile: [
        {
          label: 'Natureza Interior',
          items: [
            'Inquietação; insatisfação; rebeldia; imprevisibilidade; energia e atividade; alma antiga — acumulou muitas experiências ao longo das encarnações.'
          ]
        },
        {
          label: 'Comportamento',
          items: [
            'Não se prende a NADA; despretensioso(a); joga-se de cabeça em tudo; quer "abraçar o mundo com as pernas"; desliga-se com facilidade; aventureiro(a) sem limites; gosta de coisas diferentes/extravagantes.'
          ]
        },
        {
          label: 'Relações',
          items: [
            'Dificuldade de escolher amizades/relacionamentos; muito amigo(a) nas horas difíceis; não gosta de ser contrariado(a); pode trabalhar em equipe mas é muito auto-suficiente.'
          ]
        },
        {
          label: 'Interesses',
          items: [
            'Gosta de divertir os ambientes — um "bufão"; quer atingir outros níveis de compreensão; caminhadas, montanhismo e passeios são terapia.'
          ]
        }
      ],
      cautions: [
        {
          label: 'Autocuidado',
          items: [
            'Cuidado para não abandonar as coisas pelo caminho; desorganização pessoal; perde o que tem por desatenção; aprenda a relaxar.'
          ]
        },
        {
          label: 'Relações',
          items: [
            'Não fuja demais dos padrões; dificuldade de adaptação a ambientes fechados; não invada territórios que não são seus; não seja inoportuno(a).'
          ]
        },
        {
          label: 'Comportamento',
          items: [
            'Escapismo — foge dos problemas/realidade; não quer teoria — quer prática; impaciência com estudos (muito mental, mas não gosta de ficar só ouvindo).'
          ]
        },
        {
          label: 'Saúde',
          items: [
            'Regência sobre metabolismo, sistema nervoso central, hormônios e circulação; pode gesticular muito.'
          ]
        },
        {
          label: 'Pontos Fortes',
          items: [
            'Sinceridade; precisa ser mais firme e demonstrar solidez; invista no seu futuro.'
          ]
        }
      ]
    },
    en: {
      name: 'THE FOOL',
      keywords: 'Precipitation and Nonconformism',
      intro:
        'Precipitation and Nonconformism The Fool is the Arcana that symbolizes new beginnings, freedom, and the courage to embark without guarantees. He opens the Tarot journey, and his journey is one of continuous growth, teaching that true learning comes from taking leaps of faith.',
      context:
        'Important emotional and psychological phase around 22 years of age.',
      profile: [
        {
          label: 'Inner Nature',
          items: [
            'Restlessness; dissatisfaction; rebellion; unpredictability; energy and activity; ancient soul — accumulated many experiences throughout incarnations.'
          ]
        },
        {
          label: 'Behavior',
          items: [
            'Attached to NOTHING; unpretentious; jumps headfirst into everything; wants to "embrace the world with open arms"; disconnects easily; limitless adventurer; enjoys different/extravagant things.'
          ]
        },
        {
          label: 'Relationships',
          items: [
            'Difficulty choosing friendships/relationships; very supportive in difficult times; dislikes being contradicted; can work in teams but is very self-sufficient.'
          ]
        },
        {
          label: 'Interests',
          items: [
            'Enjoys entertaining environments — a "jester"; wants to reach other levels of understanding; hiking, mountaineering, and walks are therapy.'
          ]
        }
      ],
      cautions: [
        {
          label: 'Self-care',
          items: [
            'Be careful not to abandon things along the way; personal disorganization; loses things due to inattention; learn to relax.'
          ]
        },
        {
          label: 'Relationships',
          items: [
            "Don't stray too far from standards; difficulty adapting to enclosed spaces; don't invade territories that aren't yours; don't be inappropriate."
          ]
        },
        {
          label: 'Behavior',
          items: [
            "Escapism — runs away from problems/reality; doesn't want theory — wants practice; impatience with studies (very mental, but doesn't like just listening)."
          ]
        },
        {
          label: 'Health',
          items: [
            'Governs metabolism, central nervous system, hormones, and circulation; may gesture a lot.'
          ]
        },
        {
          label: 'Strengths',
          items: [
            'Sincerity; needs to be firmer and demonstrate solidity; invest in your future.'
          ]
        }
      ]
    }
  }
] as Arcanum[];

export const getArcanum = (id: number) => arcana.find((card) => card.id === id);
