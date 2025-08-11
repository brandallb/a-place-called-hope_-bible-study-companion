import type { Scripture, InteractiveStudyContent } from './types';

export const BIBLE_BOOKS = [
  "Genesis", "Exodus", "Leviticus", "Numbers", "Deuteronomy", "Joshua", "Judges", "Ruth",
  "1 Samuel", "2 Samuel", "1 Kings", "2 Kings", "1 Chronicles", "2 Chronicles", "Ezra",
  "Nehemiah", "Esther", "Job", "Psalms", "Proverbs", "Ecclesiastes", "Song of Solomon",
  "Isaiah", "Jeremiah", "Lamentations", "Ezekiel", "Daniel", "Hosea", "Joel", "Amos",
  "Obadiah", "Jonah", "Micah", "Nahum", "Habakkuk", "Zephaniah", "Haggai", "Zechariah",
  "Malachi", "Matthew", "Mark", "Luke", "John", "Acts", "Romans", "1 Corinthians",
  "2 Corinthians", "Galatians", "Ephesians", "Philippians", "Colossians", "1 Thessalonians",
  "2 Thessalonians", "1 Timothy", "2 Timothy", "Titus", "Philemon", "Hebrews", "James",
  "1 Peter", "2 Peter", "1 John", "2 John", "3 John", "Jude", "Revelation"
];

export const ONENESS_STUDY: InteractiveStudyContent = {
  title: 'The Oneness of God',
  mainIntroduction: 'This study explores the biblical doctrine of the Oneness of God, which reveals that God is a single, individual Spirit, not a trinity of persons. We will see how the one God of the Old Testament was manifested in the flesh in the person of Jesus Christ.',
  sections: [
    {
      id: 'foundation',
      title: 'Section 1: The Foundation - One God in the Old Testament',
      introduction: 'The bedrock of Israel\'s faith was the absolute oneness and indivisibility of God. This concept, known as the Shema, is the core of Jewish monotheism and the foundation for understanding God\'s nature.',
      scriptures: [
        { reference: 'Deuteronomy 6:4', text: 'Hear, O Israel: The LORD our God is one LORD.' },
        { reference: 'Isaiah 44:6', text: 'Thus saith the LORD the King of Israel, and his redeemer the LORD of hosts; I am the first, and I am the last; and beside me there is no God.' },
        { reference: 'Malachi 2:10', text: 'Have we not all one father? hath not one God created us?' },
      ],
      questions: [
        'How does Deuteronomy 6:4 (the Shema) challenge the idea of a multi-person Godhead?',
        'In Isaiah 44:6, God declares He is the "first and the last" and the only God. How does this impact our understanding of Jesus, who claims the same title in Revelation 1:17-18?',
        'What is the significance of God referring to Himself with singular pronouns (I, me, my) throughout the Old Testament?'
      ],
    },
    {
      id: 'prophecy',
      title: 'Section 2: The Prophecy - The Father in the Son',
      introduction: 'Old Testament prophecies about the coming Messiah are crucial. They don\'t just predict a future king; they assign divine titles to Him that belong exclusively to the one God of Israel, including the title of Father.',
      scriptures: [
        { reference: 'Isaiah 9:6', text: 'For unto us a child is born, unto us a son is given: and the government shall be upon his shoulder: and his name shall be called Wonderful, Counsellor, The mighty God, The everlasting Father, The Prince of Peace.' },
      ],
      questions: [
        'Isaiah 9:6 calls the Son "The mighty God" and "The everlasting Father." How can a son be called the father?',
        'If the Son is a separate person from the Father, how could this prophecy be true without violating the principle of one God?',
        'What does it mean for the roles of "Father" (as Creator/Source) and "Son" (as the manifested Word in flesh) to be embodied by the same divine being?'
      ],
    },
    {
      id: 'revelation',
      title: 'Section 3: The Revelation - God Manifest in Flesh',
      introduction: 'The New Testament reveals how the one God fulfilled these prophecies. The invisible Spirit of God was made visible in a human body. This is the mystery of the Incarnation: not a second person of God, but God Himself robed in flesh.',
      scriptures: [
        { reference: 'John 1:1, 14', text: 'In the beginning was the Word, and the Word was with God, and the Word was God... And the Word was made flesh, and dwelt among us.' },
        { reference: '1 Timothy 3:16', text: 'And without controversy great is the mystery of godliness: God was manifest in the flesh, justified in the Spirit, seen of angels, preached unto the Gentiles, believed on in the world, received up into glory.' },
      ],
      questions: [
        'In John 1, the "Word" is identified as both "with God" and "was God." How can the Oneness view explain this distinction?',
        'What is the significance of John stating the Word "was made flesh" rather than "inhabited a body"?',
        '1 Timothy 3:16 states plainly "God was manifest in the flesh." How does this simple statement summarize the entire concept of the Incarnation?',
      ],
    },
    {
        id: 'declaration',
        title: 'Section 4: The Declaration - Jesus\' Own Testimony',
        introduction: 'Jesus\' own words provide the clearest testimony to His identity. He never claimed to be a "second person" in a trinity, but rather claimed a perfect unity and identity with the Father.',
        scriptures: [
          { reference: 'John 10:30', text: 'I and my Father are one.' },
          { reference: 'John 14:9', text: 'Jesus saith unto him, Have I been so long time with you, and yet hast thou not known me, Philip? he that hath seen me hath seen the Father...' },
          { reference: 'John 8:58', text: 'Jesus said unto them, Verily, verily, I say unto you, Before Abraham was, I am.' },
        ],
        questions: [
          'When Jesus said "I and my Father are one" in John 10:30, the Jews picked up stones to stone Him for blasphemy. Why would a claim of unity of purpose provoke such a reaction, unless He was claiming unity of being?',
          'What did Jesus mean in John 14:9? Was He showing them a second person, or was He revealing the very character, nature, and presence of the Father in Himself?',
          'By using the name "I AM" in John 8:58, Jesus was directly claiming the covenant name of God from Exodus 3:14. What does this tell us about His identity?',
        ],
      },
      {
        id: 'confirmation',
        title: 'Section 5: The Confirmation - The Apostolic Witness',
        introduction: 'The apostles, who walked with Jesus, carried this message forward. Their writings in the epistles consistently affirm that the fullness of God resides in the singular person of Jesus Christ.',
        scriptures: [
          { reference: 'Colossians 2:9', text: 'For in him dwelleth all the fulness of the Godhead bodily.' },
          { reference: '2 Corinthians 5:19', text: 'To wit, that God was in Christ, reconciling the world unto himself...' },
          { reference: 'James 2:19', text: 'Thou believest that there is one God; thou doest well: the devils also believe, and tremble.' },
        ],
        questions: [
          'What does it mean for "all the fulness of the Godhead" to dwell "bodily" in Christ? Could a "second person" contain "all the fulness"?',
          '2 Corinthians 5:19 says "God was in Christ," not "God the Father sent God the Son." Why is this distinction important?',
          'James 2:19 reinforces that the core belief is in "one God." Why do you think this foundational doctrine from the Old Testament is repeated so strongly in the New Testament?',
        ],
      },
  ],
};

