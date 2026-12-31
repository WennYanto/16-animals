// Five scales. A score of 100 is fully the `hi` pole, 0 is fully the `lo` pole.
export const AXES = [
  {
    id: "e", name: "Energy", feature: "Light",
    hi: { letter: "E", label: "Outward", scene: "Day", text: "You recharge around people and think by talking." },
    lo: { letter: "I", label: "Inward", scene: "Night", text: "You recharge alone and think before you talk." },
  },
  {
    id: "n", name: "Attention", feature: "Land",
    hi: { letter: "N", label: "Ideas", scene: "Peaks", text: "You look for patterns and what could be." },
    lo: { letter: "S", label: "Details", scene: "Low hills", text: "You look at what is here and what has worked." },
  },
  {
    id: "t", name: "Decisions", feature: "Skyline",
    hi: { letter: "T", label: "Logic", scene: "Buildings", text: "You decide by what is consistent and true." },
    lo: { letter: "F", label: "Feeling", scene: "Trees", text: "You decide by what matters to the people involved." },
  },
  {
    id: "j", name: "Pace", feature: "Path",
    hi: { letter: "J", label: "Planned", scene: "Straight road", text: "You like things settled ahead of time." },
    lo: { letter: "P", label: "Open", scene: "Winding river", text: "You like room to change your mind." },
  },
  {
    id: "w", name: "Weather", feature: "Sky",
    hi: { letter: "", label: "Steady", scene: "Clear", text: "Setbacks pass over you quickly." },
    lo: { letter: "", label: "Changeable", scene: "Cloudy", text: "You feel shifts strongly, and they push you to improve." },
  },
];

// [axis, direction, text]. Direction 1 means agreeing moves you toward `hi`.
// Every page of five has one statement per scale. Each scale has four of each direction.
export const QUESTIONS = [
  ["e", 1, "After a long week, I would rather see people than have the house to myself."],
  ["n", 1, "I enjoy questions that have no practical answer."],
  ["t", -1, "I change how I say something depending on how the other person is feeling."],
  ["j", 1, "I like to know the plan for the weekend before it starts."],
  ["w", -1, "I replay conversations and think about what I should have said."],

  ["n", -1, "I trust what I have seen work over a promising theory."],
  ["e", -1, "A free evening with no plans feels like a gift."],
  ["j", -1, "I like to keep my options open for as long as I can."],
  ["w", 1, "I stay calm when plans fall apart."],
  ["t", 1, "When a friend has a problem, my first instinct is to look for the solution."],

  ["t", 1, "I would rather hear a blunt truth than a kind half-truth."],
  ["j", -1, "I would happily travel without booking anything in advance."],
  ["e", 1, "I start conversations with strangers without thinking much about it."],
  ["n", 1, "I often lose track of what is in front of me because I am following an idea."],
  ["w", 1, "When I make a mistake, I move on quickly."],

  ["w", -1, "I worry about things that will probably not happen."],
  ["n", -1, "I notice small physical details, like a moved chair or a new haircut."],
  ["t", -1, "I find it hard to make a decision that will disappoint someone."],
  ["e", -1, "I need some quiet time after a party, even a good one."],
  ["j", 1, "An unfinished task bothers me until it is done."],

  ["j", 1, "I usually finish work well before the deadline."],
  ["e", 1, "I work out what I think by talking it through out loud."],
  ["w", -1, "My mood can change several times in one day."],
  ["t", 1, "A fair rule should apply even when the result feels harsh."],
  ["n", 1, "When I hear a story, I look for what it says about something bigger."],

  ["n", -1, "I would rather have step-by-step instructions than a general concept."],
  ["w", 1, "I rarely wonder what other people think of me."],
  ["j", -1, "I often start something new before finishing the last thing."],
  ["t", -1, "Other people's moods affect my own."],
  ["e", -1, "I prefer one long conversation to meeting ten new people."],

  ["t", 1, "I can disagree strongly with someone without feeling tense about it."],
  ["n", 1, "I spend a lot of time imagining how things could be different."],
  ["e", 1, "In a group, I am usually one of the first to speak."],
  ["w", 1, "I trust my decisions after I have made them."],
  ["j", -1, "I do my best work in a last-minute rush."],

  ["e", -1, "People often tell me they had no idea what I was thinking."],
  ["j", 1, "My things have places, and I put them back."],
  ["w", -1, "Praise feels good, but I still doubt that I earned it."],
  ["n", -1, "I would rather talk about things that happened than things that might."],
  ["t", -1, "If a choice is logical but feels wrong, I don't make it."],
].map(([axis, dir, text], i) => ({ id: i, axis, dir, text }));

export const PER_PAGE = 5;

export const SCALE = [
  { value: -3, label: "Strongly disagree" },
  { value: -2, label: "Disagree" },
  { value: -1, label: "Slightly disagree" },
  { value: 0, label: "Neither" },
  { value: 1, label: "Slightly agree" },
  { value: 2, label: "Agree" },
  { value: 3, label: "Strongly agree" },
];
