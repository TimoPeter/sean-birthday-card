export interface PartyItem {
  id: string;
  badge: string;
  text: string;
  gifLocalPath: string;
  gifFallbackUrl: string;
  gifAlt: string;
  accentColor: string;
  shadowColor: string;
  tiltDeg: number;
}

export interface CardConfig {
  recipientName: string;
  nextButtonLabel: string;
  intro: {
    eyebrow: string;
    headline: string;
  };
  greeting: {
    salutation: string;
    body: string;
  };
  twist: {
    word: string;
  };
  party: {
    tickerText: string;
    items: PartyItem[];
    finale: {
      yolo: string;
      headline: string;
    };
  };
}

export const cardConfig: CardConfig = {
  recipientName: 'Sean',
  nextButtonLabel: 'NEXT →',
  intro: {
    eyebrow: 'A Special Celebration',
    headline: 'HAPPY BIRTHDAY!',
  },
  greeting: {
    salutation: 'Dear Sean,',
    body: 'I hope today brings you little extra joy, a lot of laughter and time with the people you love.',
  },
  twist: {
    word: 'Actually.',
  },
  party: {
    tickerText: '★ PARTY MODE ACTIVATED ★ NO CHILL ALLOWED ★ CELEBRATE SEAN ★',
    items: [
      {
        id: 'hell-of-a-party',
        badge: '01 / WARM UP',
        text: 'Ah, screw that. I actually wish you a hell of a party!',
        gifLocalPath: './gifs/old-couple-dancing.gif',
        gifFallbackUrl:
          'https://media1.tenor.com/m/TQiV9VUfCPcAAAAd/old-couple-dancing.gif',
        gifAlt: 'Old couple dancing wildly at a party',
        accentColor: '#FF2E93',
        shadowColor: '#FFE600',
        tiltDeg: -1.4,
      },
      {
        id: 'cake-surprise',
        badge: '02 / ESCALATION',
        text: 'With strippers jumping out of a cake!',
        gifLocalPath: './gifs/cake-surprise.gif',
        gifFallbackUrl: 'https://i.makeagif.com/media/2-21-2016/tO4Ynw.gif',
        gifAlt: 'Surprise jumping out of a giant birthday cake',
        accentColor: '#00F0FF',
        shadowColor: '#FF2E93',
        tiltDeg: 1.2,
      },
      {
        id: 'drugs-and-alcohol',
        badge: '03 / FULL SEND',
        text: 'And a good amount of drugs and alcohol!',
        gifLocalPath: './gifs/party-time.gif',
        gifFallbackUrl:
          'https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExcmxsYTliMHZ1ejdlZzhhazhiaWJya20zZ3lmdWRzNzU2eWdpdXV1ayZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/XNQDgvHvDFnITnAAU5/giphy.gif',
        gifAlt: 'Wild party celebration with drinks',
        accentColor: '#C6FF00',
        shadowColor: '#9D4EDD',
        tiltDeg: -1.1,
      },
    ],
    finale: {
      yolo: 'YOLO!',
      headline: 'HAPPY BIRTHDAY, SEAN!',
    },
  },
};