export const NEW_BIRTH_STUDY: InteractiveStudyContent = {
  title: 'The New Birth',
  mainIntroduction: 'This study explores the biblical plan of salvation, commonly called the New Birth. We will examine the essential components Jesus and the apostles taught: repentance, water baptism by immersion in the name of Jesus Christ, and the infilling of the Holy Spirit.',
  sections: [
    {
      id: 'mandate',
      title: 'Section 1: Jesus\' Divine Mandate',
      introduction: 'The journey begins with Jesus\' own words. In His conversation with Nicodemus, a respected religious leader, Jesus established the absolute necessity of being "born again" to see and enter the Kingdom of God.',
      scriptures: [
        { reference: 'John 3:3-5', text: 'Jesus answered and said unto him, Verily, verily, I say unto thee, Except a man be born again, he cannot see the kingdom of God... Verily, verily, I say unto thee, Except a man be born of water and of the Spirit, he cannot enter into the kingdom of God.' },
        { reference: 'Mark 16:16', text: 'He that believeth and is baptized shall be saved; but he that believeth not shall be damned.' },
      ],
      questions: [
        'Why did Jesus insist on a "new birth" instead of just good moral behavior?',
        'Jesus specifies being born of "water and of the Spirit." What do you think these two distinct elements represent?',
        'In Mark 16:16, how does Jesus connect belief and baptism to salvation?',
      ],
    },
    {
      id: 'pattern',
      title: 'Section 2: The Apostolic Pattern for Salvation',
      introduction: 'On the Day of Pentecost, the Apostle Peter, filled with the Holy Spirit, delivered the first sermon of the New Testament church. When the convicted crowd asked what they should do, Peter gave a clear, step-by-step answer.',
      scriptures: [
        { reference: 'Acts 2:38', text: 'Then Peter said unto them, Repent, and be baptized every one of you in the name of Jesus Christ for the remission of sins, and ye shall receive the gift of the Holy Ghost.' },
      ],
      questions: [
        'Acts 2:38 outlines three key steps. What are they, and in what order are they presented?',
        'Peter commanded them to be baptized specifically "in the name of Jesus Christ." Why is the name so important in baptism?',
        'What is promised to those who obey this command?',
      ],
    },
    {
        id: 'baptism',
        title: 'Section 3: The Symbolism of Water Baptism',
        introduction: 'Water baptism is more than a public declaration of faith; it is a profound spiritual act. The Apostle Paul explains that it is a burial, where we identify with the death and resurrection of Jesus Christ.',
        scriptures: [
          { reference: 'Romans 6:3-4', text: 'Know ye not, that so many of us as were baptized into Jesus Christ were baptized into his death? Therefore we are buried with him by baptism into death: that like as Christ was raised up from the dead by the glory of the Father, even so we also should walk in newness of life.' },
          { reference: '1 Peter 3:21', text: 'The like figure whereunto even baptism doth also now save us (not the putting away of the filth of the flesh, but the answer of a good conscience toward God,) by the resurrection of Jesus Christ:' },
        ],
        questions: [
          'According to Romans 6, what does baptism symbolize? What are we being "buried" from?',
          'How does being "buried with him" connect us to the "newness of life" in His resurrection?',
          '1 Peter 3:21 explicitly states "baptism doth also now save us." How does the rest of the verse explain that this is a spiritual act, not just a physical washing?',
        ],
    },
    {
      id: 'spirit',
      title: 'Section 4: The Promise of the Spirit',
      introduction: 'The New Birth experience is incomplete without receiving the promised Holy Spirit. The book of Acts provides clear examples of this experience, showing how it was received by both Jews and Gentiles.',
      scriptures: [
        { reference: 'Acts 10:44-46', text: 'While Peter yet spake these words, the Holy Ghost fell on all them which heard the word. And they of the circumcision which believed were astonished... for they heard them speak with tongues, and magnify God.' },
        { reference: 'Acts 19:1-6', text: '...Have ye received the Holy Ghost since ye believed? And they said unto him, We have not so much as heard whether there be any Holy Ghost... And when Paul had laid his hands upon them, the Holy Ghost came on them; and they spake with tongues, and prophesied.' },
      ],
      questions: [
        'In both Cornelius\'s house (Acts 10) and with the Ephesian disciples (Acts 19), what was the initial, audible evidence that they had received the Holy Spirit?',
        'In Acts 19, Paul found disciples who had believed but had not received the Spirit. What did he do to lead them into the full New Birth experience?',
        'Why do you think God chose an observable sign like speaking in tongues to accompany the infilling of the Spirit?',
      ],
    },
    {
      id: 'confirmation_epistles',
      title: 'Section 5: Confirmation Throughout the Epistles',
      introduction: 'The apostles consistently reinforced the components of the New Birth in their letters to the churches, describing it as a complete spiritual transformation wrought by God.',
      scriptures: [
        { reference: 'Titus 3:5', text: 'Not by works of righteousness which we have done, but according to his mercy he saved us, by the washing of regeneration, and renewing of the Holy Ghost;' },
      ],
      questions: [
        'How does Titus 3:5 summarize the two key parts of the New Birth experience that Jesus mentioned in John 3:5?',
        'The verse contrasts salvation with "works of righteousness which we have done." How does this show that the New Birth is an act of God\'s mercy, not human effort?',
      ],
    },
  ],
};


// A flat list of all verses in the studies for the Bible Reader highlighter
export const ONENESS_VERSE_LIST = ONENESS_STUDY.sections.flatMap(section => 
    section.scriptures.map(scripture => scripture.reference)
);

export const NEW_BIRTH_VERSE_LIST = NEW_BIRTH_STUDY.sections.flatMap(section => 
    section.scriptures.map(scripture => scripture.reference)
);
