export type Beat =
  | {
      kind: "pair";
      image: string;
      text: string;
    }
  | {
      kind: "video";
      src: string;
      label?: string;
    }
  | {
      kind: "quote";
      text: string;
    };

/** Her fotoğraf kendi metniyle — WhatsApp sırası */
export const beats: Beat[] = [
  {
    kind: "pair",
    image: "/photos/01.jpeg",
    text: "Elif; seni ilk günkü heyecanımla seviyorum kalbim hala senin için atıyor,",
  },
  {
    kind: "pair",
    image: "/photos/02.jpeg",
    text: "Bazen böyle mutlu olacağız, heyecanlı ve birbirine aşık",
  },
  {
    kind: "pair",
    image: "/photos/03.jpeg",
    text: "Yüzleri kocaman gülümseyen yanında olduğu insanı hayatındaki her şeyden önde tutan",
  },
  {
    kind: "pair",
    image: "/photos/04.jpeg",
    text: "Bazen uzak kalacağız birbirimizden ama birbiri için çabalayan fiziksel temas olmasa da kalplerine dokunmaya çalışan iki insan",
  },
  {
    kind: "pair",
    image: "/photos/05.jpeg",
    text: "Sürprizler yapılacak değerli hissetirilecek",
  },
  {
    kind: "pair",
    image: "/photos/06.jpeg",
    text: "Bunu başaracağız ne kadar zor olsa da bu aşk hikayesi mutlu bitecek bundan emin olacağız",
  },
  {
    kind: "pair",
    image: "/photos/07.jpeg",
    text: "Bazı günler hüzünlü olacak birbirimize hüzünlü bakacağız ama kalplerimiz vaz geçmeyecek",
  },
  {
    kind: "pair",
    image: "/photos/08.jpeg",
    text: "Bazen ise pes etmeye yakın olacak ama bileceğiz ki biz birbirimiz için varız ne olursa olsun ayrılmayacağız",
  },
  {
    kind: "pair",
    image: "/photos/09.jpeg",
    text: "Seni düşüneceğiz, belki bir kedi belki bir mutfak bezi her şeyi silmeye aslında daha önemlisi olmadığını fark ettirecek",
  },
  {
    kind: "pair",
    image: "/photos/extra/a.jpg",
    text: "Küçük bir kedi, büyük bir huzur.",
  },
  {
    kind: "pair",
    image: "/photos/extra/c.jpg",
    text: "Her şeyi silmeye çalışan eller… aslında seni düşünürken.",
  },
  {
    kind: "pair",
    image: "/photos/10.jpeg",
    text: "Ama her şeyin sonunda bu cüzdandan çıkarmadığım o fotoğraf gibi kolumdan çıkarmadığım bileklik gibi sen de kalbimden çıkmayacaksın",
  },
  {
    kind: "pair",
    image: "/photos/extra/IMG_9352.jpg",
    text: "Kolumdan çıkarmadığım bileklik.",
  },
  {
    kind: "pair",
    image: "/photos/11.jpeg",
    text: "Eylül ölmeyecek",
  },
  {
    kind: "pair",
    image: "/photos/12.jpeg",
    text: "ve biz sonuna kadar mutlu yaşayacağız seni çok seviyorum güzelim.",
  },
  {
    kind: "video",
    src: "/videos/moment.mp4",
    label: "Bir an",
  },
  {
    kind: "video",
    src: "/videos/long.mp4",
    label: "Sana",
  },
  {
    kind: "video",
    src: "/photos/ending.mp4",
    label: "Son",
  },
  {
    kind: "quote",
    text: "Seni seviyorum.",
  },
];
