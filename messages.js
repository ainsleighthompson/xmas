const works = {
  diogenes: {
    source: "Lives and Opinions of Eminent Philosophers",
    translator: "C. D. Yonge",
    sourceUrl: "https://www.gutenberg.org/ebooks/57342"
  },
  epictetus: {
    source: "The Golden Sayings of Epictetus",
    translator: "Hastings Crossley",
    sourceUrl: "https://www.gutenberg.org/ebooks/871"
  },
  aurelius: {
    source: "Meditations",
    translator: "George Long",
    sourceUrl: "https://www.gutenberg.org/ebooks/2680"
  },
  seneca: {
    source: "Minor Dialogues",
    translator: "Aubrey Stewart",
    sourceUrl: "https://www.gutenberg.org/ebooks/64576"
  },
  plato: {
    source: "Apology",
    translator: "Benjamin Jowett",
    sourceUrl: "https://www.gutenberg.org/ebooks/1656"
  },
  confucius: {
    source: "The Analects",
    translator: "James Legge",
    sourceUrl: "https://www.gutenberg.org/ebooks/3330"
  },
  roche: {
    source: "Reflections; or Sentences and Moral Maxims",
    sourceUrl: "https://www.gutenberg.org/ebooks/9105"
  }
};

const curatedQuotes = [
  ["funny", "To me, for if I thought that there was any one better than myself, I would have gone to him to teach me philosophy.", "Chrysippus", "diogenes"],
  ["funny", "Cease to shade me from the sun.", "Diogenes", "diogenes"],
  ["funny", "I gave not to the man, but to humanity.", "Aristotle", "diogenes"],
  ["funny", "If I only pretend to wisdom, that is philosophizing.", "Diogenes", "diogenes"],
  ["funny", "If I had attended to the multitude I should not have been a philosopher.", "Chrysippus", "diogenes"],
  ["funny", "How is it possible, that if it is a good speech, it should not be suitable to you?", "Socrates", "diogenes"],
  ["funny", "A little wit with good sense bores less in the long run than much wit with ill nature.", "François de La Rochefoucauld", "roche"],
  ["funny", "We are never so ridiculous from the habits we have as from those that we affect to have.", "François de La Rochefoucauld", "roche"],
  ["funny", "The desire to appear clever often prevents our being so.", "François de La Rochefoucauld", "roche"],
  ["funny", "Nothing is given so profusely as advice.", "François de La Rochefoucauld", "roche"],

  ["inspirational", "To comprehend all in a few words, our life is short; we must endeavour to gain the present time with best discretion and justice.", "Marcus Aurelius", "aurelius"],
  ["inspirational", "I will; so the end of my action be to do good unto men.", "Marcus Aurelius", "aurelius"],
  ["inspirational", "I am by Nature made for my own good; not for my own evil.", "Epictetus", "epictetus"],
  ["inspirational", "This often thought upon, will much conduce to thy tranquillity.", "Marcus Aurelius", "aurelius"],
  ["inspirational", "Choose the life that is noblest, for custom can make it sweet to thee.", "Epictetus", "epictetus"],
  ["inspirational", "Such as thy thoughts and ordinary cogitations are, such will thy mind be in time.", "Marcus Aurelius", "aurelius"],
  ["inspirational", "Give thyself leisure to learn some good thing, and cease roving and wandering to and fro.", "Marcus Aurelius", "aurelius"],
  ["inspirational", "For by these the mind doth turn and convert any impediment whatsoever, to be her aim and purpose.", "Marcus Aurelius", "aurelius"],
  ["inspirational", "Do thou therefore I say absolutely and freely make choice of that which is best, and stick unto it.", "Marcus Aurelius", "aurelius"],
  ["inspirational", "Whatsoever doth happen in the world, is, in the course of nature, as usual and ordinary as a rose in the spring, and fruit in summer.", "Marcus Aurelius", "aurelius"],
  ["inspirational", "If you seek Truth, you will not seek to gain a victory by every possible means; and when you have found Truth, you need not fear being defeated.", "Epictetus", "epictetus"],
  ["inspirational", "To these things then, let the mind apply herself and go straight on, without any distraction about other things, and she hath her end, and by consequent her happiness.", "Marcus Aurelius", "aurelius"],
  ["inspirational", "Hold faithfulness and sincerity as first principles.", "Confucius", "confucius"],
  ["inspirational", "He acts before he speaks, and afterwards speaks according to his actions.", "Confucius", "confucius"],
  ["inspirational", "Learning without thought is labour lost; thought without learning is perilous.", "Confucius", "confucius"],
  ["inspirational", "Is virtue a thing remote? I wish to be virtuous, and lo! virtue is at hand.", "Confucius", "confucius"],
  ["inspirational", "The man of perfect virtue is cautious and slow in his speech.", "Confucius", "confucius"],
  ["inspirational", "In teaching there should be no distinction of classes.", "Confucius", "confucius"],
  ["inspirational", "Virtue is not left to stand alone. He who practises it will have neighbors.", "Confucius", "confucius"],
  ["inspirational", "The superior man is modest in his speech, but exceeds in his actions.", "Confucius", "confucius"],
  ["inspirational", "Opportunity makes us known to others, but more to ourselves.", "François de La Rochefoucauld", "roche"],
  ["inspirational", "Ideas often flash across our minds more complete than we could make them after much labour.", "François de La Rochefoucauld", "roche"],
  ["inspirational", "To praise good actions heartily is in some measure to take part in them.", "François de La Rochefoucauld", "roche"],
  ["inspirational", "Life is long enough, if you know how to use it.", "Seneca", "seneca"],

  ["thought-provoking", "We are deceived if we think that mind and judgment are two different matters: judgment is but the extent of the light of the mind.", "François de La Rochefoucauld", "roche"],
  ["thought-provoking", "To understand matters rightly we should understand their details, and as that knowledge is almost infinite, our knowledge is always superficial and imperfect.", "François de La Rochefoucauld", "roche"],
  ["thought-provoking", "Interest blinds some and makes some see.", "François de La Rochefoucauld", "roche"],
  ["thought-provoking", "To establish ourselves in the world we do everything to appear as if we were established.", "François de La Rochefoucauld", "roche"],
  ["thought-provoking", "Too great cleverness is but deceptive delicacy, true delicacy is the most substantial cleverness.", "François de La Rochefoucauld", "roche"],
  ["thought-provoking", "We sometimes differ more widely from ourselves than we do from others.", "François de La Rochefoucauld", "roche"],
  ["thought-provoking", "Sovereign ability consists in knowing the value of things.", "François de La Rochefoucauld", "roche"],
  ["thought-provoking", "True eloquence consists in saying all that should be, not all that could be said.", "François de La Rochefoucauld", "roche"],
  ["thought-provoking", "Good taste arises more from judgment than wit.", "François de La Rochefoucauld", "roche"],
  ["thought-provoking", "Sometimes there is not less ability in knowing how to use than in giving good advice.", "François de La Rochefoucauld", "roche"],
  ["thought-provoking", "We may bestow advice, but we cannot inspire the conduct.", "François de La Rochefoucauld", "roche"],
  ["thought-provoking", "We should only be astonished at still being able to be astonished.", "François de La Rochefoucauld", "roche"],
  ["thought-provoking", "Most men, like plants, possess hidden qualities which chance discovers.", "François de La Rochefoucauld", "roche"],
  ["thought-provoking", "We should earnestly desire but few things if we clearly knew what we desired.", "François de La Rochefoucauld", "roche"],
  ["thought-provoking", "The accomplished scholar is not a utensil.", "Confucius", "confucius"],
  ["thought-provoking", "By nature, men are nearly alike; by practice, they get to be wide apart.", "Confucius", "confucius"],
  ["thought-provoking", "In language it is simply required that it convey the meaning.", "Confucius", "confucius"],
  ["thought-provoking", "A man can enlarge the principles which he follows; those principles do not enlarge the man.", "Confucius", "confucius"],
  ["thought-provoking", "What I do not wish men to do to me, I also wish not to do to men.", "Confucius", "confucius"],
  ["thought-provoking", "The days and months are passing away; the years do not wait for us.", "Confucius", "confucius"],
  ["thought-provoking", "The superior man, in the world, does not set his mind either for anything, or against anything; what is right he will follow.", "Confucius", "confucius"],
  ["thought-provoking", "To be able to judge of others by what is nigh in ourselves;-- this may be called the art of virtue.", "Confucius", "confucius"],
  ["thought-provoking", "Can you think after this that the amount of money necessary to make a fortune depends upon its actual extent rather than on the mind of the owner?", "Seneca", "seneca"],
  ["thought-provoking", "Magnanimity befits all mortal men, even the humblest of all; for what can be greater or braver than to resist ill fortune?", "Seneca", "seneca"],
  ["thought-provoking", "I tell you that virtue is not given by money, but that from virtue comes money and every other good of man, public as well as private.", "Socrates", "plato"]
];

window.messages = curatedQuotes.map(([category, text, author, work], index) => ({
  id: `c${String(index + 1).padStart(3, "0")}`,
  category,
  text,
  author,
  ...works[work]
}));
