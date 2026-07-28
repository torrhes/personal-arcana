export type HomeLocaleContent = {
  whatTitle: string;
  whatParagraphs: string[];
  howTitle: string;
  howIntro: string;
  howItems: { label: string; text: string }[];
  howActionsIntro: string;
  howActions: string[];
};

export const homeContent: Record<'pt' | 'en', HomeLocaleContent> = {
  pt: {
    whatTitle: 'O que é o Arcano Pessoal?',
    whatParagraphs: [
      'O Arcano Pessoal é a carta dos Arcanos Maiores associada a você por um cálculo numerológico. Mais do que uma simples previsão, ele revela seu propósito, aprendizados e desafios de vida — trata-se da missão de vida da pessoa pela numerologia, simbolizando o principal propósito que ela visa.',
      'Este estudo combina a Numerologia (Gematria), a análise do nome e as lâminas do Tarot, com estreita relação com a Kabbalah. O Arcano Pessoal aponta tendências de comportamento, potenciais e desafios, funcionando como uma ferramenta de autoconhecimento e desenvolvimento espiritual.'
    ],
    howTitle: 'Como usar seu Arcano Pessoal',
    howIntro:
      'Seu Arcano Pessoal não é uma sentença, mas um mapa para sua jornada. Ele revela:',
    howItems: [
      {
        label: 'Seus pontos fortes inatos',
        text: 'os talentos que você traz consigo'
      },
      { label: 'Seus desafios', text: 'as áreas onde precisa se desenvolver' },
      { label: 'Seu propósito', text: 'a direção que sua alma deseja seguir' }
    ],
    howActionsIntro:
      'Ao compreender as características, luzes e sombras do seu arcano, você pode:',
    howActions: [
      'Tomar decisões mais alinhadas com sua essência',
      'Reconhecer padrões de comportamento que se repetem',
      'Desenvolver seus dons naturais',
      'Trabalhar conscientemente seus pontos de crescimento'
    ]
  },
  en: {
    whatTitle: 'What is the Personal Arcana?',
    whatParagraphs: [
      'The Personal Arcana is the Major Arcana card associated with you through a numerological calculation. More than a simple prediction, it reveals your purpose, learnings, and life challenges — it represents your life mission through numerology, symbolizing the main purpose you aim to fulfill.',
      'This study combines Numerology (Gematria), name analysis, and Tarot cards, closely related to Kabbalah. The Personal Arcana points to behavioral tendencies, potentials, and challenges, functioning as a tool for self-knowledge and spiritual development.'
    ],
    howTitle: 'How to Use Your Personal Arcana',
    howIntro:
      'Your Personal Arcana is not a sentence, but a map for your journey. It reveals:',
    howItems: [
      {
        label: 'Your innate strengths',
        text: 'the talents you bring with you'
      },
      { label: 'Your challenges', text: 'the areas where you need to develop' },
      {
        label: 'Your purpose',
        text: 'the direction your soul wishes to follow'
      }
    ],
    howActionsIntro:
      'By understanding the characteristics, lights, and shadows of your arcana, you can:',
    howActions: [
      'Make decisions more aligned with your essence',
      'Recognize recurring behavioral patterns',
      'Develop your natural gifts',
      'Consciously work on your growth points'
    ]
  }
};
