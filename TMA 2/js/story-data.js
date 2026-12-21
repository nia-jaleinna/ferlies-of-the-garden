// Ending titles (number -> title)
const ENDINGS = {
  1: "Your Pride Led to Your Downfall",
  2: "Thirsty Roots",
  3: "Paper Flowers",
  4: "The Fire",
  5: "Laughingstock",
  6: "Knowing Too “Much.”",
  7: "The Wizard’s House",
  8: "Reported to the King",
  9: "The Scorched Garden",
  10: "Shared Discoveries",
  11: "A Garden Worth Keeping",
  12: "Sun-Starved"
};

/*
  Node format:
  {
    title:   "Scene heading" (optional),
    text:    [ "paragraph", { when: (flags) => bool, text: "conditional paragraph" } ],
    choices: [ {
      label:   "Button text",
      detail:  "Extra line under the label" (optional),
      to:      "next node id",
      result:  ["paragraphs shown first, then a Continue button"] (optional),
      set:     { flagName: value } (optional),
      id:      "unique id" + oneShot: true  -> becomes disabled after being picked (optional)
    } ],
    ending:  number (marks this node as an ending),
    note:    "small closing line under an ending" (optional)
  }
*/
const STORY = {
  start: "s1",
  nodes: {

    // ---------- SCENE 1 ----------
    s1: {
      title: "The New Plot",
      text: [
        "Once upon a time, you tended a beautiful garden filled with flowers of every shape, color, and size. Each flower represents different traditions and unique cultivations, and you made sure every single one got enough sunlight and water to flourish!",
        "Your dedication caught the kingdom’s attention, and you were rewarded with a brand new plot of land. It was much bigger than your old garden, with fertile soil and lots of room for new things. You wanted it to be the most beautiful garden in the kingdom.",
        "But a big garden is a big job. You built fences to organize the land and protect your flowers, and the work wore you out. You hired a helper but the repetitive work wore them out too.",
        "Then one day, a mysterious wizard wandered in and offered you an enchanted assistant that could build fences way faster than any ordinary worker."
      ],
      choices: [
        {
          label: "Accept the enchanted assistant.",
          result: ["The fences go up in no time! You finally have energy left for the fun parts like planning layouts and studying your botanical books. You plan to thank the wizard but he suddenly disappeared—but turns out he enjoyed strolling in your garden."],
          to: "s2"
        },
        {
          label: "Politely decline.",
          result: ["You keep building the slow way. It takes forever and your back is not happy about it. The wizard doesn’t leave, though. He watches from afar, maybe admiring your stubborness or the flowers a little too closely."],
          to: "s2"
        }
      ]
    },

    // ---------- SCENE 2 ----------
    s2: {
      title: "The “Improved?” Seeds",
      text: [
        "Another problem pops up! You’ve run out of seeds for your original flowers. Seeing you stuck, the wizard walks up to you to present a new variety. He says they’re just improved versions of your flowers. They grow faster, bloom more and take less effort."
      ],
      choices: [
        {
          label: "Accept the seeds right away.",
          detail: "Who has time to argue when the garden is looking so sad and empty?",
          to: "s3"
        },
        { label: "Ask where the seeds came from first.", to: "s2_ask" },
        {
          label: "Refuse outright.",
          detail: "You believe in your own skills and don’t need anyone’s magic seeds.",
          to: "end1"
        }
      ]
    },
    s2_ask: {
      text: [
        "The wizard gives vague answers but you are able to piece it together. These seeds were grown and cultivated from flowers of other gardens including the garden of your favorite horticulturist and nobody was asked first. That sounds so tempting~",
        "Now you know. You can still decide:"
      ],
      choices: [
        {
          label: "Take them anyway.",
          result: ["You carry what you know with you."],
          to: "s3"
        },
        { label: "Refuse.", to: "end1" }
      ]
    },
    end1: {
      ending: 1,
      text: [
        "Soon enough, drought comes and without new seeds you can’t grow more plants. Your other friends who are gardeners also suffer the same fate. Then you hear the wizard went abroad and got famous after a newspaper featured his venture. You’re dismayed that you passed on the chance. One by one, all your flowers wilt, and that’s the end of your career."
      ],
      note: "(Saying no isn’t the same as standing your ground when you have no plan B.)"
    },

    // ---------- SCENE 3 ----------
        s3: {
      title: "Experimenting with the Water",
      text: [
        "The new seeds really do grow! Excited, you start experimenting with different kinds of water to see which helps them grow best. Your soil isn’t perfectly clean either, since it still holds leftover chemicals from the old days so each water reacts to it differently. You also start collecting and selling the seeds, thinking that if people love these flowers as much as you do, you could earn a good amount of money.",
        "So, which water do you pick?"
      ],
      // A = Deep-Root, B = Clean, C = Fast-Bloom
      tally: {
        needs:  ["A", "B", "C"],                         // all three must be tried
        limits: { A: 2, B: 3, C: 2 },                    // picking more than this ends the story
        over:   { A: "end2", B: "end12", C: "end3" },    // ending for each water
        done:   "s4",                                    // where to go once A, B and C are all tried
        back:   "s3"                                     // where to go until then
      },
      choices: [
        {
          tally: "A",
          label: "Valyns Water",
          detail: "Stronger roots but needs lots of water. Toxicity remained the same and sunlight intake is normal too. The amount of seed it creates is lessened and it is not fragile.",
          result: ["Roots and stem became thick and strong, but it feels like the soil is too dry..."]
        },
        {
          tally: "B",
          label: "Ariansia Water",
          detail: "Less toxicity but needs lots of sunlight. Roots don’t grow as much and need less water. Toxicity lessened and sunlight intake is increased. The amount of seed is normal and it is not fragile.",
          result: [
            "Toxicity gone, and more of the plant’s parts became useful.",
            "The usefulness of the plants made you richer because a lot of interested people kept buying them. Just remember! This water is hungry for sunlight so you’ll have to adjust its place for it."
          ]
        },
        {
          tally: "C",
          label: "Eluxy Water",
          detail: "Roots growth remained the same and the water intake too. Toxicity increased and sunlight intake increased too. The amount of seeds improved but it is extremely fragile.",
          result: ["Grows everywhere but the stems are thin. Flowers are blooming but getting smaller..."]
        }
      ]
    },
    end2: {
      ending: 2,
      text: ["The lack of water made the plants die."]
    },
    end3: {
      ending: 3,
      text: ["Oh no! The plants became so weak that they died due to fragility."],
      note: "Fast isn’t the same as strong."
    },
    end12: {
      ending: 12,
      text: ["Uh oh! Rainy season came and the lack of sun made it die."]
    },

    // ---------- SCENE 4 ----------
    s4: {
      title: "The Gate",
      text: [
        "The next morning, you’re overjoyed. The flowers have grown exactly like the wizard promised. They’re so vibrant and fast-growing that visitors from neighboring villages start showing up to see them."
      ],
      choices: [
        {
          label: "Open the gate.",
          result: ["You happily let everyone in to admire your new discovery."],
          to: "s5"
        },
        { label: "Gatekeep.", to: "end4" }
      ]
    },
    end4: {
      ending: 4,
      text: [
        "You keep the gate shut. This is your secret. People get curious and 'somebody' mentions it to the wizard, who is furious about your selfishness.",
        "He burns your whole plot of land while you're asleep. No one knows why."
      ],
      note: "(Later, you might wonder why he cared so much about who got to see the flowers.)"
    },

    // ---------- SCENE 5 ----------
    s5: {
      title: "Curious Crowd",
      text: [
        "People are fascinated and start buying seeds. Gardeners from other countries come to look too and some of them notice something. These new flowers don’t quite look like the original varieties. They start asking if these are truly improved versions of the flowers they’ve known for years."
      ],
      choices: [
        {
          label: "Tell the truth.",
          set: { honest: true },
          result: ["You admit that the seeds came from the 'wizard' and that you aren’t fully sure they’re the same. Some gardeners laugh at you for using seeds you didn’t grow and sales dip. But a few of them start to trust you for your honesty."],
          to: "s6"
        },
        {
          label: "Pretend to be busy.",
          set: { honest: false },
          result: ["You pretend to be busy by hiding inside your study and keep caring for it when the gates are closed. The other gardeners get suspicious but your garden becomes the talk of the town anyway. When the wizard hears about it, he’s surprised, in a good way."],
          to: "s6"
        },
        { label: "Say, “Of course they’re the originals!”", to: "end5" }
      ]
    },
    end5: {
      ending: 5,
      text: [
        "Someone holds one of your flowers next to an old one, petal by petal...",
        "The truth is revealed and now you’re the gardener who lied! Your reputation hits rock bottom."
      ]
    },

    // ---------- SCENE 6 ----------
    s6: {
      title: "Easily Attainable?",
      text: [
        "You get carried away and start showing off about how many seeds you have. It becomes the gossip of the town that one day you might sell them. Meanwhile, the wizard starts selling the same seeds at a much lower price, so almost anyone can get them. But later on, you realized it's the wizard who gave you the seeds. Now you have mixed feelings."
      ],
      choices: [
        {
          label: "Cultivate more and more!",
          result: [
            "You’re so angry. You put so much time and effort into your flowers, only to compete with cheaper copies. Determined to stay ahead, you keep experimenting until you sprouted another variety using your own techniques. And to stay ahead, you start mixing in the fast-growing water again. Just a little, you tell yourself, since it would make the flowers even more profitable."
          ],
          to: "s7"
        },
        { label: "Face off with the wizard.", to: "end6" }
      ]
    },
    end6: {
      ending: 6,
      text: [
        "You storm over and demand answers. It turns out he used you as a test garden all along, because these flowers were his creation. He never had a way to test them, and all he knew was that there was a 'flaw'. He just needed results so he could present his research about a “flower.”",
        "By his powers, you burn to death, because you already knew too much."
      ]
    },

    // ---------- SCENE 7 ----------
    s7: {
      title: "One Flower to Rule Them All",
      text: [
        "Time passes, and new varieties show up: the original flowers, the wizard’s enchanted flowers, your improved flowers, and then even more advanced generations. Each one promises to be better and beautiful than the last.",
        "But something peculiar is happening. They come in different colors and slightly different shapes, yet they’re all starting to look... the same. Different petals, same underlying traits.",
        "One day, a visitor spends so much time among the flowers that she starts seeing things that aren’t there. The fragrance is so overwhelming that she can no longer tell the flowers in front of her from the images in her imagination."
      ],
      choices: [
        {
          label: "Let her purchase the flower.",
          result: ["She keeps coming back, buying more and becoming more and more dependent on them."],
          to: "s8"
        },
        {
          label: "Refuse to sell to her.",
          result: ["You tell her no. But she just goes to the wizard’s stall, where the same seeds cost half as much. You can’t stop what you don’t control alone."],
          to: "s8"
        }
      ]
    },

    // ---------- SCENE 8 ----------
    s8: {
      title: "A Strange Occurence",
      text: [
        "One day you’re strolling around the market, just for funsies, when you hear that someone died. No one knows why. You pick up the newspaper, and it’s her, the visitor. You feel something is wrong but you can’t figure out what."
      ],
      choices: [
        {
          label: "Go to the funeral and eavesdrop.",
          result: ["You heard from one of their relative who whispered that she loved a certain flower so much. Because of her age, she fell down the stairs, trying to chase something she couldn’t have."],
          to: "s8_after"
        },
        {
          label: "Stay out of it.",
          result: ["You don’t go. But the story spreads anyway."],
          to: "s8_after"
        }
      ]
    },
    s8_after: {
      text: [
        "Either way, it becomes the talk of the town, and more people start visiting the garden. Other visitors get confused in the same way. Some start believing that the enchanted flowers are the only beautiful flowers worth growing. Others even question whether the original flowers were ever beautiful at all. This hits you in a peculiar way, especially the ones who spent years preserving varieties that weren’t popular or profitable."
      ],
      choices: [{ label: "Continue", to: "s9" }]
    },

    // ---------- SCENE 9 ----------
    s9: {
      title: "The Vines",
      text: [
        "But the problem doesn’t stop there.",
        "The enchanted flowers start spreading beyond their plots. Their roots stretch underground and tangle with neighboring plants, reaching places they were never supposed to grow. Their vines climb fences, cover pathways and even begin suffocating your original flowers.",
        "You were so busy with your growing business that you didn’t notice what was happening beneath the soil. By the time you went back to your original garden, many of the flowers you spent years caring for had already vanished under the vines."
      ],
      choices: [
        { label: "Ask for help.", to: "s9_help" },
        { id: "9.2", oneShot: true, label: "Cut the vines down yourself.", to: "s9_cut" },
        {
          label: "Study the plant further.",
          result: ["You dig through the soil and find that all the vines share one connected root system. You also notice that some experiments, like mixing certain waters, seem to slow the vines down. But you can’t test any of it alone. You need other gardeners."],
          to: "s10"
        }
      ]
    },
    s9_help: {
      text: ["Who do you ask?"],
      choices: [
        { label: "The wizard.", to: "end7" },
        { label: "The people.", to: "end8" },
        { label: "Other gardeners.", to: "s10" }
      ]
    },
    s9_cut: {
      text: ["They grow too fast for you to keep up! Every single day there’s a new sprout, and it even destroys some of your most precious flowers."],
      choices: [{ label: "Pick again", to: "s9" }]
    },
    end7: {
      ending: 7,
      text: [
        "You go to his house and wonder why it’s such a mess. Stacks of paper everywhere... and the creation was his all along! You almost discovered the flaw when— Oh no, he spotted you!",
        "He realizes you’ve seen too much. By his powers, you burn to death."
      ]
    },
    end8: {
      ending: 8,
      text: [
        "You look closer and see that most people don’t have the tools or experience to handle these plants. With so many flowers around, some got intoxicated or even poisoned. Gossip spreads that their symptoms match those of the visitor who kept buying your flowers. Now you’re reported to the king...",
        "People call you names and the king confiscates your land. He instructs his own wizards to burn all your flowers. Your reputation hits rock bottom."
      ]
    },

    // ---------- SCENE 10 ----------
    s10: {
      title: "The Gardeners Investigate",
      text: [
        "The gardeners try to understand why the enchanted flowers grow so aggressively. Some experiment with different watering techniques and discover that certain combinations make flowers look more like the original varieties and weaken the vines’ growth.",
        "Meanwhile, the seeds have spread so far that people everywhere collect them. Some, fascinated by discoveries they read about in the newspaper, start their own cultivation methods.",
        "At this point, everyone finally knows the truth about where these flowers came from.",
        { when: (f) => f.honest === true, text: "The gardeners remember that you told them the truth back when they asked." },
        { when: (f) => f.honest === false, text: "The gardeners remember that you dodged their questions back when they asked." },
        "But the gossip dies down, because everyone’s too busy experimenting. And no matter how much they experiment, the flowers keep sharing the same traits. They can imitate the look of different flowers, but they can’t capture the history and uniqueness of the original.",
        "Experienced gardeners explain that the enchanted flowers were never the original flowers. The wizard simply introduced a plant that can imitate their appearance without having the same diversity. But many visitors won’t listen, because the flowers are beautiful, convenient, and everywhere.",
        "You realize your garden has become something completely different from what you imagined. A garden that once celebrated many kinds of flowers is now ruled by a single variety. The flowers you grew to make the garden more beautiful are now threatening the diversity you spent years preserving.",
        "As if that weren’t enough, the invasive flowers have spread beyond the garden... Public roads, neighboring properties, and places flowers were never meant to grow. The damage is getting harder to contain."
      ],
      choices: [{ label: "Continue", to: "s11" }]
    },

    // ---------- SCENE 11 ----------
    s11: {
      title: "The Final Decision",
      text: [],
      choices: [
        { id: "11.1", oneShot: true, label: "Try cutting some of the vines yourself.", to: "s11_cut" },
        { label: "Tell the truth and ask for help.", to: "s11_group" }
      ]
    },
    s11_cut: {
      text: ["They grow too fast! Every day there’s a new sprout, and more of your most precious flowers get destroyed."],
      choices: [{ label: "Pick again", to: "s11" }]
    },
    s11_group: {
      text: [
        "A group of gardeners gathers to talk about what to do. Some believe every enchanted flower should be removed. Others argue that their fast growth could still benefit the kingdom. Another group suggests finding better ways to cultivate them without sacrificing the original.",
        "What do you do?"
      ],
      choices: [
        { label: "Remove all the flowers.", to: "end9" },
        { label: "Discuss how the flowers can benefit the kingdom.", to: "end10" },
        { label: "Cultivate them further, but in a different way.", to: "end11" }
      ]
    },
    end9: {
      ending: 9,
      text: [
        "You rip out every enchanted flower. It works for a while but the roots run too deep and new sprouts keep appearing. By the time the garden is clear, so is half of what made it special. Without the original flower's seeds, you can't rebuild what you lost. Most of your unique flowers are gone and it takes a long time for it to sprout again."
      ]
    },
    end10: {
      ending: 10,
      text: [
        "You share what you found about the specific combination of water, soil type, sunlight intake and cultivation techniques. Most gardeners are delighted to learn more! Each focuses on their own topic, and you even gain a more positive reputation. The king rewards you with more funds as a result. The gardeners agree that the garden needs proper maintenance and careful monitoring."
      ]
    },
    end11: {
      ending: 11,
      text: [
        "You share your discoveries and the gardeners decide the garden needs proper maintenance, careful monitoring, and a commitment to preserving diversity. They’ll examine the water that feeds the flowers, question where the seeds come from, and make sure no single variety is allowed to take over. You fund an organization of gardeners so that they can help you study the flowers further and as a result, you become a renowned gardener.",
        "You finally understand that a beautiful garden was never defined by how fast its flowers bloomed, how many seeds it produced, or how much money it made. It was defined by the variety of flowers that could live together in it.",
        "The enchanted flowers were never forbidden from growing. They just needed to be cultivated responsibly."
      ]
    }
  }
};