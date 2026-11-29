// CARS daily quizzes: six original half-sections twinning the cars questions of AAMC Practice Exams 1, 3 and 4 (in
// AAMC order; two halves make an untimed full section). Every question is a twin of one
// studied CARS Practice Test flashcard (`twin`: the card's twinOf): the same method, stem pattern and kind of choices, with
// a new scenario, names and numbers. Not AAMC material.
const CARS_POOL = [
{
  "id": "cars_half_1",
  "title": "CARS Quiz 1",
  "timeMin": 53,
  "order": [
    "p_carsq1_1",
    "p_carsq1_2",
    "p_carsq1_3",
    "p_carsq1_4",
    "p_carsq1_5"
  ],
  "passages": [
    {
      "id": "p_carsq1_1",
      "subj": "cars",
      "type": "passage",
      "topic": "CARS",
      "cats": [
        "CMP",
        "RBT",
        "RWT"
      ],
      "title": "Rule by general meeting",
      "passage": "The practical ideal of cooperative ownership is that the entire membership of a society should gather in general meeting and settle every question of its business by direct vote. Such an arrangement shrinks the room for hired management, since no salaried director stands between the members and their enterprise. Yet it provides no safeguard against the growth of a small ring of insiders who run the society from the back office. The professional manager does indeed lose his post, because his duties now fall to the members themselves. But a vast meeting is forever open to suggestion, and it bends easily to the fluent orator who knows how to move it; moreover, a body that hears no patient report and studies no accounts at leisure invites rash and ruinous resolutions, carried by whoever is loudest and most artful.\n\nA great assembly of members is more easily swayed than a small committee. Its assent arrives in a single rush, without reservations and without second thoughts. Once a speaker has won it over, the crowd has scant patience for the member who hesitates, and still less for the solitary objector. Crowded into one hall, several thousand members take alarm and enthusiasm from one another far more quickly than seven or eight persons gathered at a desk, who can lean toward one another and weigh the proposal quietly.\n\nWhoever has attended such meetings knows that the largest gatherings commonly approve a loan or a merger by acclamation, whereas the same members, if divided into committees of ten, would pause and ask for the figures. Even experienced tradesmen, assembled by the thousand, behave in this way. The meeting treats a large expense far more casually than the individual members would treat it in their own households. This is no passing mood but a rule of assemblies: inside the throng the single member disappears, and with him disappear his prudence and his feeling that the decision belongs to him.\n\nThe most serious objection to the economic sovereignty of the membership, however, is that it cannot be realized in practice. A whole society of members cannot make even the plainest business decision with the attention that sound management requires. The weakness of the general meeting, like the strength of the small committee, arises directly from the matter of numbers.\n\nA meeting of two thousand members already faces grave difficulties of space and of travel; a meeting of thirty thousand could find no hall large enough to seat it. A gathering of that size could not even be furnished with copies of a single balance sheet in less than a fortnight. Even supposing that the printing works and the railways grew far swifter than they are at present, how could such a crowd be brought together in one place, on an appointed day, as often as the affairs of a large business demand? Nor could any treasurer, however powerful his lungs, make his report audible to thirty thousand listeners.\n\nFurther obstacles, of a practical and managerial sort, prevent an entire membership from conducting its own business. If the boiler in a single bakery of the society must be replaced, it is absurd to expect every member from every district to visit the bakery, inspect the old boiler, and compare the prices of new ones with his own eyes. On the same grounds, in a great modern cooperative, the members as a body cannot direct each of the countless affairs that arise within it.",
      "questions": [
        {
          "q": "Which of the following statements from the passage most strongly indicates that the passage was written prior to the twenty-first century?",
          "choices": [
            "“[A] vast meeting is forever open to suggestion. . . .”",
            "“[T]he same members, if divided into committees of ten, would pause and ask for the figures.”",
            "“A gathering of that size could not even be furnished with copies of a single balance sheet in less than a fortnight.”",
            "“A whole society of members cannot make even the plainest business decision with the attention that sound management requires.”"
          ],
          "ans": 2,
          "cat": "CMP",
          "skill": "Foundations of Comprehension",
          "subj": "cars",
          "diff": "M",
          "twin": "pe1-cars:60",
          "exp": "1. Look for a limit that modern tools would remove. Copying one balance sheet taking “less than a fortnight” is that limit.\n2. The next sentence confirms it: “Even supposing that the printing works and the railways grew far swifter than they are at present.” Today a balance sheet is copied and sent in seconds.\n3. The vast-meeting line and the committees-of-ten line are true but not dated: crowds and small groups still behave this way.\n4. The whole-society line is about numbers, not technology, so it is not dated either.\n**Rule to reuse:** For “when was it written,” pick the line modern technology would fix.",
          "id": "p_carsq1_1_q1"
        },
        {
          "q": "Which of the following assertions in the passage does the author support with a practical example?",
          "choices": [
            "“[A] body that hears no patient report . . . invites rash and ruinous resolutions, carried by whoever is loudest and most artful.”",
            "“[I]t provides no safeguard against the growth of a small ring of insiders who run the society from the back office.”",
            "“The professional manager does indeed lose his post, because his duties now fall to the members themselves.”",
            "“[T]he members as a body cannot direct each of the countless affairs that arise within it.”"
          ],
          "ans": 3,
          "cat": "RWT",
          "skill": "Reasoning Within the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe1-cars:61",
          "exp": "1. Find the concrete case first: the bakery boiler. Members cannot all “visit the bakery, inspect the old boiler, and compare the prices.”\n2. The very next sentence draws the claim from it: “On the same grounds . . . the members as a body cannot direct each of the countless affairs.”\n3. The rash-resolutions line and the ring-of-insiders line are bare assertions; no case follows either one (true but not responsive).\n4. The manager line is backed by a reason (“because his duties now fall to the members”), not by an example.\n**Rule to reuse:** Find the concrete case first, then the claim it leads into.",
          "id": "p_carsq1_1_q2"
        },
        {
          "q": "Suppose the author were asked to advise a newly founded cooperative about how it should organize its decisions. Based on the passage, the author would probably recommend:",
          "choices": [
            "a sole director, in which every matter is decided by one general manager.",
            "a committee system, in which each matter is decided by a small panel of members.",
            "a general meeting, in which each matter is decided by all the members.",
            "a closed board, in which matters are decided by a few wealthy founding families."
          ],
          "ans": 1,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe1-cars:62",
          "exp": "1. The author praises small groups: “the strength of the small committee,” where members “weigh the proposal quietly” and “ask for the figures.”\n2. A committee of members keeps both things the author values: members decide, and they decide in small numbers.\n3. A general meeting is the opposite of the author's view; the whole passage attacks it.\n4. A closed board of founding families is the “small ring of insiders” the author warns against. A sole director drops the members altogether and is never what the author praises (out of scope).\n**Rule to reuse:** For “would recommend,” pick the option that fits all the author's worries.",
          "id": "p_carsq1_1_q3"
        },
        {
          "q": "Consider that some bodies are known as “cliques”; members of these secretive circles generally meet behind closed doors and follow a domineering, persuasive leader. Assume that all cliques have fewer than 30 members. This information would tend to weaken the passage's assertions about the:",
          "choices": [
            "power of fluent orators to sway large meetings.",
            "loss of prudence and personal responsibility in a crowd.",
            "difficulties involved in assembling an entire membership.",
            "greater prudence of small committees compared to large meetings."
          ],
          "ans": 3,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "D",
          "twin": "pe1-cars:63",
          "exp": "1. The new fact is about small groups: cliques have fewer than 30 members, yet they follow a domineering leader.\n2. The passage claims small groups are careful: seven or eight persons “weigh the proposal quietly.” A small group that just follows a leader cuts against that claim.\n3. Fluent orators and loss of prudence are claims about large crowds; facts about small cliques do not touch them (true but not responsive).\n4. Assembling a whole membership is a problem of space and travel, not of group behavior (out of scope).\n**Rule to reuse:** New info about small groups only hits claims about small groups.",
          "id": "p_carsq1_1_q4"
        },
        {
          "q": "When using the term “the economic sovereignty of the membership” (paragraph 4), the author seems to mean the ability of the members to:",
          "choices": [
            "elect the managers who will run their business.",
            "decide every question of their business themselves.",
            "study all the accounts in each separate matter.",
            "distinguish fluent orators from professional managers."
          ],
          "ans": 1,
          "cat": "CMP",
          "skill": "Foundations of Comprehension",
          "subj": "cars",
          "diff": "E",
          "twin": "pe1-cars:64",
          "exp": "1. The passage defines the ideal at the start: the members “settle every question of its business by direct vote.”\n2. Paragraph 4 restates it: the whole society tries to “make even the plainest business decision” itself.\n3. Electing managers is delegation, the opposite of what the term means.\n4. Studying all the accounts is what the meeting fails to do, not what the term means; telling orators from managers is never raised (out of scope).\n**Rule to reuse:** For a term's meaning, find where the passage defines or restates it.",
          "id": "p_carsq1_1_q5"
        }
      ]
    },
    {
      "id": "p_carsq1_2",
      "subj": "cars",
      "type": "passage",
      "topic": "CARS",
      "cats": [
        "RBT",
        "RWT",
        "CMP"
      ],
      "title": "Mementos and biographies",
      "passage": "Readers, taken as a class, must often strike authors as a puzzling disappointment. Why do they not keep to the bargain on which the whole enterprise rests, take up the book and read it through? Instead they ask for inscribed flyleaves, locks of hair, the spectacles worn at the last lecture, a cup of tea in the kitchen where the novels were drafted. This sort of devotion, meek in its manners and insatiable in its demands, is as much at home in the reading room as in the concert hall.\n\nThe craving for mementos is strong among the bookish, and it arrives with its own defense: anyone who cherishes the trifle, so the argument runs, must cherish the masterwork all the more. Take the walking stick of the novelist Arthur Penrose. When Penrose died at sixty-two, the gardener who had served him for a quarter century found himself sought out by a procession of pilgrims. Had he, they wished to know, kept any small thing of his master's? He would admit, with a show of hesitation, that he still owned the very stick Penrose had carried on the walks during which he plotted his last three novels. Of course, he could never part with it. He could, as events proved, part with it many times over, and by the time the gardener himself died the stick from those final walks was resting in enough parlors to furnish a modest umbrella stand.\n\nLiving novelists can at least learn to endure the homage of their admirers with good grace. The dead have no such defense. When the essayist Margaret Thorne died, her friend the poet Daniel Asher wrote that she had become “a guest in other people's houses.” From that day she would be explained and admired on terms she had never accepted, possessed by her readers with no means of reply:\n\nShe sleeps now in the attics of the curious,\nIs passed from hand to hand by those she never knew,\nPraised in a grammar that was never hers\nAnd sentenced by a court she did not choose.\n\nAuthors who live long enough learn to fear those houses and that court. Today their sentence is likely to include betrayal by the biographer: the interviews with former lovers, the hunt for the unpaid debt, the childhood traced in loving detail to explain every metaphor. The larger the name, the more certain the inquiry. A great author, we are reminded, belongs to everyone. Why should the private life be off limits?\n\nThe usual suspicion is that authors dread biography because the life contains scandals: the cruelty to a spouse, the drinking, the friend betrayed for a better review. No doubt that dread is part of it (though no more for novelists than for bishops or bankers), but the stronger motive lies elsewhere. It is an obstinate desire to keep the reader's eye on the work itself. A life is not, as the biographer supposes, the hidden source of the books. It is a jumble of habits, quarrels, and accidents, like everyone's life. What counts is the book the author decided to publish. Yet that book is quickly crowded out by the story of the person who wrote it. And even the biography written in admiration, fondly researched, can be one more gentle betrayal. What novelist, given the choice, would not prefer that you reread her chapters rather than pore over her quarrels?\n\nYou may feel intimate with an author when you stand in the parlor where she wrote and touch the arm of her chair, but true intimacy lies only in reading each sentence exactly as she chose to publish it. That act alone is honest; the rest is distraction, gossip, betrayal, admiration grown idle. The biography is simply stick collecting with an index.\n\nWe assure ourselves that the life illuminates the work, but I suspect we do not entirely believe it. The life offers neat and false explanations: he lost his father at nine, so the novel about a drowned sailor must be about his father. Only the books can explain the books. Perhaps, then, we want the life for some older and less reasonable motive. Likenesses between religion and reading are usually forced, yet the literary biography may have inherited the place once held by the lives of the saints, except that in our doubting age the reader no longer seeks the example of a blameless life but the details of a disordered one. The modern reader warms to the stumble rather than the virtue. And as the faithful once wore a saint's medal on a cord about the neck, so we keep the author's portrait on the shelf, though we expect no miracle from it.",
      "questions": [
        {
          "q": "The statement that “anyone who cherishes the trifle, so the argument runs, must cherish the masterwork all the more” (paragraph 2) functions in the passage to:",
          "choices": [
            "demonstrate that the motives of memento seekers are superior to those of biographers.",
            "convey the author's belief about the motives of memento seekers.",
            "explain the way memento seekers justify their habit to themselves.",
            "suggest that memento seeking is more respectable than it might seem."
          ],
          "ans": 2,
          "cat": "RWT",
          "skill": "Reasoning Within the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe1-cars:65",
          "exp": "1. Ask who holds the view. The craving “arrives with its own defense,” and “so the argument runs” hands the reasoning to the seekers.\n2. So the line reports how memento seekers excuse their habit.\n3. The author's belief is the trap: the author reports this view but mocks it with the stick story (a view the author reports but doesn't hold).\n4. Superior to biographers and more respectable both run opposite to the author's scorn.\n**Rule to reuse:** For a line's function, first ask who holds the view.",
          "id": "p_carsq1_2_q1"
        },
        {
          "q": "The story of Penrose's gardener (paragraph 2) is probably included in order to:",
          "choices": [
            "demonstrate that those who cherish the trifle also cherish the masterwork.",
            "expose the gardener as a swindler.",
            "establish the pervasiveness of the desire to collect an author's mementos.",
            "demonstrate the popularity of Penrose's novels."
          ],
          "ans": 2,
          "cat": "RWT",
          "skill": "Reasoning Within the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe1-cars:66",
          "exp": "1. The story follows the claim “The craving for mementos is strong among the bookish.”\n2. A “procession of pilgrims” bought enough sticks “to furnish a modest umbrella stand”: many people wanted a relic.\n3. Exposing the gardener is a side effect; the point is how many buyers there were (true but not responsive).\n4. Cherishing the masterwork is the seekers' excuse, which the author doubts; the novels' popularity is never the point (out of scope).\n**Rule to reuse:** An anecdote's purpose is the claim it follows.",
          "id": "p_carsq1_2_q2"
        },
        {
          "q": "The passage assertion that a dead author is “possessed by her readers with no means of reply” (paragraph 3) probably means that:",
          "choices": [
            "the author can no longer answer the public's response to her life and work.",
            "other authors will no longer dispute the author's opinions.",
            "readers will no longer pry into the author's private life.",
            "the author's admirers will buy up all of her books and mementos."
          ],
          "ans": 0,
          "cat": "CMP",
          "skill": "Foundations of Comprehension",
          "subj": "cars",
          "diff": "E",
          "twin": "pe1-cars:67",
          "exp": "1. Read the sentence around the phrase: she “would be explained and admired on terms she had never accepted.”\n2. “No means of reply” means she cannot answer how readers treat her life and work.\n3. Buying up books takes “possessed” literally; the point is that she cannot object.\n4. Other authors are never mentioned (out of scope), and readers prying more, not less, is the passage's point (opposite).\n**Rule to reuse:** Read the sentences around a phrase to fix its meaning.",
          "id": "p_carsq1_2_q3"
        },
        {
          "q": "Implicit in the use of the phrase “betrayal by the biographer” (paragraph 4) is the idea that the biographer:",
          "choices": [
            "often exposes the author's private life against the author's wishes.",
            "reveals the true sources of authors' works.",
            "offers no rewards to the curious reader.",
            "is only worthwhile when admiring its subject."
          ],
          "ans": 0,
          "cat": "CMP",
          "skill": "Foundations of Comprehension",
          "subj": "cars",
          "diff": "M",
          "twin": "pe1-cars:68",
          "exp": "1. “Betrayal” means someone's wishes are broken. Here the authors “learn to fear” the biographer.\n2. The biographer pursues “the interviews with former lovers, the hunt for the unpaid debt”: the private life the author wanted kept apart.\n3. True sources is the biographer's own belief, which the author rejects: a life is not “the hidden source of the books” (a view the author reports but doesn't hold).\n4. No rewards is too extreme; readers clearly enjoy biography. “Only worthwhile when admiring” runs opposite: even the admiring biography is “one more gentle betrayal.”\n**Rule to reuse:** A loaded word like “betrayal” tells you whose wishes are broken.",
          "id": "p_carsq1_2_q4"
        },
        {
          "q": "The novelist Rosa Lindqvist wrote her own life story and saw it published in her lifetime. These facts would appear to challenge which of the following assertions made in the passage?",
          "choices": [
            "Authors prefer that readers concentrate on the work itself rather than on the author's life.",
            "As they grow older, authors fear what biographers will do after their death.",
            "An author's life cannot explain the meaning of the author's work.",
            "Most readers are interested in owning mementos of their favorite authors."
          ],
          "ans": 0,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe1-cars:69",
          "exp": "1. The new fact is about an author's choice: she chose to put her own life before readers.\n2. That cuts against the claim that authors have “an obstinate desire to keep the reader's eye on the work itself.”\n3. Fear of biographers is not challenged; writing your own life is one way to control it (true but not responsive).\n4. Whether a life explains the work, and what readers collect, are not touched by her choice (out of scope).\n**Rule to reuse:** New info about a writer's choice challenges claims about writers' wishes.",
          "id": "p_carsq1_2_q5"
        },
        {
          "q": "According to the passage, if a reader who thinks highly of Thomas Hardy's novels came upon a new biography of Hardy, that reader should:",
          "choices": [
            "use the biography as a way of ascertaining the meaning of Hardy's novels.",
            "read the biography as a replacement for reading Hardy's novels.",
            "approach the biography as devoutly as the faithful once approached the lives of the saints.",
            "hesitate to read the biography, because to do so would be to betray Hardy."
          ],
          "ans": 3,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe1-cars:70",
          "exp": "1. Apply the author's verdict: biography is “betrayal,” and even an admiring one is “one more gentle betrayal.”\n2. So the author would have the reader hold back and return to the novels.\n3. Using the life to explain the novels is the opposite of “Only the books can explain the books.”\n4. Replacing the novels is the very crowding-out the author laments; approaching it like the lives of the saints takes up a comparison the author raises only to mock (opposite).\n**Rule to reuse:** For “should,” apply the author's own verdict to the new case.",
          "id": "p_carsq1_2_q6"
        },
        {
          "q": "According to the passage, a fan of Charlotte Brontë who buys a writing box that allegedly belonged to Brontë should:",
          "choices": [
            "accept the authenticity of the writing box without question.",
            "realize that the purchase has nothing to do with appreciating Brontë's work.",
            "investigate the authenticity of the writing box thoroughly before buying it.",
            "keep the writing box as faithfully as a believer keeps a saint's medal."
          ],
          "ans": 1,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe1-cars:71",
          "exp": "1. The author dismisses relics: “true intimacy lies only in reading each sentence”; the rest is “distraction.”\n2. So the box, real or fake, adds nothing to appreciating the novels.\n3. Investigating authenticity is the tempting trap: the stick story invites doubt, but even a genuine relic is beside the point (true but not responsive).\n4. Accepting without question and keeping it like a saint's medal both treat the relic as precious, the opposite of the author's view.\n**Rule to reuse:** When the author dismisses relics, real or fake doesn't matter.",
          "id": "p_carsq1_2_q7"
        }
      ]
    },
    {
      "id": "p_carsq1_3",
      "subj": "cars",
      "type": "passage",
      "topic": "CARS",
      "cats": [
        "RBT",
        "RWT",
        "CMP"
      ],
      "title": "Spain and the news from Paris",
      "passage": "News of the French Revolution reached a Spain that had long been trying to keep itself as it was, even after a generation of royal ministers had pressed for new roads, new canals, and economic societies devoted to useful knowledge. The mountain wall of the Pyrenees made the journey of French print to Madrid long and uncertain; under the chief minister, the count of Floridablanca, troops and customs guards were posted along the frontier to stop French papers; and within the kingdom the officers of the Inquisition and the royal censors stood like sentries at a monastery door, ready to seize any page that cast doubt on crown or Church.\n\nLower down stood other guardians of the old order: the great mass of peasants, shepherds, muleteers, and laborers, most of whom could not read, who were attached to their inherited faith, consoled by its processions, stirred by its feast days, and protected, as they believed, by its saints. Higher up were the grandees and lesser nobles, lords of vast estates, and the court of Charles IV, a genial king who left the business of government to his ministers. All of them looked on the Church as the needed pillar of personal morals, public peace, and the sacred authority of the crown.\n\nBetween these guardians moved a small band of skeptics (lawyers, officials, a few professors at Salamanca, merchants of Cádiz, some members of the economic societies, even a noble or two) who resented the dead hand of custom, read Rousseau and Voltaire behind locked doors, and dreamed of lighter taxes, a freer press, schools for the poor, and a seat among the nations of progress.\n\nUpon those skeptics, those devout peasants, those uneasy ministers and inquisitors, the news from Paris, however filtered it arrived, came as a thrilling or a dreadful sign. A few bold spirits rejoiced openly; copies of French tracts passed from student to student; a young secretary of the Spanish embassy in Paris, who may have heard Mirabeau speak, was said to have drunk publicly to the new constitution; and forbidden pamphlets were slipped under doors in Madrid.\n\nBut as the French king's authority crumbled, Floridablanca saw the danger to his own master. He turned on the reformers of Spain with icy determination. Gaspar Melchor de Jovellanos was sent away from court to Asturias, and the financier Francisco Cabarrús was thrown into prison. The Inquisition was urged to hunt down French writings, and foreigners living in Spain were made to register with the authorities and swear loyalty to the crown. Floridablanca fell from office in 1792, but the policy of fear outlasted him. After Louis XVI was executed in January 1793, Spain went to war against the French Republic and fared badly. Charles's new favorite, Manuel Godoy, made peace at Basel in 1795 and was hailed as the Prince of the Peace. In 1796, at San Ildefonso, he went further and bound Spain in alliance to the very republic it had fought. The alliance drew Spain into war with Britain, whose fleets soon cut Spain off from the silver and trade of its American empire.",
      "questions": [
        {
          "q": "Which of the following groups played a role in conserving the older social, religious, and political order in Spain?\n\nI. Peasants\nII. Lawyers\nIII. The royal court",
          "choices": [
            "II only",
            "III only",
            "I and III only",
            "II and III only"
          ],
          "ans": 2,
          "cat": "CMP",
          "skill": "Foundations of Comprehension",
          "subj": "cars",
          "diff": "E",
          "twin": "pe1-cars:72",
          "exp": "1. Rule each numeral in or out first.\n2. I is in: the peasants are “other guardians of the old order.” III is in: the court looked on the Church as “the needed pillar” of the crown's authority.\n3. II is out: lawyers head the list of the “small band of skeptics.”\n4. III only misses the peasants; any choice with II includes a reform group.\n**Rule to reuse:** For Roman numerals, rule each one in or out before looking at choices.",
          "id": "p_carsq1_3_q1"
        },
        {
          "q": "It may be inferred from the passage that Spain might have avoided the hostility of Britain if it had:",
          "choices": [
            "not entered into an alliance with the French Republic.",
            "supported the French Revolution more enthusiastically.",
            "not imprisoned Francisco Cabarrús.",
            "not gone to war against France in 1793."
          ],
          "ans": 0,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe1-cars:73",
          "exp": "1. Find the cause the passage names: “The alliance drew Spain into war with Britain.”\n2. Undo that cause and the war with Britain goes with it.\n3. Supporting the Revolution more would only bring Spain closer to France (opposite).\n4. Cabarrús's arrest and the 1793 war are real events, but the passage never links either to Britain (out of scope).\n**Rule to reuse:** To avoid an outcome, undo the cause the passage names.",
          "id": "p_carsq1_3_q2"
        },
        {
          "q": "Which of the following consequences would have been most likely had the Church ceased to support the crown?",
          "choices": [
            "The peasants would have fallen away from the Church.",
            "The lawyers would have taken over the former political role of the Church.",
            "Reform could have been held back without Floridablanca's harsh measures.",
            "Floridablanca would have included priests among his political suspects."
          ],
          "ans": 3,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe1-cars:74",
          "exp": "1. Floridablanca's pattern: whoever casts “doubt on crown or Church” becomes a target; he “turned on the reformers.”\n2. A Church that stopped backing the crown would be a threat, so its clergy would join his suspects.\n3. The peasants loved the Church's “processions,” “feast days,” and “saints,” not its politics, so they need not leave it (out of scope).\n4. Lawyers taking over the Church's role has no support; reform being easier to stop runs opposite, since the crown would lose a key prop.\n**Rule to reuse:** For “what would happen,” extend the actor's pattern to the new case.",
          "id": "p_carsq1_3_q3"
        },
        {
          "q": "Which of the following facts cited in the passage gives the strongest support for the claim that Spanish reformers were in the minority politically?",
          "choices": [
            "The king and his court were opposed to them.",
            "Leading reformers were exiled or imprisoned.",
            "The Inquisition was still active in Spain.",
            "The peasants were politically conservative."
          ],
          "ans": 3,
          "cat": "RWT",
          "skill": "Reasoning Within the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe1-cars:75",
          "exp": "1. The claim is about numbers: reformers were few.\n2. The peasants were “the great mass” of the people, and they were guardians of the old order. If the masses were against reform, reformers were a minority.\n3. The court, the arrests, and the Inquisition show that reformers were weak or watched, not that they were few (true but not responsive).\n**Rule to reuse:** Match the evidence to the exact claim: here, numbers.",
          "id": "p_carsq1_3_q4"
        },
        {
          "q": "In 1812, while Spain fought the armies of Napoleon, an assembly meeting at Cádiz drafted a constitution that sharply limited the powers of the king. Together with information in the passage, this fact most clearly indicates that:",
          "choices": [
            "Floridablanca had good reason to fear that new ideas from abroad would undermine royal power.",
            "the Church had lost its stabilizing social influence.",
            "the policies of Britain had become increasingly popular in Spain.",
            "the merchants of Cádiz were coming into the social and political mainstream."
          ],
          "ans": 0,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe1-cars:76",
          "exp": "1. The passage: Floridablanca feared that French ideas would endanger “his own master,” the king.\n2. The new fact: within a generation, a Spanish assembly did limit the king's powers. Together they show his fear was well founded.\n3. The Church's influence and British policy are not mentioned in the new fact (out of scope).\n4. The Cádiz merchants are the trap: the city matches, but the fact is about an assembly, not about merchants.\n**Rule to reuse:** New fact plus passage: pick the claim the two together confirm.",
          "id": "p_carsq1_3_q5"
        },
        {
          "q": "Which of the following facts most strongly supports the author's image of Floridablanca as resistant to change after 1789?",
          "choices": [
            "He died in Seville in 1808 while presiding over a wartime council.",
            "In 1791 he suspended nearly every newspaper in the kingdom except the official ones.",
            "He had served earlier as ambassador to the papal court in Rome.",
            "He held the office of chief minister for about fifteen years."
          ],
          "ans": 1,
          "cat": "RWT",
          "skill": "Reasoning Within the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe1-cars:77",
          "exp": "1. Support for a trait must show him acting on it. Shutting down the press is an act that blocks new ideas.\n2. That matches the image of a minister who “turned on the reformers of Spain with icy determination.”\n3. His death in Seville and his years in Rome say nothing about change (true but not responsive).\n4. A long time in office sounds like stability, but it does not show him blocking anything.\n**Rule to reuse:** Support for a trait must show the person acting on it.",
          "id": "p_carsq1_3_q6"
        },
        {
          "q": "The author implies that the young embassy secretary drank to the new constitution because of genuine sympathy for its ideals. Alternatively, the secretary's action could be explained as indicating that:",
          "choices": [
            "living in France, he was in fear of the new revolutionary authorities.",
            "his life outside of Spain had broadened his political sympathies.",
            "he was at odds with the harsh policies of Floridablanca.",
            "he held no settled political loyalties of any kind."
          ],
          "ans": 0,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "D",
          "twin": "pe1-cars:78",
          "exp": "1. The passage's reason is sympathy: he “may have heard Mirabeau speak.” An alternative must give a different motive.\n2. Fear fits: a Spanish official living in revolutionary Paris might toast in public to stay safe.\n3. Broadened sympathies and opposition to Floridablanca are still genuine sympathy, the same reason restated.\n4. No loyalties at all is too extreme, and nothing in the passage points to it.\n**Rule to reuse:** For “alternatively,” cut every choice that restates the passage's reason.",
          "id": "p_carsq1_3_q7"
        }
      ]
    },
    {
      "id": "p_carsq1_4",
      "subj": "cars",
      "type": "passage",
      "topic": "CARS",
      "cats": [
        "RBT",
        "CMP",
        "RWT"
      ],
      "title": "The culture of artificial light",
      "passage": "Artificial light is a medium without limits: anything can be lit, and every end can be served by lighting it. Darkness hides things from one another, but lamps reveal them and bind them into a single scene. Under a floodlight, a grain silo becomes the backdrop of a fashion advertisement. Two convictions sustain the widespread American belief that whatever is visible deserves a lamp: nothing should remain in shadow; nothing should pass unseen.\n\nBathed in a spotlight, any object takes on glamour or seems to demand a second look; a rusted pump becomes a sculpture. The lamp lets anyone make judgments of beauty, interest, or importance, to say “that would look stunning lit up.” Light can also be useful, assisting surgery, inspection, and pursuit. Lamps serve the instrumental outlook by exposing details that allow quick, well-informed action for many ends: a searchlight can find a swimmer in a night sea; an operating lamp can reveal a bleeding vessel.\n\nThe aesthetic and the instrumental outlooks pull our attitudes toward people and places in opposite directions, a tension built into any society that divides the sphere of private enjoyment and display from the sphere of surveillance and public order. Lighting serves both spheres admirably. Lamps stage and flatter the scenes of that imagined territory called personal life. Lamps also extend sight on behalf of authority: of the state, of commerce, of medicine.\n\nA market economy needs a culture flooded with light. It must produce neon signs, glowing screens, and endless shop windows to hold shoppers' eyes and draw them inside. It must also watch without pause (parking lots under sodium lamps, warehouses lit all night, the floodlit perimeter of every plant), the better to protect property, extend working hours, maintain order, and create jobs. Ideally, the lamp's twin powers serve both needs: to make the world enchanting and to make it watchable. Light presents the world in the double form that commerce demands: as spectacle to dazzle the public, and as visibility to aid those in charge. What a society chooses to light reveals its ruling convictions. In the U.S., a new fashion is announced by a new glow in the shop window. The freedom to pick among bright displays is confused with freedom itself. This narrowing of political liberty into the liberty to shop requires the endless installing and switching on of lights.\n\nConsumption itself supplies the final motive for lighting everything in a commercial society. To consume is to burn, to use up, and so to need more. As displays are lit and seen, viewers demand ever brighter ones; signs are replaced with more dazzling signs and forgotten within a season. Artificial light is both cure and disease. It lays over the world a manufactured glow that supports a fading sense of what is vivid. Yet in doing so it dims the real world further, making candlelight or a starry field seem faint and dreary beside it.\n\nThe rising tide of manufactured brightness, never exhausted by the waste of consumption, can bleach out and finally erase the very world it illuminates. Because lamps now imitate daylight more faithfully than anyone predicted, the line between night and day, between the lit and the natural, grows harder to find. What is needed is an ecology of illumination, one that would ration manufactured light and protect natural darkness alike, until the lit world and the unlit one stand again in some proportion.",
      "questions": [
        {
          "q": "The author's main purpose in exploring the aesthetic and the instrumental approaches to artificial light is to suggest that an ecology of illumination must:",
          "choices": [
            "allow ordinary people to make judgments about beauty.",
            "increase constantly the production of dazzling displays.",
            "solve the problem of the continual proliferation of artificial light.",
            "develop a coherent ideology to facilitate the task of governing."
          ],
          "ans": 2,
          "cat": "CMP",
          "skill": "Foundations of Comprehension",
          "subj": "cars",
          "diff": "M",
          "twin": "pe1-cars:79",
          "exp": "1. A proposed cure answers the problem just named: “The rising tide of manufactured brightness . . . can bleach out and finally erase the very world it illuminates.”\n2. The ecology “would ration manufactured light,” so it must curb the spread of light.\n3. Judging beauty already happens (“The lamp lets anyone make judgments of beauty”), so it is not the goal (true but not responsive).\n4. More dazzling displays is the opposite of rationing; an ideology for governing is never proposed (out of scope).\n**Rule to reuse:** A proposed cure must answer the problem the author just named.",
          "id": "p_carsq1_4_q1"
        },
        {
          "q": "The author's analysis of artificial light rests on the assumption that a market society separates:",
          "choices": [
            "advertising from spectacle.",
            "private enjoyment from public order.",
            "diseases that afflict society from their cures.",
            "political freedom from the freedom to shop."
          ],
          "ans": 1,
          "cat": "CMP",
          "skill": "Foundations of Comprehension",
          "subj": "cars",
          "diff": "M",
          "twin": "pe1-cars:80",
          "exp": "1. The premise is stated as a given: any society “that divides the sphere of private enjoyment and display from the sphere of surveillance and public order.”\n2. The whole analysis builds on that split: light as spectacle and light as visibility.\n3. Political freedom and shopping freedom are paired, but one is narrowed into the other, not kept separate (opposite).\n4. Advertising and spectacle go together in the passage; light is called “both cure and disease,” so cure and disease are joined, not split.\n**Rule to reuse:** For an assumption, find the premise the author states as a given.",
          "id": "p_carsq1_4_q2"
        },
        {
          "q": "Which of the following best exemplifies the author's assertion that, according to the instrumental approach, lamps can expose details that allow quick, well-informed action?",
          "choices": [
            "String lights hung for a family's backyard wedding",
            "A light show that tells an amusing story",
            "Illuminated billboards in campaigns to discourage drunk driving",
            "Floodlights at a mountain pass that let rescuers spot stranded drivers"
          ],
          "ans": 3,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "E",
          "twin": "pe1-cars:81",
          "exp": "1. Check every part of the claim: light that exposes details and allows quick, well-informed action.\n2. Rescue floodlights expose stranded drivers so rescuers can act at once, like the searchlight that “can find a swimmer in a night sea.”\n3. Wedding lights and a light show are aesthetic uses, not instrumental ones (opposite).\n4. Billboards are useful, but they expose nothing and prompt no quick action (true but not responsive).\n**Rule to reuse:** Check every word of the claim against the example.",
          "id": "p_carsq1_4_q3"
        },
        {
          "q": "Which of the following passage assertions suggests most strongly that the author is critical of market society?",
          "choices": [
            "The freedom to pick among bright displays is confused with freedom itself.",
            "Manufactured light makes the real world seem faint.",
            "A new fashion is announced by a new glow in the shop window.",
            "Personal life is an imagined territory."
          ],
          "ans": 0,
          "cat": "RWT",
          "skill": "Reasoning Within the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe1-cars:82",
          "exp": "1. The line must judge market society itself. “Confused with freedom itself” says the market's idea of freedom is a mistake.\n2. The next sentence sharpens it: political liberty is narrowed “into the liberty to shop.”\n3. Light making the world seem faint is critical, but of light, not of market society.\n4. The shop-window line is neutral description, and the imagined-territory line is about personal life (true but not responsive).\n**Rule to reuse:** For “critical of X,” the line must judge X, not something near it.",
          "id": "p_carsq1_4_q4"
        },
        {
          "q": "Suppose an artist created a gallery installation built entirely from police searchlights and ambulance beacons. This exemplifies the passage assertion that:",
          "choices": [
            "a grain silo can be used to sell fashion.",
            "market societies use lighting to help officials keep order.",
            "any lit object, regardless of purpose, may be seen as art.",
            "market societies must provide abundant spectacle."
          ],
          "ans": 2,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe1-cars:83",
          "exp": "1. Ask what role the lights play in the new case: police and ambulance lights, made for use, now serve as art.\n2. That matches “Bathed in a spotlight, any object takes on glamour,” as when “a rusted pump becomes a sculpture.”\n3. Helping officials keep order is what the lights normally do, but in the gallery they serve art (true but not responsive).\n4. The silo is about selling, not art; abundant spectacle is about commerce, not about useful objects turned into art.\n**Rule to reuse:** Ask what role the item plays in the new case.",
          "id": "p_carsq1_4_q5"
        },
        {
          "q": "Based on passage information, one can infer that implementing the author's proposed ecology of illumination (final paragraph) would most likely include suggestions for:",
          "choices": [
            "limiting the use of display lighting in museum galleries.",
            "discouraging the use of neon signs in shopping districts.",
            "increasing police use of searchlights to track suspected criminals.",
            "decreasing government support of art that might offend the public."
          ],
          "ans": 1,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe1-cars:84",
          "exp": "1. The passage names the problem: commerce “must produce neon signs, glowing screens, and endless shop windows,” and displays are replaced “with more dazzling signs.”\n2. Rationing that light means discouraging neon signs where people shop.\n3. Museum lighting would cut light too, but the passage targets consumer display, not museums (out of scope).\n4. More police searchlights adds light (opposite); offensive art is never discussed (out of scope).\n**Rule to reuse:** Pick the case the passage itself names as the problem.",
          "id": "p_carsq1_4_q6"
        },
        {
          "q": "Recent technological developments like store lighting that tracks shoppers' movements for security staff and surgical lamps that help reveal hidden tumors have refined and extended the lamp's capacity to reveal. Which passage assertion does this information support most strongly?",
          "choices": [
            "Lamps can expose the private, personal lives of individuals.",
            "Market consumption requires the unlimited installation of lights.",
            "Artificial light is a means of washing out the world and making it seem dreary.",
            "Artificial light can be used both to control and to benefit society."
          ],
          "ans": 3,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe1-cars:85",
          "exp": "1. The new info has two parts: tracking shoppers is control; revealing tumors is benefit.\n2. Only one claim covers both parts: light serves “authority: of the state, of commerce, of medicine.”\n3. Exposing private lives fits the tracking lights but not the surgical lamp (true but not responsive).\n4. Unlimited installation and washing out the world fit neither medical use (out of scope).\n**Rule to reuse:** Pick the claim that fits every piece of the new info.",
          "id": "p_carsq1_4_q7"
        }
      ]
    },
    {
      "id": "p_carsq1_5",
      "subj": "cars",
      "type": "passage",
      "topic": "CARS",
      "cats": [
        "RWT",
        "RBT",
        "CMP"
      ],
      "title": "Two teachers per classroom",
      "passage": "Of the many plans for raising student achievement, few seem as reasonable or as appealing as placing two certified teachers, rather than one, in every classroom. Yet pairing teachers has one obvious disadvantage: it costs a great deal. A second salary must be paid for every room, benefits and pensions double along with it, and districts must recruit and train a much larger staff. Such costs can far outstrip those of other reforms, such as new reading programs or stipends to keep experienced teachers in hard-to-staff schools. So before hiring a second teacher for each class, officials ought to ask several questions. Does a second teacher really raise achievement? If so, under what conditions is the effect greatest? And most important, how big is the effect?\n\nAvailable records, such as surveys of district staffing, show that over the last few decades the number of adults per classroom has risen in many school systems. National test results, however, show no matching gain over the same years. But these numbers do not prove that pairing teachers does nothing for learning. The effects of a second teacher are difficult to untangle from the many other forces acting on student performance. To untangle them, researchers need controlled experiments that assign large numbers of students and teachers, at random, to classrooms with one teacher or two. Several such experiments have now been completed. Most found that pairing can help, mainly for younger children, and only under certain conditions.\n\nThe usual assumption about pairing is that it gives each child more individual attention. It also allows teachers to split a class into small groups, to work closely with struggling readers, and to attempt demanding activities, such as experiments that require two adults to supervise. Where attention is not in short supply, then, any gains from pairing probably arise mainly from the ways teachers exploit the second adult. Yet studies have found that paired teachers rarely alter their practice. Even a week of joint training in small-group instruction did not lead participants to divide their classes. Instead, one teacher typically leads the whole class while the other circulates, grades papers, or handles discipline. Each child receives a few more moments of adult notice, but the change is much too slight to account for any substantial gains in achievement.\n\nHow, then, should we account for the gains that pairing does yield? One likely answer is that some teachers, who already prefer methods built around small groups, thrive when a partner makes those methods workable. Their stronger results raise the average. This account agrees with the finding that large gains from pairing appear in kindergarten and first grade but fade rather than accumulate in later years. Kindergarten and first-grade teachers commonly depend on approaches that require several small groups working at once, such as reading circles, activity stations, and guided play.\n\nAlthough pairing teachers does appear to raise achievement in the early grades, no one has weighed its costs and benefits against those of other reforms, such as longer school years or new curricula. Legislators and school boards need much stronger evidence on the relative costs and benefits before they can decide sensibly. One hopes they get it before spending billions more on second teachers in ways that lift achievement wastefully, or not at all.",
      "questions": [
        {
          "q": "The central thesis of the passage is that classrooms with two teachers:",
          "choices": [
            "can improve academic achievement under some conditions but may not be the most effective way to do so.",
            "improve academic achievement when teachers use methods built around small groups.",
            "improve academic achievement only in the early elementary grades.",
            "are less efficient than other means of improving academic achievement."
          ],
          "ans": 0,
          "cat": "CMP",
          "skill": "Foundations of Comprehension",
          "subj": "cars",
          "diff": "M",
          "twin": "pe1-cars:86",
          "exp": "1. The thesis must cover start, middle and end: costs are high, pairing “can help . . . only under certain conditions,” and its value against other reforms is unknown.\n2. Only “can improve . . . but may not be the most effective way” holds both halves.\n3. Small-group methods and the early grades are details from the middle, not the whole argument (true but not responsive).\n4. “Less efficient” is too strong: “no one has weighed its costs and benefits against those of other reforms.”\n**Rule to reuse:** The thesis choice must cover the passage's start, middle and end.",
          "id": "p_carsq1_5_q1"
        },
        {
          "q": "The assertion that pairing requires paying a second salary for every room (first paragraph) plays which of the following roles in the passage?",
          "choices": [
            "It establishes that pairing is the most expensive way to improve education.",
            "It provides an explanation for the substantial costs of pairing teachers.",
            "It is a conclusion supported by the observation that pairing teachers is quite expensive.",
            "It establishes the need for more controlled studies on the cost-effectiveness of pairing."
          ],
          "ans": 1,
          "cat": "RWT",
          "skill": "Reasoning Within the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe1-cars:87",
          "exp": "1. Ask: reason or conclusion? The claim “it costs a great deal” comes first; the second salary follows as the reason.\n2. So the salary line explains why pairing is costly.\n3. Calling it a conclusion supported by the cost reverses the logic: the salary causes the cost.\n4. “Most expensive” is too extreme (the passage says only “can far outstrip”); the need for studies comes later, from the test data, not from salaries.\n**Rule to reuse:** Ask whether a line gives a reason or draws a conclusion.",
          "id": "p_carsq1_5_q2"
        },
        {
          "q": "The observation that some teachers prefer methods built around small groups (paragraph 4) is used to support which of the following assertions from the passage?",
          "choices": [
            "Large gains from pairing appear in kindergarten and first grade but fade rather than accumulate in later years.",
            "Paired teachers rarely alter their practice.",
            "Pairing allows teachers to split a class into small groups, work closely with struggling readers, and attempt demanding activities.",
            "When classrooms are paired, the stronger results of teachers who already prefer small-group methods raise the average."
          ],
          "ans": 3,
          "cat": "RWT",
          "skill": "Reasoning Within the Text",
          "subj": "cars",
          "diff": "D",
          "twin": "pe1-cars:88",
          "exp": "1. The observation is followed at once by the claim it supports: “Their stronger results raise the average.”\n2. That claim answers the paragraph's question: what explains the gains pairing does yield.\n3. The early-grade finding comes next, but it is evidence that fits the account, not the claim being supported (true but not responsive).\n4. Rarely altering practice and splitting a class come from paragraph 3, before the observation is made.\n**Rule to reuse:** The claim an observation supports usually comes right after it.",
          "id": "p_carsq1_5_q3"
        },
        {
          "q": "Assume that in a particular state, teachers at all grade levels rely on reading circles and activity stations that require several small groups working at once. The passage suggests that in this state, pairing teachers would probably:",
          "choices": [
            "be more beneficial than alternative educational reforms.",
            "improve student performance only in the early elementary grades.",
            "not substantially improve student performance on average.",
            "improve student performance at all grade levels."
          ],
          "ans": 3,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe1-cars:89",
          "exp": "1. The passage's cause: gains come from teachers who use small-group methods, and in the early grades that is most teachers.\n2. In this state every grade uses those methods, so the gains should spread to every grade.\n3. Only the early grades is true in the passage, but only because later teachers teach differently; here they don't.\n4. Better than other reforms is out of scope (no one has compared them); no gain on average runs opposite to the passage's logic.\n**Rule to reuse:** When the cause spreads, the effect spreads with it.",
          "id": "p_carsq1_5_q4"
        },
        {
          "q": "Which of the following findings would most weaken the author's explanation of the observed effects of pairing teachers?",
          "choices": [
            "Pairing in the early grades is effective regardless of whether the teachers use small-group methods.",
            "Higher teacher pay produces much greater improvements in student performance than does pairing at all grade levels.",
            "When teachers use small-group methods, achievement typically improves regardless of the number of adults in the room.",
            "Achievement levels are often low even when teachers use small-group methods."
          ],
          "ans": 0,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "D",
          "twin": "pe1-cars:90",
          "exp": "1. The author's explanation: gains come from teachers who already prefer small-group methods.\n2. If pairing works whether or not teachers use those methods, the effect appears without the proposed cause, so the explanation fails.\n3. Higher pay hurts the policy, not the explanation (true but not responsive).\n4. Methods working without a second adult, and low scores in some small-group rooms, do not show what causes pairing's gains (out of scope).\n**Rule to reuse:** Effect without the proposed cause weakens the explanation.",
          "id": "p_carsq1_5_q5"
        }
      ]
    }
  ],
  "standalones": []
},
{
  "id": "cars_half_2",
  "title": "CARS Quiz 2",
  "timeMin": 37,
  "order": [
    "p_carsq2_1",
    "p_carsq2_2",
    "p_carsq2_3",
    "p_carsq2_4"
  ],
  "passages": [
    {
      "id": "p_carsq2_1",
      "subj": "cars",
      "type": "passage",
      "topic": "CARS",
      "cats": [
        "CMP",
        "RBT",
        "RWT"
      ],
      "title": "Rooted architects",
      "passage": "As members of the international design profession, that imagined republic of the drafting table, architects are expected to owe no allegiance to any particular stretch of country; they are meant to belong to the placeless world of forms, movements, and universal principles, not to the stubbornly specific world of floodplains, prevailing winds, and the building customs of a single coast. Most architects win their commissions through national or international competitions, and while they may prefer one landscape to another, most go wherever a client will pay.\n\nThough most Americans still live and work in buildings that stand in their own home regions, those buildings are designed by this cosmopolitan company of visitors. It would be surprising if the restlessness of the designing class did not shape the expectations of its clients, who are, after all, the most influential patrons of the built environment. Architecture should certainly widen its users' sense of what a building can be, yet surely it owes them something further. Whatever we call that something, one thing seems clear: footloose architects are systematically blind to an essential part of a full human life, the very life that good building is meant to shelter. They cannot see the value of attachment to a place.\n\nThis blindness privileges the language of the universal over the language of the particular. It manages this only by ignoring the possibility that, because the problems of dwelling arrive not in the abstract but as concrete, local difficulties, their solutions must also be local and particular. If we cannot remove the sources of this blindness, we can soften its consequences. That may even be the better path, since it allows us to keep what is worthwhile in the cosmopolitan outlook and in the regional one alike.\n\nFirst, the profession must overcome its prejudice against the homegrown, so that firms do not treat having trained and worked elsewhere as an unwritten condition of partnership. That prejudice is evident in the case of one young architect who grew up in a delta farming town, studied at the state university an hour away, and designed barns and clinics for her neighbors for years as an independent practitioner, only to be told by a senior partner that her work was “too provincial” for the firm.\n\nSecond, architects should give genuine weight to local knowledge. Not grand theories of form imported from distant capitals, but close studies of how particular towns actually use their buildings; not glossy generalizations that hover above residents' experience and beyond their power to dispute, but specific observations that residents can verify for themselves; not secondhand claims from the social sciences accepted on faith, but conditions measured on the site, directly and skeptically: these are the materials of a rooted architecture. Treating the surrounding town as a second client will tend to dissolve the artificial wall between the roles of occupant and citizen, so that the attentiveness people bring to their own rooms carries over into civic life.\n\nFinally, architects ought to pursue a double citizenship: in the world of ideas and design, of course, and equally in the tangible world of watersheds, frost lines, migrating birds, native grasses, and the long webs by which one living thing sustains another. What we need is a generation of cosmopolitan architects willing to live where they build and to build where they live, architects prepared to settle and to cultivate an intimacy with place. Their buildings, and the lives they lead, could then demonstrate how to keep near and far, particular and universal, concrete and abstract in fruitful tension. At a moment when humanity's relations with the natural world call for such patient, long-sighted care, architects fail both their clients and the generations who will inherit their buildings if they offer anything less.",
      "questions": [
        {
          "q": "Which of the following underlying assumptions about architects is implied by the passage argument?",
          "choices": [
            "Most of them are generalists, not specialists.",
            "Most of them lack a preference for particular landscapes.",
            "Most of them care more about ideas than they do about actual places.",
            "Most of them in the U.S. studied architecture outside their home states."
          ],
          "ans": 2,
          "cat": "CMP",
          "skill": "Foundations of Comprehension",
          "subj": "cars",
          "diff": "M",
          "twin": "pe1-cars:91",
          "exp": "1. Every paragraph needs one belief: architects belong to “the placeless world of forms” and are “blind to” the value of place.\n2. So the argument assumes they care more about ideas than about real places.\n3. Lacking a preference for landscapes is contradicted: “they may prefer one landscape to another” (opposite).\n4. Generalists and where they studied are never claimed about most architects (out of scope).\n**Rule to reuse:** An assumption is what every paragraph needs to be true.",
          "id": "p_carsq2_1_q1"
        },
        {
          "q": "To fulfill the author's view of an exemplary architect, which of the following subject areas would be most useful for hospital architects to know outside of their specialty?",
          "choices": [
            "Statistics",
            "Sociology",
            "Art history",
            "Ecology"
          ],
          "ans": 3,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "E",
          "twin": "pe1-cars:92",
          "exp": "1. Use the author's own list: “watersheds, frost lines, migrating birds, native grasses, and the long webs by which one living thing sustains another.”\n2. That list is ecology.\n3. Sociology is the trap: it studies towns, but the author distrusts “secondhand claims from the social sciences accepted on faith.”\n4. Statistics and art history appear nowhere in the author's picture of the ideal architect (out of scope).\n**Rule to reuse:** Match the new choice to the author's own list of what matters.",
          "id": "p_carsq2_1_q2"
        },
        {
          "q": "Which of the following points in the passage is supported by a concrete example?",
          "choices": [
            "Most architects win their commissions through national or international competitions.",
            "Firms are prejudiced against making partners of architects who trained and worked in their home regions.",
            "Treating the surrounding town as a second client will blur the line between “occupant” and “citizen.”",
            "Most Americans live and work in buildings that stand in their own home regions."
          ],
          "ans": 1,
          "cat": "RWT",
          "skill": "Reasoning Within the Text",
          "subj": "cars",
          "diff": "E",
          "twin": "pe1-cars:93",
          "exp": "1. Find the concrete case first: the young architect from “a delta farming town” who was told her work was “too provincial” for the firm.\n2. The case is attached to the claim right before it: the profession's “prejudice against the homegrown.”\n3. The occupant-citizen line is a prediction with no case attached.\n4. Competitions and where Americans live are bare statements of fact, with no example given (true but not responsive).\n**Rule to reuse:** Find the concrete case first, then the claim it is attached to.",
          "id": "p_carsq2_1_q3"
        },
        {
          "q": "The author would most likely favor a design commission that:",
          "choices": [
            "emphasized visits to the site over research in libraries.",
            "crossed disciplines and combined sculpture with building.",
            "shaped a valley school around a year spent measuring its floods and winds.",
            "required a year of work at a branch office in another country."
          ],
          "ans": 2,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe1-cars:94",
          "exp": "1. The author values local knowledge, “conditions measured on the site,” and the natural world of “watersheds” and winds.\n2. A school shaped by a year of measuring one valley's floods and winds meets all of these.\n3. Site visits are hands-on, but nothing ties them to knowing one place deeply (true but not responsive).\n4. Mixing sculpture and building is out of scope; a year abroad is the footloose pattern the author criticizes (opposite).\n**Rule to reuse:** Pick the option that meets all of the author's values, not just one.",
          "id": "p_carsq2_1_q4"
        },
        {
          "q": "Based on information in the passage, which of the following would be the most likely reason behind the author's suggested reforms of the profession?",
          "choices": [
            "To attend more carefully to the relationship between people and the natural world around their buildings",
            "To encourage clients to hire architects from their own home regions",
            "To replace a cosmopolitan profession with one that builds only for local needs",
            "To favor the language of the particular over the language of the universal"
          ],
          "ans": 0,
          "cat": "CMP",
          "skill": "Foundations of Comprehension",
          "subj": "cars",
          "diff": "M",
          "twin": "pe1-cars:95",
          "exp": "1. Read the closing justification: “humanity's relations with the natural world call for such patient, long-sighted care.”\n2. The reforms aim at closer attention to people and the natural world around them.\n3. Hiring locals is one step in the reforms, not the reason behind them (true but not responsive).\n4. Replacing the cosmopolitan and favoring the particular are too extreme: the author wants to keep both “in fruitful tension.”\n**Rule to reuse:** For “reason behind reforms,” read the author's closing justification.",
          "id": "p_carsq2_1_q5"
        },
        {
          "q": "The passage discussion of local knowledge (paragraph 5) assumes which of the following?",
          "choices": [
            "Residents lack the ability to judge “close studies of how particular towns actually use their buildings.”",
            "Material drawn from the social sciences should not be part of rooted architecture.",
            "There is an “artificial wall between the roles of occupant and citizen.”",
            "Architects have traveled to distant places more often than have the clients they serve."
          ],
          "ans": 2,
          "cat": "CMP",
          "skill": "Foundations of Comprehension",
          "subj": "cars",
          "diff": "M",
          "twin": "pe1-cars:96",
          "exp": "1. Ask what the author must believe to say the town-as-client approach “will tend to dissolve the artificial wall.” A wall must exist before it can be dissolved.\n2. So the paragraph assumes that wall between occupant and citizen exists.\n3. Residents lacking judgment runs opposite: they get “observations that residents can verify for themselves.”\n4. No social science is too extreme: the author faults claims “accepted on faith,” not the field. Travel compared with clients is never raised (out of scope).\n**Rule to reuse:** For an assumption, ask what the author must believe to make that claim.",
          "id": "p_carsq2_1_q6"
        },
        {
          "q": "Which of the following, if true, most weakens the author's argument about the majority of architects?",
          "choices": [
            "Most would prefer to have a career doing something other than architecture.",
            "Most did not begin their careers at the firm where they now work.",
            "Most do not design buildings concerned with public services.",
            "Most work in the region where they prefer to live."
          ],
          "ans": 3,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "D",
          "twin": "pe1-cars:97",
          "exp": "1. The premise about most architects: they “go wherever a client will pay,” rootless rather than settled.\n2. If most work where they prefer to live, they are rooted by choice, and the premise flips.\n3. Not starting at their current firm fits a mobile profession, so it supports the argument.\n4. Career wishes and building types do not touch rootedness (out of scope).\n**Rule to reuse:** New info weakens when it flips the premise, not when it fits it.",
          "id": "p_carsq2_1_q7"
        }
      ]
    },
    {
      "id": "p_carsq2_2",
      "subj": "cars",
      "type": "passage",
      "topic": "CARS",
      "cats": [
        "CMP",
        "RBT",
        "RWT"
      ],
      "title": "The music-hall strike",
      "passage": "To borrow a phrase the performers often applied to themselves, music-hall artistes were “servants of pleasure”: workers whose product vanished at the moment of delivery and who, in their own view, stood apart from the clerk and the mill hand. Historians have generally let the pleasure overshadow the servants. They have lingered over the evening's enjoyment rather than the labor that produced it. Yet the dealings of music-hall performers with the proprietors who employed them, like those of so many other wage earners, were full of friction. Locked into an uneven contract with the syndicates that controlled the halls, performers from the top of the bill to the bottom struggled for decent terms. In January 1907 that struggle produced a strike, called by the recently formed Variety Artistes' Federation, that closed or disrupted some two dozen London halls before arbitration settled the dispute later that year. The strike reveals a great deal about popular amusement in the Edwardian years, showing how the concentration of ownership, a movement visible throughout the economy, was transforming labor in the entertainment business.\n\nOne historian of shopping has argued that modern consumer culture rested on “the hiding of the mill,” as economic life was divided into a sooty realm where things were made and a bright realm where they were bought and enjoyed. Performance, however, is unusual: it is labor done under the eyes of the very customers who use it up. The comic singer both produces the goods and is the goods; the servant and the pleasure cannot be separated. As a rule the business of the halls disguises this double character. By turning artistes into objects of delight, it diverts attention from the economic circumstances of their lives. In the strike, by contrast, the artistes could turn their character as merchandise into a weapon: when the singer left the stage, the goods left with her.\n\nThe roots of the strike lay in a thorough reorganization of the halls at the close of the nineteenth century. Independent halls, each engaging its own turns, gave way to circuits of houses owned or managed by a few large syndicates. The proprietors coordinated their engagements through central booking offices, a measure that greatly increased their power, since a single contract could now bind a performer to a whole year of dates on the circuit, and a “barring clause” could forbid that performer to appear at any rival hall nearby. In the wake of this change, enterprising men set themselves up as agents, taking a percentage of every engagement, and some eventually became proprietors themselves.\n\nIn the consolidated halls of the Edwardian period, the performers' labor was sharply stratified. Most turns never appeared at the grandest West End houses. Those that did confronted a scale that paid princely sums to a handful of stars and meager wages to the much larger number who struggled near the bottom of the bill. Though the star system held out the dream of a sudden rise, most performers knew only short engagements, idle weeks, and the dread of losing their place on the circuit.\n\nWhat a performer experienced in the wings depended largely on the turn's position on the bill. The stars were like the skilled artisans that labor historians treat as the core of nineteenth-century industry. Though they sang the same songs twice nightly, month after month, the command they kept over their own material gave them substantial independence. The ballet girls of the great spectacles, by contrast, resembled hands in a modern factory. They were handled as interchangeable units in a lavish production that effaced each dancer's individuality.",
      "questions": [
        {
          "q": "Based on the passage, during the strike, which aspect of performing were music-hall artistes able to make use of that was NOT available to most other industrial workers?",
          "choices": [
            "Their role as “servants of pleasure”",
            "Their role as merchandise",
            "Their role in producing an object in the entertainment business",
            "Their role in “the hiding of the mill”"
          ],
          "ans": 1,
          "cat": "CMP",
          "skill": "Foundations of Comprehension",
          "subj": "cars",
          "diff": "M",
          "twin": "pe1-cars:98",
          "exp": "1. Find the sentence: “the artistes could turn their character as merchandise into a weapon: when the singer left the stage, the goods left with her.”\n2. A factory worker who strikes does not take the product along; the performer is the product.\n3. Producing an object is true of every industrial worker, so it is not unique (true but not responsive).\n4. “Servants of pleasure” is only the performers' self-description, and “the hiding of the mill” describes factory work, not something performers used.\n**Rule to reuse:** For “according to the passage,” find the sentence and match its key word.",
          "id": "p_carsq2_2_q1"
        },
        {
          "q": "Based on the description of performance in the second paragraph of the passage, which of the following occupations is most analogous to performing in the music hall?",
          "choices": [
            "Shopkeeper",
            "Bookkeeper",
            "Sculptor",
            "Lecturer"
          ],
          "ans": 3,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe1-cars:99",
          "exp": "1. The defining features: labor done “under the eyes of the very customers who use it up,” where the worker “both produces the goods and is the goods.”\n2. A lecturer's talk is made live in front of the audience, and the lecturer is the product.\n3. A shopkeeper sells goods made elsewhere, and a sculptor's work is a separate object enjoyed later (missing a feature).\n4. A bookkeeper works out of the customer's sight (opposite).\n**Rule to reuse:** Match every defining feature, not a shared word.",
          "id": "p_carsq2_2_q2"
        },
        {
          "q": "In the passage, the author explains that the author's focus is different from that of most historians because the author:",
          "choices": [
            "concentrates on Edwardian music hall.",
            "accepts that artistes are “servants of pleasure.”",
            "deals with the economic realities of music-hall entertainment.",
            "emphasizes the uneven relationship between proprietors and their employees."
          ],
          "ans": 2,
          "cat": "CMP",
          "skill": "Foundations of Comprehension",
          "subj": "cars",
          "diff": "M",
          "twin": "pe1-cars:100",
          "exp": "1. What others did: historians “lingered over the evening's enjoyment rather than the labor that produced it.”\n2. Then the “Yet”: the author turns to performers' dealings with proprietors and to the concentration of ownership, the economic side.\n3. The uneven contract is one example of that economic focus, not the whole difference (true but not responsive).\n4. Edwardian music hall is the shared subject, not the difference; the self-description is only borrowed, not a point of contrast.\n**Rule to reuse:** Find what others did, then the “yet” that follows.",
          "id": "p_carsq2_2_q3"
        },
        {
          "q": "Which of the following statements best explains the historian's use of the phrase “the hiding of the mill,” as it is used in the passage?",
          "choices": [
            "Industrial jobs were declining in number.",
            "Industrial jobs produced consumer goods.",
            "Industrial jobs were hidden from public view.",
            "Industrial jobs were being replaced by new models of production."
          ],
          "ans": 2,
          "cat": "CMP",
          "skill": "Foundations of Comprehension",
          "subj": "cars",
          "diff": "E",
          "twin": "pe1-cars:101",
          "exp": "1. Read the sentence that explains the phrase: life “was divided into a sooty realm where things were made and a bright realm where they were bought and enjoyed.”\n2. The work was moved out of the buyer's sight, not abolished.\n3. Declining and being replaced take “hiding” as loss; the work still goes on (opposite).\n4. Producing consumer goods is true but does not explain “hiding” (true but not responsive).\n**Rule to reuse:** Read a vivid phrase through the sentence that explains it.",
          "id": "p_carsq2_2_q4"
        },
        {
          "q": "The author claims that performers were locked into an uneven contract with the syndicates that controlled the halls. Which of the following statements by the author provides the strongest support for this claim?",
          "choices": [
            "“[E]conomic life was divided into a sooty realm where things were made and a bright realm where they were bought and enjoyed.”",
            "Performance is unusual because “it is labor done under the eyes of the very customers who use it up.”",
            "“In the consolidated halls of the Edwardian period, the performers' labor was sharply stratified.”",
            "Central booking meant that “a single contract could now bind a performer to a whole year of dates on the circuit.”"
          ],
          "ans": 3,
          "cat": "RWT",
          "skill": "Reasoning Within the Text",
          "subj": "cars",
          "diff": "D",
          "twin": "pe1-cars:102",
          "exp": "1. The claim has two sides: performers and the syndicates. The evidence must show the syndicates' power over performers.\n2. Central booking “greatly increased their power,” letting one contract bind a performer for a year.\n3. Stratified labor is about inequality among performers, not between performers and owners (true but not responsive).\n4. The sooty-realm line is about factory work, and the customers line is about performance in general (out of scope).\n**Rule to reuse:** For “strongest support,” the evidence must touch both sides of the claim.",
          "id": "p_carsq2_2_q5"
        }
      ]
    },
    {
      "id": "p_carsq2_3",
      "subj": "cars",
      "type": "passage",
      "topic": "CARS",
      "cats": [
        "RWT",
        "CMP",
        "RBT"
      ],
      "title": "Reading old floors",
      "passage": "To overstretched property managers and curators, the proposal that they commission historic floor-finish research may at first seem like one more delay imposed by a fussy conservation office. Far from being a nuisance, however, floor research offers rich rewards. The examination of a building's physical evidence is recognized as a basic step in any survey, and the study of floors makes it possible to trace how a household lived in and rearranged its rooms long after the furniture has gone and the partitions have come down. For nearly three centuries, floors have been painted, covered, and recovered by many different means but with a fairly narrow range of materials.\n\nChanges in fashion for floor coverings are often linked to advances in methods of manufacture. Makers of floor coverings have always sought materials that are cheap, colorful, and hard-wearing, to relieve a choice otherwise limited to bare boards, sand, and rush matting. In the 1840s, for instance, power looms built for weaving carpet in the United States began to turn out ingrain and, by the decade's end, Brussels carpeting at a fraction of the former cost; before then, a carpet woven by hand to cover a whole room had been among the costliest furnishings a household could buy.\n\nUnlike rugs and tapestries, which are rolled up and carefully stored, the finishes on a floor are routinely scrubbed off, sanded down, or covered over by later owners. Still, the coats and coverings that pile up on a floor over the years are now valued as an archaeological record in their own right, and so they must be managed and conserved with care.\n\nRecent work in a Federal-period merchant's house in coastal New England shows how easily that record is lost. A surviving bill from a Boston upholsterer, dated 1798, recorded a painted floorcloth in a checkered pattern supplied for the front hall. During a restoration in the 1970s, however, the hall floor was “returned to its original state”: every layer of paint and varnish was sanded away to bare pine, in the mistaken belief that the boards had always been left exposed and that the paint was a later Victorian addition.\n\nThe episode makes plain that the first task of any floor project is to collect and assess every scrap of available evidence. Testing scrapings taken at random, before the sequence of the building's construction is understood and the documents are read, wastes effort and money. Yet many laboratories do just that, analyzing paint chips mailed in by owners they have never met. A probate inventory, a letter, or a newspaper notice of sale may describe a room in ways that are vital for planning the work. An entry in a family's account book such as “Laid the new Brussels carpet in the best parlour” may date a crucial layer more cheaply than chemical and microscopic testing. Laboratory testing still matters to floor research; it is an essential instrument. But its job is to answer specific questions, not to stand in for the whole investigation.\n\nToo often, besides, the hopeful owner who pays for floor research receives a confusing report crowded with unlabeled cross-sections, scattered test results, and conclusions that settle nothing. It is hardly surprising that this young field is often viewed with deep mistrust, despite its ability to reveal how a household lived as well as how its rooms were built and decorated.",
      "questions": [
        {
          "q": "What does the passage suggest about the use of wall-to-wall woven carpet in a house in the eighteenth century?",
          "choices": [
            "It would have been impossible.",
            "It may have been a statement of wealth.",
            "The carpet would have worn out quickly.",
            "The carpet may have come from a power loom."
          ],
          "ans": 1,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe1-cars:103",
          "exp": "1. Place the time on the passage's timeline: power looms arrived “in the 1840s.” Before then, a hand-woven carpet for a whole room was “among the costliest furnishings a household could buy.”\n2. So in the 1700s such a carpet was possible but very expensive, a sign of wealth.\n3. Impossible is too extreme: hand-woven carpet existed; only the cheap kind did not.\n4. A power loom is out of the time frame, and wearing out quickly is never said (out of scope).\n**Rule to reuse:** Place the new time on the passage's timeline, then infer.",
          "id": "p_carsq2_3_q1"
        },
        {
          "q": "Which of the following best describes the author's attitude toward the fact that the original finish on a floor has typically been covered over not just once but several times in the course of history?",
          "choices": [
            "It makes much of floor research guesswork.",
            "It is what makes floor research such a robust source of information.",
            "It indicates a difference in status between tapestry weavers and floorcloth painters.",
            "It is something that education about floor research might prevent in future."
          ],
          "ans": 1,
          "cat": "RWT",
          "skill": "Reasoning Within the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe1-cars:104",
          "exp": "1. Find the author's own judgment: the layers that pile up are “valued as an archaeological record in their own right.”\n2. So the many layers are what make floors rich in evidence.\n3. Preventing it in future runs opposite: the author wants the layers “managed and conserved with care.”\n4. Guesswork is never said, and tapestry makers' status is out of scope.\n**Rule to reuse:** For attitude, find the author's own adjective about the thing.",
          "id": "p_carsq2_3_q2"
        },
        {
          "q": "Why does the author quote the account book that reads “Laid the new Brussels carpet in the best parlour” (paragraph 5)?",
          "choices": [
            "To return to a point made earlier in the passage about power looms",
            "To show that interior furnishing has been as important to occupants as exterior decoration",
            "To illustrate the value of consulting documentary evidence as part of floor research",
            "To suggest the danger of using one type of evidence without corroboration by another type of evidence"
          ],
          "ans": 2,
          "cat": "RWT",
          "skill": "Reasoning Within the Text",
          "subj": "cars",
          "diff": "E",
          "twin": "pe1-cars:105",
          "exp": "1. Read the sentence around the quote: the entry “may date a crucial layer more cheaply than chemical and microscopic testing.”\n2. The paragraph argues for reading documents first, so the quote shows what documents can do.\n3. Power looms appear earlier, but the quote is not used to return to them (true but not responsive).\n4. Exterior decoration is never discussed (out of scope); the danger of one source is not the point, since the author says only that documents can be cheaper.\n**Rule to reuse:** A quote's purpose is the claim in the sentence around it.",
          "id": "p_carsq2_3_q3"
        },
        {
          "q": "The author's primary purpose is to:",
          "choices": [
            "argue for the value of historic floor-finish research.",
            "critique unqualified practitioners of historic floor research.",
            "provide advice to those who commission historic floor research.",
            "present findings of floor research conducted in a Federal-period house."
          ],
          "ans": 0,
          "cat": "CMP",
          "skill": "Foundations of Comprehension",
          "subj": "cars",
          "diff": "E",
          "twin": "pe1-cars:106",
          "exp": "1. The passage opens “Far from being a nuisance, however, floor research offers rich rewards” and closes on “its ability to reveal how a household lived.”\n2. Every part supports the value of the research.\n3. Critiquing laboratories appears only as a caveat in the last paragraphs, and advice to owners is a side effect (true but not responsive).\n4. The Federal-period house is one example, and it reports a loss, not findings.\n**Rule to reuse:** Primary purpose fits the whole passage, not one paragraph.",
          "id": "p_carsq2_3_q4"
        },
        {
          "q": "Which of the following approaches to research does the author most support?",
          "choices": [
            "Experimental",
            "Theoretical",
            "Quantitative",
            "Holistic"
          ],
          "ans": 3,
          "cat": "CMP",
          "skill": "Foundations of Comprehension",
          "subj": "cars",
          "diff": "E",
          "twin": "pe1-cars:107",
          "exp": "1. The author wants “every scrap of available evidence”: the building's construction, documents, and laboratory tests together.\n2. Weighing everything together is a holistic approach.\n3. Experimental is the trap: laboratory testing matters, but only “to answer specific questions.”\n4. Theoretical and quantitative work are never what the author calls for (out of scope).\n**Rule to reuse:** Match the author's description to the one-word label.",
          "id": "p_carsq2_3_q5"
        }
      ]
    },
    {
      "id": "p_carsq2_4",
      "subj": "cars",
      "type": "passage",
      "topic": "CARS",
      "cats": [
        "CMP",
        "RBT",
        "RWT"
      ],
      "title": "Candomblé on stage and at home",
      "passage": "For the visiting foreigner, Candomblé has become almost a byword for the African heritage of Bahia. The effect of this identification is heritage turned into a product. The visitor to Salvador soon learns that the “real Candomblé” is closed to strangers, while staged versions can be bought on every side. Yet these assorted staged versions are authentic in their way, since they are simply new turns in a tradition that has never stopped changing its form.\n\nCandomblé rests on a faith that honors a large family of orixás, deities who live in a world apart from the living and who govern the forces of nature and the destinies of their devotees. Offerings of food, flowers, and cane liquor are laid before shrines in the terreiro, the house of worship. The orixás are called with drums, rattles, songs, and dance; the mãe-de-santo (priestess) and the pai-de-santo (priest) direct the ceremonies and instruct the initiates, the filhas-de-santo, or “daughters of the saint,” who learn to receive the orixás in trance. Trance, the essential mark of any ceremony, belongs to every kind of performance; yet the shape and setting of particular events show how a rite performed for worship differs from one performed for an audience. Two cases make the contrast clear.\n\nAt a folkloric show in a restored theater in Salvador's old quarter, the audience consisted wholly of foreign visitors and prosperous Brazilians from other cities. Guests paid at the door and watched from rows of cushioned seats. Beer and fruit juices were sold, and spotlights lit the tasteful, colonial setting. Although striking moments, such as a dancer whirling until she seemed about to fall, did occur, everything was carefully rehearsed, allowing the astonishing to occur (on cue) within a chosen sample of whatever in the rite foreign spectators enjoy. Meanwhile the show feeds the visitors' appetite for a “mysterious” rite while holding the audience at arm's length, so that no genuine transformation (unplanned trance) can occur; in this way it confirms the second part of the outsiders' belief: that the ceremony is “fake.” The theater version is a stage production, with a hidden backstage, changes of costume, smooth execution, and dramatic lighting.\n\nIn a small town of the Recôncavo, I attended a ceremony held for the members of one terreiro and their neighbors. The mãe-de-santo and her drummers performed in a whitewashed hall packed with people. The energy built gradually and steadily; the whole night had a quality of patient growth. Townspeople of every age joined in, and small children were eagerly “practicing” trance. It was often difficult to tell real trance from play. Some trances drew teasing and laughter from the onlookers; others went unnoticed. Those nearest an entranced dancer leaned in and spoke to the orixá. The initiates kept their places beside the drums, turned toward the drummers, apart from the crowd. Guests danced as they wished, singly or in couples. The atmosphere was easy and unhurried, with no thought for “staging” or for a plot. Outside the door, boys played dominoes on an upturned barrel, and women sold fried bean cakes and sweets.\n\nThe theater's dancers visit the Recôncavo to learn the “real Candomblé” and come back to copy it. Yet the tradition lives by constantly renewing itself. Its knowledge may be stored in memory, yet it travels from one generation to the next through bodies: the many bodies of a congregation dancing together, and the one body of the dancer whom the orixá has entered. The theater produces a show, and it also, in its fashion, preserves. It is Candomblé, and it is not.",
      "questions": [
        {
          "q": "Which of the following entities are LEAST likely to be seen at a Candomblé ceremony?",
          "choices": [
            "Pais-de-santo",
            "Orixás",
            "Filhas-de-santo",
            "Mães-de-santo"
          ],
          "ans": 1,
          "cat": "CMP",
          "skill": "Foundations of Comprehension",
          "subj": "cars",
          "diff": "M",
          "twin": "pe1-cars:108",
          "exp": "1. Sort the items: the mãe-de-santo and pai-de-santo “direct the ceremonies,” and the filhas-de-santo are the initiates who dance.\n2. The orixás are “deities who live in a world apart from the living”; people receive them in trance, but the gods themselves are not seen.\n3. Filhas-de-santo is the trap: “daughters of the saint” sounds otherworldly, but they are human initiates.\n4. So the one item that breaks the pattern is the orixás.\n**Rule to reuse:** For LEAST likely, find the one item that breaks the pattern.",
          "id": "p_carsq2_4_q1"
        },
        {
          "q": "The single change to the observed ceremony at the theater that would most weaken the author's distinction between theater and town Candomblé would be a situation in which:",
          "choices": [
            "all trances were outwardly apparent.",
            "performances included moments of danger.",
            "audience members were invited to dance with the performers.",
            "one or more audience members fell into trance."
          ],
          "ans": 3,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "D",
          "twin": "pe1-cars:109",
          "exp": "1. The theater's defining trait: a distance “so that no genuine transformation (unplanned trance) can occur.” The town ceremony has unplanned trance, even among children.\n2. If spectators fell into trance at the theater, it would gain the town's defining trait and the contrast would blur.\n3. Inviting the audience to dance closes the distance, but a rehearsed dance is still staged (true but not responsive).\n4. Danger already appears in the show (“a dancer whirling until she seemed about to fall”), and visible trances do not touch the contrast.\n**Rule to reuse:** To blur a contrast, give one side the other's defining trait.",
          "id": "p_carsq2_4_q2"
        },
        {
          "q": "In the passage, the phrase “heritage turned into a product” refers to which of the following?\n\nI. Ceremonies staged for paying visitors\nII. Drinks sold to the audience at a staged ceremony\nIII. The sale of carved figures and other souvenirs",
          "choices": [
            "I only",
            "III only",
            "I and II only",
            "II and III only"
          ],
          "ans": 2,
          "cat": "CMP",
          "skill": "Foundations of Comprehension",
          "subj": "cars",
          "diff": "M",
          "twin": "pe1-cars:110",
          "exp": "1. I is in: “Guests paid at the door” to watch a staged show.\n2. II is in: at that show, “Beer and fruit juices were sold.”\n3. III is out: carved figures and souvenirs are never mentioned (out of scope).\n**Rule to reuse:** For Roman numerals, keep only what the passage actually says.",
          "id": "p_carsq2_4_q3"
        },
        {
          "q": "The passage offers no information about mães-de-santo's and pais-de-santo's:",
          "choices": [
            "genders.",
            "roles.",
            "ages.",
            "beliefs."
          ],
          "ans": 2,
          "cat": "RWT",
          "skill": "Reasoning Within the Text",
          "subj": "cars",
          "diff": "E",
          "twin": "pe1-cars:111",
          "exp": "1. Check each item. Genders: “mãe-de-santo (priestess)” and “pai-de-santo (priest).” Roles: they “direct the ceremonies and instruct the initiates.”\n2. Beliefs: the faith that “honors a large family of orixás” is described.\n3. Ages: nothing in the passage says how old they are. “Every age” refers to the townspeople.\n**Rule to reuse:** For “no information,” the answer is the only item you can't find.",
          "id": "p_carsq2_4_q4"
        },
        {
          "q": "The passage describes an irony of tourist-oriented Candomblé, namely that:",
          "choices": [
            "mães-de-santo and pais-de-santo, although they are human, exert some influence on the orixás.",
            "the orixás, although they are gods, consent to enter human bodies.",
            "audiences who make the most effort to find the real Candomblé are least likely to actually find it.",
            "audiences are kept at a safe distance, which reinforces their disbelief in the reality of trance."
          ],
          "ans": 3,
          "cat": "CMP",
          "skill": "Foundations of Comprehension",
          "subj": "cars",
          "diff": "D",
          "twin": "pe1-cars:112",
          "exp": "1. Irony: an effect that works against the intended one. The show gives visitors the “mysterious” rite they want, yet its distance “confirms the second part of the outsiders' belief,” that the ceremony is fake.\n2. So keeping the audience at a distance feeds their disbelief.\n3. The hardest seekers finding it least sounds ironic, but the author says the staged versions “are authentic in their way.”\n4. Priests influencing gods and gods entering bodies are features of the faith, not ironies of tourism (out of scope).\n**Rule to reuse:** For irony, find an effect that works against the intended one.",
          "id": "p_carsq2_4_q5"
        }
      ]
    }
  ],
  "standalones": []
},
{
  "id": "cars_half_3",
  "title": "CARS Quiz 3",
  "timeMin": 51,
  "order": [
    "p_carsq3_1",
    "p_carsq3_2",
    "p_carsq3_3",
    "p_carsq3_4",
    "p_carsq3_5"
  ],
  "passages": [
    {
      "id": "p_carsq3_1",
      "subj": "cars",
      "type": "passage",
      "topic": "CARS",
      "cats": [
        "RWT",
        "RBT",
        "CMP"
      ],
      "title": "Why people hold competitive feasts",
      "passage": "Despite the ruin they can bring on the households that host them, competitive feasts have been staged at least now and then almost everywhere ethnographers have looked, in the past as well as today. A custom so common has naturally attracted scientific interest.\n\nPresent-day ideas about the sources of competitive feasting come mainly from studies of small-scale societies without markets, banks, or a central government. Almost all of these accounts treat three themes:\n\nunderlying causes that shape what a host is after, for instance rivalry within a region over scarce land, water, or trading partners, and long-standing rivalries between clans;\n\nimmediate causes, such as the host's rank in the community and the ambitions of local headmen, often centering on a wish to win followers, marriage alliances, or office; and\n\nconsequences of feasts that invite further feasts, including debts that guests must repay with feasts of their own, the shaming of those who fail to repay, and the renown granted to lavish hosts.\n\nAlthough a few scholars hold that an inborn urge to display drives the giving of feasts, theories of innate vanity find little support today. Even so, debates over the supposed biological roots of competitive giving continue to flare up.\n\nThe widest survey of the subject to date was conducted in the 2000s by the anthropologists Ingrid Solberg and Kwame Mensah. The two examined ethnographic records of 140 small-scale societies, nearly every one tinier than any present-day nation. Their sources ran from colonial officers' reports to recent fieldwork among farmers in highland New Guinea. Two readers, working independently, combed the records and rated each society on how often it held competitive feasts and on famines, livestock epidemics, inequality of wealth, and a range of social and psychological measures, looking at one generation per society.\n\nSolberg and Mensah present their results as a tentative theory: the societies that feast most often voice far greater fear of hardship from disasters they know will come but cannot predict, such as drought, frost, or swine fever. Fear of being left without allies, visible in the way parents train children to keep careful track of who owes what to whom, further feeds the habit of feasting, the two report.\n\nOther scholars have suggested that competitive feasting is most common in societies with steep differences of wealth, reflected in large herds or fields held by a few families. Solberg and Mensah found no such link. Parents in feasting societies do tend to teach the careful counting of debts, but the habit seems to be a result of feasting, not its cause, the two argue. When colonial governments banned large feasts, such teaching declined sharply, they found.\n\n“Competitive feasting is not hard-wired into us,” says the anthropologist Rosa Amari. “It waxes and wanes with harvests, population pressure, and contact with outsiders.” Hosts usually must persuade their kin that a rival has insulted them before a clan will pour its wealth into a feast, she says, and even then families may be left in debt for years. “We should drop the notion that humans compete through gifts by instinct.”",
      "questions": [
        {
          "q": "The answer to which of the following questions would be most useful in determining the validity of Solberg and Mensah's study?",
          "choices": [
            "Who determined the length of the period that would be covered in the study?",
            "Were there any similarities between child-rearing practices in feasting and non-feasting societies?",
            "Which New Guinea farming groups were included in the study?",
            "Did the societies that feared disaster most actually rely on feast debts when disaster struck?"
          ],
          "ans": 3,
          "cat": "RWT",
          "skill": "Reasoning Within the Text",
          "subj": "cars",
          "diff": "D",
          "twin": "pe3-cars:60",
          "exp": "1. The main finding links fear of unforeseeable disasters to frequent feasting. A validity test asks whether that link is real.\n2. If the most fearful societies never used feast debts when disaster came, the theory would break.\n3. Child-rearing is a side finding, not the core theory (true but not responsive).\n4. Who set the time period and which New Guinea groups were used are details that cannot test the finding (out of scope).\n**Rule to reuse:** To test validity, ask a question that could break the main finding.",
          "id": "p_carsq3_1_q1"
        },
        {
          "q": "The information in the passage most strongly supports which of the following general statements?",
          "choices": [
            "Competitive feasting is inevitable because vanity is an inherent human trait.",
            "Competitive feasts are a response to the need for food or other resources.",
            "The more unequal a society's wealth, the more likely it is to stage competitive feasts.",
            "The study of feasting in small-scale societies makes it easier to understand gift-giving in modern states."
          ],
          "ans": 1,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe3-cars:61",
          "exp": "1. The passage backs this in more than one place: underlying causes include “scarce land, water, or trading partners,” and the study ties feasting to fear of “drought, frost, or swine fever.”\n2. Both point to feasts as a way of securing food and other resources.\n3. Inborn vanity runs opposite: such theories “find little support today.”\n4. Unequal wealth runs opposite: the study “found no such link.” Modern states are out of scope.\n**Rule to reuse:** Pick the generalization the passage backs in more than one place.",
          "id": "p_carsq3_1_q2"
        },
        {
          "q": "Solberg and Mensah's theory belongs to which of the following categories of explanation described in the passage?\n\nI. Underlying causes\nII. Immediate causes\nIII. Consequences of previous feasts",
          "choices": [
            "I only",
            "II only",
            "I and II only",
            "I, II, and III"
          ],
          "ans": 0,
          "cat": "CMP",
          "skill": "Foundations of Comprehension",
          "subj": "cars",
          "diff": "M",
          "twin": "pe3-cars:62",
          "exp": "1. Test the theory against each definition. The theory is about a whole community's fear of disaster, which shapes “what a host is after.” That is I.\n2. II is about a host's rank and headmen's ambitions. The theory is not about leaders' aims, so II is out.\n3. III is about debts and renown from earlier feasts. The theory says nothing of these, so III is out.\n**Rule to reuse:** For classify questions, test the theory against each definition.",
          "id": "p_carsq3_1_q3"
        },
        {
          "q": "The views of Rosa Amari (final paragraph) are probably most similar to those of researchers who:",
          "choices": [
            "link competitive feasting with steep differences of wealth.",
            "believe that feasting causes parents to teach the careful counting of debts to their children.",
            "contend that there is an inborn urge to display.",
            "disagree with Solberg and Mensah's findings."
          ],
          "ans": 1,
          "cat": "RWT",
          "skill": "Reasoning Within the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe3-cars:63",
          "exp": "1. Amari's direction of cause: feasting is not built into human nature; it “waxes and wanes” with outside conditions.\n2. Solberg and Mensah say the same about child-rearing: the counting of debts is “a result of feasting, not its cause.” Both treat the practice as a product of circumstance, not nature.\n3. An inborn urge is the opposite of Amari's view.\n4. Wealth differences were not found to matter, and Amari's view matches the study rather than disputing it.\n**Rule to reuse:** Compare views by the direction of cause each one claims.",
          "id": "p_carsq3_1_q4"
        },
        {
          "q": "Which of the following is the most reasonable inference that can be drawn from the information presented in the passage?",
          "choices": [
            "Competitive feasting is not inevitable; people feast because of needs that could be met in other ways.",
            "Competitive feasting can only be eliminated by placing all societies under a single government.",
            "Competitive feasting is inevitable; people will always find good reasons to compete.",
            "Scientists now completely understand the reasons for competitive feasting."
          ],
          "ans": 0,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "E",
          "twin": "pe3-cars:64",
          "exp": "1. The passage says feasting “is not hard-wired into us” and rises with fear of hardship, a need that other means could meet.\n2. So feasting is not inevitable.\n3. “Only . . . a single government” is too extreme; the passage never says so.\n4. Inevitable runs opposite to Amari, and “completely understand” is too extreme: the study is only “a tentative theory.”\n**Rule to reuse:** Cut inferences with “only,” “always” or “completely” unless the passage says so.",
          "id": "p_carsq3_1_q5"
        },
        {
          "q": "Assume that communities with a high degree of conflict between internal factions tend to hold competitive feasts more frequently than do more cohesive communities. This information most strongly correlates with which of the following factors mentioned in the passage?",
          "choices": [
            "The relationship between livestock epidemics and feasts",
            "The consequences of feasts",
            "The immediate causes of feasts",
            "The underlying causes of feasts"
          ],
          "ans": 3,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe3-cars:65",
          "exp": "1. Find the passage's own words for internal conflict: “long-standing rivalries between clans.”\n2. Those rivalries are listed under underlying causes.\n3. Immediate causes is the trap: headmen may stir factions, but the passage files rivalries under underlying causes.\n4. Epidemics and the consequences of feasts are not about factions (out of scope).\n**Rule to reuse:** Find the passage's own words for the new fact.",
          "id": "p_carsq3_1_q6"
        },
        {
          "q": "One view of competitive feasting is that it springs from fear of the unknown: people who are confident about their future do not compete through feasts. Does the information in the passage support this view?",
          "choices": [
            "Yes; Solberg and Mensah's research suggests that fear of unforeseeable disasters is at the root of much feasting.",
            "Yes; studies show that an inborn urge to display leads communities to fear their rivals.",
            "No; Amari's views suggest that a great deal of confidence is required for a clan to stage a feast.",
            "No; the theory of consequences of earlier feasts suggests that people's attitudes have little effect on whether feasts occur."
          ],
          "ans": 0,
          "cat": "RWT",
          "skill": "Reasoning Within the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe3-cars:66",
          "exp": "1. The study found that feasting societies “voice far greater fear of hardship from disasters they know will come but cannot predict.” That is fear of the unknown, so the answer is yes.\n2. The reason must match too: only the Solberg and Mensah choice gives the right reason.\n3. The inborn-urge choice says yes but rests on a theory the passage rejects.\n4. Both “No” choices misread the passage: Amari stresses insult and debt, not confidence, and the consequences theme never says attitudes don't matter.\n**Rule to reuse:** For yes/no choices, the reason must also match the passage.",
          "id": "p_carsq3_1_q7"
        }
      ]
    },
    {
      "id": "p_carsq3_2",
      "subj": "cars",
      "type": "passage",
      "topic": "CARS",
      "cats": [
        "RWT",
        "CMP",
        "RBT"
      ],
      "title": "In defense of war play",
      "passage": "The pretend fighting of small children deserves far less alarm than it has provoked in American schools. Repetitive or not, games of imaginary combat are nearly always staged with real invention: plotted from one recess to the next, fitted to the shape of the playground, broken off at the height of each chase. This play has lasted for generations because children want it: not what they claim to want when teachers ask, but what they actually do the moment the adults look away.\n\nDoing justice to war play may require us first to admit how much aggression and fear our inner lives contain. Parents ask why their sons and daughters love games in which pirates, soldiers, and monsters fight to the death with sticks for swords. Children pick these games out of a real inner need for combat, and that need deserves respect. A five-year-old lives at the mercy of almost everyone: the older sibling, the impatient adult, the child who grabs the swing. In a make-believe battle, though, the small player faces the enemy and wins, ruling briefly over a world that is ordinarily too strong for him.\n\nWho objects to these games? Teachers, naturally. But the campaign against them always forms at the school board. Parents' loose worries about bullying, plus a few published “scientific” studies, become in the hands of ambitious board members an urgent cause. Most arguments over school rules are too dull for the local paper, but reporters seize on this one, putting the board member's face on the evening news across the district. The board member's reputation is tied to a cause no one can fault, the protection of children from violence. The board member becomes a peacemaker, gentler than the gentle.\n\nResearchers play a central role in this campaign: they supply the ammunition, though they would dislike the metaphor. Admittedly, a thorough review of their whole body of work reveals little consensus, but studies with the “right” findings are plentiful enough to equip the reformers amply. Such studies are taken to show that pretend weapons have no place at school; they are cited in every policy and every speech. Researchers press the case against war play openly in lectures and interviews, and quietly by never questioning the received opinion.\n\nOn war play, scholars have generally been needlessly shortsighted. If they had taken the long view, setting mock battles beside the actual slaughter that runs through human history, they would have seen how small a matter such games are. Far from a sign of decline, the persistence of war play is a gain for humanity: a safe outlet for the everyday anger and fear of weakness, rivalry, and defeat, which sound-minded people in an orderly society work off at second hand. From games like these came the sword dances and mock tournaments of earlier times, once the delight of communities whose descendants now fret over what children do at recess.\n\nIt is fair to ask parents and professors alike to think seriously about war play. The historical and psychological evidence alike needs close study. New research should ask, for instance, why some preschools that allow rough pretend combat report fewer real fights. Until then, no one can say with confidence what such play does for children today.",
      "questions": [
        {
          "q": "Which of the author's assertions is most susceptible to empirical verification or refutation?",
          "choices": [
            "Five-year-olds feel at the mercy of almost everyone.",
            "Board members seek fame and reputations as protectors of children.",
            "Scholars lack wisdom on the issue of war play.",
            "Researchers provide the information central to debates about war play."
          ],
          "ans": 3,
          "cat": "RWT",
          "skill": "Reasoning Within the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe3-cars:67",
          "exp": "1. Cut claims about feelings, motives, or values; keep the one you could count.\n2. Whether researchers' studies are the ones “cited in every policy and every speech” can be checked by reading the policies and speeches.\n3. A child's sense of being at someone's mercy is a feeling, and fame-seeking is a motive (not checkable).\n4. Lacking wisdom is a value judgment (not checkable).\n**Rule to reuse:** Cut claims about feelings, motives or values; keep the one you could count.",
          "id": "p_carsq3_2_q1"
        },
        {
          "q": "Which view expressed by the author is most important for readers to share if they are to be convinced of the merits of the passage argument?",
          "choices": [
            "Pretend combat is an essentially healthy experience.",
            "The taste for war play reflects children's inadequacy.",
            "The majority of people are dishonest about aggression.",
            "Researchers abuse their positions as teachers."
          ],
          "ans": 0,
          "cat": "RWT",
          "skill": "Reasoning Within the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe3-cars:68",
          "exp": "1. The thesis: war play “deserves far less alarm.” Ask which belief, if denied, would sink it.\n2. If pretend combat were unhealthy, the defense would collapse; the author calls it “a safe outlet” and “a gain for humanity.”\n3. Children's inadequacy runs opposite to the author's respect for their “real inner need.”\n4. Dishonesty about aggression and researchers abusing their posts are side jabs at most; the thesis does not depend on them.\n**Rule to reuse:** Ask which belief, if denied, would sink the thesis.",
          "id": "p_carsq3_2_q2"
        },
        {
          "q": "Which of the following most accurately summarizes the passage author's views on war play in the context of public policy?",
          "choices": [
            "The current defenders of war play tend to be highly biased.",
            "Public stances on war play are affected by ulterior motives.",
            "We have good reason to believe that war play benefits society.",
            "Children's war play is not a public policy issue."
          ],
          "ans": 1,
          "cat": "CMP",
          "skill": "Foundations of Comprehension",
          "subj": "cars",
          "diff": "M",
          "twin": "pe3-cars:69",
          "exp": "1. Match the summary to the part named: public policy. That is the school-board campaign.\n2. There, board members tie their “reputation” to the cause and seek the “evening news,” and studies are chosen for their “right” findings: ulterior motives.\n3. War play benefiting society is the author's view of the play, not of the policy fight (true but not responsive).\n4. Biased defenders runs opposite (the author faults the critics); “not a public policy issue” is contradicted by the whole board campaign.\n**Rule to reuse:** Match the summary to the part of the passage the question names.",
          "id": "p_carsq3_2_q3"
        },
        {
          "q": "Assuming the truth of this author's understanding of widespread war play as a gain for humanity (paragraph 5), which behavior pattern would be LEAST consistent with that understanding? Children engaging in more than average amounts of war play:",
          "choices": [
            "behave similarly to those who do not.",
            "show more confidence and self-control.",
            "show greater calm in facing real conflicts.",
            "get into fewer real fights as adolescents."
          ],
          "ans": 0,
          "cat": "CMP",
          "skill": "Foundations of Comprehension",
          "subj": "cars",
          "diff": "D",
          "twin": "pe3-cars:70",
          "exp": "1. If war play is “a safe outlet” for anger and fear, children who play more should differ, for the better.\n2. Behaving just like other children shows no effect at all, which the view says should not happen.\n3. Confidence and calm both fit the idea of anger and fear worked off safely.\n4. Fewer real fights fits the author's own question about preschools that “report fewer real fights.”\n**Rule to reuse:** For LEAST consistent, find the result the view says should not happen.",
          "id": "p_carsq3_2_q4"
        },
        {
          "q": "For thousands of years, theorists have proposed alternate accounts of the functions or effects of fantasized aggression. Which of the following theories would be most consistent with the central point of the passage?",
          "choices": [
            "The normative: mock battles symbolically affirm important social values.",
            "The mimetic: pretend combat represents what actually occurs in the real world.",
            "The cathartic: real anger is dissipated through vicarious combat.",
            "The social learning: images of pretend violence teach children to fight in the real world."
          ],
          "ans": 2,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe3-cars:71",
          "exp": "1. The author's mechanism: anger and fear that people “work off at second hand.”\n2. Working feelings off through a substitute is catharsis.\n3. Social learning runs opposite: it is the critics' fear that play teaches real fighting.\n4. Normative values and mimetic copying are never the author's claims (out of scope).\n**Rule to reuse:** Translate the author's mechanism into the theory's name.",
          "id": "p_carsq3_2_q5"
        }
      ]
    },
    {
      "id": "p_carsq3_3",
      "subj": "cars",
      "type": "passage",
      "topic": "CARS",
      "cats": [
        "RBT",
        "RWT"
      ],
      "title": "The adjustments of the Taj Mahal",
      "passage": "The Taj Mahal at Agra, the tomb that the Mughal emperor Shah Jahan raised for his wife Mumtaz Mahal after her death in 1631, was in no sense a sudden invention; it was the last stage of a slow evolution stretching back generations. Its form grew out of the garden tombs of Central Asia and of earlier Mughal rulers, above all the tomb of Humayun at Delhi, which had set a domed mausoleum on a broad platform in the middle of a walled garden some sixty years before. The building is put together from only a handful of elements: a square block with its corners cut back, a tall arched portal on each face, smaller arches stacked beside it, a bulbous dome raised on a drum, and four slender towers at the corners of the platform. The scheme could hardly be simpler; it consists of little more than placing a dome on a cube and framing each face with arches. The history of the Mughal tomb is largely the story of how this modest kit was refined.\n\nThe mausoleum stands on a high plinth of white marble at the far end of the garden, with the river behind it, so that it appears against open sky, and its inlaid ornament seems to belong to the marble itself rather than to have been added to it.\n\nOver the central chamber the builders raised two domes, one inside the other. This double shell served two ends. One was to solve a problem of perception. A single dome tall enough to rule the skyline from the garden would have made the chamber beneath it feel like the bottom of a dark well. The lower inner dome keeps the interior in proportion with the cenotaphs it shelters, while the outer one soars far above it. The other end was aesthetic: the swelling outer shell, crowned by its finial, gives the whole building a buoyant silhouette.\n\nThe design does not obey strict geometric regularity; instead it contains several deliberate deviations. A striking one is that the four towers are said to lean very slightly outward, away from the tomb, perhaps so that from the garden they read as perfectly upright rather than seeming to tip inward. Moreover, the bands of inlaid script that frame each great portal are seen from much farther away at the top of the arch than at its base. If the letters were all the same size, the upper ones would appear smaller. The calligrapher has therefore corrected this distortion by enlarging the letters and widening their spacing as the band climbs, so that the inscription appears uniform to a visitor standing below.\n\nFor sheer technical command, the work is astonishing. The letters are cut from black stone and set into the white marble so closely that the joints can scarcely be found, and the flowers inlaid in colored stone along the walls show the same precision. If that were all, however, the tomb would be simply a triumph of craftsmanship. It rises beyond technical execution to art because of the care given both to the composition as a whole and to the smallest details of each panel. The appearance of perfect balance is plainly the effect its designers intended. Yet the building achieves that balance through adjustments rather than through mechanical sameness. Its correctness is optical, not geometrical: small deviations are made to suit the habits of the human eye. The tomb was thus designed on a subjective basis, and, oddly enough, only by that means could it look perfectly regular.",
      "questions": [
        {
          "q": "The discussion of the inscriptions at the tops of the portals (paragraph 4) best supports the passage assertion that:",
          "choices": [
            "the history of the Mughal tomb was largely a matter of refining a modest kit.",
            "the tomb's designers strove to create an appearance of perfect balance.",
            "the scheme behind the tomb was extremely simple.",
            "the tomb's form grew largely out of earlier garden tombs."
          ],
          "ans": 1,
          "cat": "RWT",
          "skill": "Reasoning Within the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe3-cars:72",
          "exp": "1. Ask what the detail is for: the letters grow larger “so that the inscription appears uniform to a visitor standing below.”\n2. The claim that names that aim: “The appearance of perfect balance is plainly the effect its designers intended.”\n3. Refining a modest kit and the simple scheme are true in the passage, but the inscription fix is about appearance, not about the kit (true but not responsive).\n4. Earlier garden tombs concern the building's origins, not the inscriptions.\n**Rule to reuse:** Ask what the detail is for, then find the claim that names that aim.",
          "id": "p_carsq3_3_q1"
        },
        {
          "q": "If a single dome tall enough to rule the skyline left the chamber beneath it in good proportion, this would most strongly challenge the passage assertion that the double dome:",
          "choices": [
            "consists of one shell set inside another.",
            "corrects a problem of perception.",
            "gives the building a buoyant silhouette.",
            "is aesthetically pleasing."
          ],
          "ans": 1,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe3-cars:73",
          "exp": "1. The passage's problem: a single tall dome “would have made the chamber beneath it feel like the bottom of a dark well.” The double dome fixes that.\n2. If a single tall dome caused no such problem, the claimed fix loses its point.\n3. The silhouette and the aesthetic appeal are separate purposes; they do not depend on the chamber problem (true but not responsive).\n4. One shell inside another is a description of the structure, which the new fact leaves untouched.\n**Rule to reuse:** Remove the problem, and the claimed fix loses its point.",
          "id": "p_carsq3_3_q2"
        },
        {
          "q": "According to the passage, letters at the top of a portal that are the same size as the letters at its base most likely appear smaller because the upper letters:",
          "choices": [
            "seem to lean slightly outward.",
            "are spaced more widely than the letters below them.",
            "are cut from darker stone than the letters below them.",
            "are seen from farther away than the letters below them."
          ],
          "ans": 3,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "E",
          "twin": "pe3-cars:74",
          "exp": "1. Keep cause and fix apart. The cause: the band is “seen from much farther away at the top of the arch than at its base.”\n2. Wider spacing is the trap: it is in the same sentence, but it is the fix, not the cause.\n3. Leaning belongs to the towers, not the letters (out of scope).\n4. Darker stone is never said; all the letters are “cut from black stone.”\n**Rule to reuse:** Keep causes and fixes apart; the question asks for the cause.",
          "id": "p_carsq3_3_q3"
        },
        {
          "q": "If it were confirmed that Mughal builders did not deliberately strive for strict geometric regularity in their tombs, what effect would this fact have on assertions made in the passage?",
          "choices": [
            "It would challenge the assertion that the tomb is optically correct.",
            "It would challenge the assertion that the tomb was skillfully designed.",
            "It would support the assertion that the double dome is aesthetically pleasing.",
            "It would support the assertion that the tomb was designed on a subjective basis."
          ],
          "ans": 3,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe3-cars:75",
          "exp": "1. Check agree or conflict: the passage says the design's correctness is “optical, not geometrical,” and that it was made “on a subjective basis.”\n2. Builders not aiming at strict geometry agrees with that claim, so it supports it.\n3. Challenging optical correctness or skill runs opposite: the passage calls the adjustments skillful and optically correct.\n4. The double dome's beauty is unrelated to geometric regularity (out of scope).\n**Rule to reuse:** Check whether new info agrees or conflicts before picking support or challenge.",
          "id": "p_carsq3_3_q4"
        },
        {
          "q": "Given the information in the passage, the tomb's inlaid ornament most likely “seems to belong to the marble itself rather than to have been added to it” (paragraph 2) because:",
          "choices": [
            "skilled inlay gave the building an appearance of seamless execution.",
            "geometric regularity gave the building an appearance of balance and harmony.",
            "leaning towers gave the building an appearance of uprightness.",
            "the double dome gave the building an appearance of buoyancy."
          ],
          "ans": 0,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe3-cars:76",
          "exp": "1. Link the effect to the matching cause: the stone is set “so closely that the joints can scarcely be found.” No visible joint makes the ornament look part of the marble.\n2. Geometric regularity runs opposite: the passage says the design departs from it.\n3. Leaning towers and the double dome are real causes, but of uprightness and buoyancy, not of the seamless look (true but not responsive).\n**Rule to reuse:** Link a described effect to the passage cause that matches it.",
          "id": "p_carsq3_3_q5"
        }
      ]
    },
    {
      "id": "p_carsq3_4",
      "subj": "cars",
      "type": "passage",
      "topic": "CARS",
      "cats": [
        "CMP",
        "RBT",
        "RWT"
      ],
      "title": "The anthology that left out the epidemic",
      "passage": "In 2004, nearly a decade after deaths from AIDS in the United States reached their peak, The Meridian Book of American Poetry 1975–2000 was published. It claimed to collect the finest poems written in the country during the last quarter of the century. Gerald Ashby, a critic, edited it, and he chose to leave out all poetry of the epidemic. In his introduction, Ashby openly defended excluding the poets of the plague years. He objected to one kind of poem from that period: “Poems once widely praised, spoken from the sickroom, turned the hospital ward into their exclusive territory. I have omitted them because illness merely suffered is no proper subject for art. If such seasons must come, we do best to forget their pain as we forget a fever, recalling only the morning it broke.”\n\nWith an airy wave of the hand, Ashby dismisses Thom Gunn, Mark Doty, Paul Monette, and the many others who turned those years into verse. Still, to be fair, we can try to understand why Ashby found the poetry of the epidemic so hard to accept. His generation and his taste confined him. Nothing like this poetry had existed before, because no American generation of poets had watched so many of its own members die so young. The poets he waved away so peevishly are now ranked among the essential voices of their era, and his belief that certain subjects are fit for poetry and others are not now seems fussy. But Ashby could not take the measure of what they offered; his contemporaries were not ready for it either. Sickness was hardly a new subject for poets, but no one had treated it like this.\n\nEarlier American poets, when they touched mortal illness at all, tended to prettify it or to hold it at a distance through allegory and myth. Disease had all the reality of an emblem carved on a tomb. Two poets stand out as exceptions: Walt Whitman and William Carlos Williams. Whitman, nursing wounded soldiers in the hospitals of Washington, recorded their injuries plainly and with tenderness. Williams, a physician, wrote frankly of his patients' bodies, and his poems drawn from his rounds remain among his most vivid.\n\nThe polished workshop lyric that flourished just before the epidemic likewise favored the private epiphany, balanced by nostalgic portraits of suburban childhood. So the poets who met the epidemic seemed, at first glance, ill prepared to describe it: no tradition supported them and no usable models existed. Early on, many leaned on the old elegy and its familiar consolations; gradually the genuinely original among them invented their own idioms.\n\nIn the account of the period offered in many surveys until quite recently, the poems of the epidemic were a footnote, documents of a crisis rather than lasting literature. That account now looks like the damaging fiction it was. Gunn, Doty, and Monette are at last read seriously, and so are the many lesser-known poets who tried in those years to speak of what could hardly be spoken and to witness what could hardly be borne. Ashby could hardly have been more mistaken. No one needs a plague; yet when one arrives, poets must see to it that we never “forget their pain as we forget a fever, recalling only the morning it broke.”",
      "questions": [
        {
          "q": "The main point of the passage is that:",
          "choices": [
            "poetry dealing with illness should not be considered in the same class as other poetry.",
            "American poetry prior to the 1980s depicted mortal illness as lovely.",
            "Ashby was wrong to dismiss the works of the poets of the epidemic.",
            "it is the duty of all poets to portray the suffering of the sick."
          ],
          "ans": 2,
          "cat": "CMP",
          "skill": "Foundations of Comprehension",
          "subj": "cars",
          "diff": "E",
          "twin": "pe3-cars:77",
          "exp": "1. The details serve one verdict: “Ashby could hardly have been more mistaken.”\n2. Poetry of illness being a lesser class is Ashby's view, which the author rejects (a view the author reports but doesn't hold).\n3. Earlier poets prettifying illness is a detail of paragraph 3, not the main point (true but not responsive).\n4. “All poets” is too extreme: the ending speaks of poets when a plague “arrives,” not of every poet always.\n**Rule to reuse:** The main point is the verdict the details serve.",
          "id": "p_carsq3_4_q1"
        },
        {
          "q": "The passage implies that Ashby would have been most likely to agree with which of the following statements about American poetry?",
          "choices": [
            "Much outstanding poetry was produced between 1975 and 2000.",
            "Little valuable poetry was written prior to 1975.",
            "The poetry of the epidemic is among the finest America has produced.",
            "Whitman and Williams were the premier American poets of their generations."
          ],
          "ans": 0,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe3-cars:78",
          "exp": "1. Use what Ashby did: he edited a book claiming “to collect the finest poems” of 1975–2000. He must think that period produced much fine poetry.\n2. The epidemic poetry choice is the opposite of his view; he excluded it.\n3. Earlier poetry and Whitman and Williams are never things Ashby speaks about (out of scope).\n**Rule to reuse:** For “would agree,” use what the person actually said or did.",
          "id": "p_carsq3_4_q2"
        },
        {
          "q": "The author of the passage suggests that if a contemporary literary critic were to agree with Ashby about the poetry of the epidemic, that critic's view would probably be:",
          "choices": [
            "welcomed by most readers of poetry as a voice of reason.",
            "influential in directing attention to the poetry of later epidemics.",
            "taken into account in the compilation of poems for the next edition of the Meridian anthology.",
            "dismissed by most devotees of contemporary poetry."
          ],
          "ans": 3,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe3-cars:79",
          "exp": "1. The present consensus the author reports: the poets Ashby excluded “are now ranked among the essential voices,” and his view “now seems fussy.”\n2. A critic who repeated his view today would be dismissed.\n3. Welcomed as reason and influential run opposite to that consensus.\n4. A future anthology edition is never discussed (out of scope); the passage says only that the view is now rejected.\n**Rule to reuse:** Apply the present consensus the author reports to the new case.",
          "id": "p_carsq3_4_q3"
        },
        {
          "q": "The author of the passage quotes Ashby's introduction a second time (final paragraph) in order to:",
          "choices": [
            "illustrate Ashby's evocative use of imagery.",
            "show that the two critics agree on some minor points.",
            "acknowledge that Ashby's attitude was understandable in the context of the period.",
            "contradict Ashby's characterization of the relationship between poetry and suffering."
          ],
          "ans": 3,
          "cat": "RWT",
          "skill": "Reasoning Within the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe3-cars:80",
          "exp": "1. When a quote returns, ask whether it is used for or against its source. Ashby said we should forget the pain; the author says poets “must see to it that we never” forget it.\n2. The quote is turned against him.\n3. Understanding his attitude is granted in paragraph 2, not with this quote (true but not responsive).\n4. Admiring his imagery and agreeing with him are not the point; the author reverses his words (opposite).\n**Rule to reuse:** When a quote returns, check whether it is used for or against its source.",
          "id": "p_carsq3_4_q4"
        },
        {
          "q": "It is reasonable to conclude from the information presented that poets were constrained in writing about their experiences of the epidemic because:",
          "choices": [
            "few had been able to complete their education because they were caring for the sick.",
            "the poets who might have served as their models wrote in a style inappropriate to the subject of illness.",
            "they knew very little about the poetic traditions that had preceded them.",
            "they were intimidated by the style of the previous generation of poets."
          ],
          "ans": 1,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe3-cars:81",
          "exp": "1. The cause the passage describes: the lyric before the epidemic “favored the private epiphany” and childhood, so “no usable models existed.”\n2. The available models wrote in a style unfit for illness.\n3. Intimidated is the trap: the old style was unhelpful, not frightening.\n4. Lost schooling is never mentioned (out of scope); knowing little of tradition runs opposite, since they “leaned on the old elegy.”\n**Rule to reuse:** Pick the cause the passage actually describes, not a plausible extra.",
          "id": "p_carsq3_4_q5"
        },
        {
          "q": "The passage suggests that the poetry of Whitman and Williams was unusual at the time they wrote because it:",
          "choices": [
            "recounted the heroism of soldiers in battle.",
            "contained moving elegies to the dead.",
            "celebrated the progress of the nation's medicine.",
            "depicted the bodily suffering of the sick at close range."
          ],
          "ans": 3,
          "cat": "CMP",
          "skill": "Foundations of Comprehension",
          "subj": "cars",
          "diff": "E",
          "twin": "pe3-cars:82",
          "exp": "1. Find how the exceptions differ from the norm. The norm: poets “tended to prettify” illness or kept it at a distance.\n2. The exceptions: Whitman “recorded their injuries plainly,” and Williams “wrote frankly of his patients' bodies.” They showed suffering up close.\n3. Heroism in battle and elegies are never said of them (out of scope).\n4. Medical progress names their field, but nothing in the passage says they praised it (out of scope).\n**Rule to reuse:** For “unusual because,” find how the exception differs from the norm.",
          "id": "p_carsq3_4_q6"
        },
        {
          "q": "The passage suggests that literary historians changed their assumption that the poems of the epidemic were “a footnote” (final paragraph) because of:",
          "choices": [
            "a reevaluation of the poets of the epidemic.",
            "the advent of postmodernism in literature.",
            "the publication of Ashby's Meridian anthology.",
            "a new emphasis on the contributions of Whitman and Williams."
          ],
          "ans": 0,
          "cat": "CMP",
          "skill": "Foundations of Comprehension",
          "subj": "cars",
          "diff": "E",
          "twin": "pe3-cars:83",
          "exp": "1. Read the clause attached to the change: the account “now looks like the damaging fiction it was” as “Gunn, Doty, and Monette are at last read seriously.”\n2. The change came from reassessing those poets.\n3. Whitman and Williams are praised, but as earlier exceptions, not as the cause of the change.\n4. Postmodernism is never mentioned (out of scope); Ashby's anthology supported the old view (opposite).\n**Rule to reuse:** For “because of,” read the clause attached to the change.",
          "id": "p_carsq3_4_q7"
        }
      ]
    },
    {
      "id": "p_carsq3_5",
      "subj": "cars",
      "type": "passage",
      "topic": "CARS",
      "cats": [
        "CMP",
        "RWT",
        "RBT"
      ],
      "title": "Ownership and job rewards",
      "passage": "How a firm's ownership shapes what its workers get is a tangled question. Still, most researchers seem to accept that people employed by foreign-owned firms collect higher pay, fuller benefits, and better prospects of promotion than people employed by domestic firms, while enjoying less of one other reward: autonomy over how they do their work. Why this should be so is far more disputed, and several explanations have been offered.\n\nProduct markets offer one explanation. Many economists believe that foreign-owned firms gather in industries controlled by a handful of large producers. Firms in such industries usually enjoy greater market power, and with it unusually large profits. Those profits may be what allows foreign-owned firms to outbid domestic ones on wages and benefits.\n\nLabor markets offer a second. A shortage of qualified workers forces employers to sweeten pay and benefits in order to draw applicants. Foreign-owned firms may be better placed and more inclined to do so than domestic firms, chiefly because, as newcomers, they must staff many posts at once. A tight labor market may also push employers to hold valued staff with promotions, again an area where foreign-owned firms may have the edge. A different labor-market account supposes that domestic firms are more often found in small towns, where their workers have fewer alternative employers close by than workers at foreign-owned plants in big cities.\n\nA third explanation concerns organizational structure. Foreign-owned firms typically belong to large corporate groups and so have more divisions and more tiers of management than domestic firms. More divisions and tiers are thought to create more openings for advancement, simply because there are more posts to move into. Size also breeds specialization, and specialized workers depend on one another: each person's tasks must mesh with everyone else's, which narrows individual discretion. Foreign-owned firms must also answer to a distant head office, and its reporting demands encourage formal procedures that further limit employee autonomy.\n\nA fourth explanation looks at the work itself. Highly skilled and credentialed workers usually earn more than others and may also be trusted with more autonomy. Positions in foreign-owned firms are more likely to call for such skills, both because of the specialization just described and because these firms spend more on training. They may also hire better-qualified people to save on supervision. Then again, insofar as monitoring workers is harder in foreign-owned firms and high pay is the reward for high-quality work, these firms may pay more than domestic firms because they cannot accurately tell how well their employees perform. That same difficulty of monitoring could equally account for employees having more autonomy.\n\nThe fifth explanation is unionization. Foreign-owned firms may be unionized more often than domestic firms, which would account for better wages and benefits. Or, alternatively, foreign-owned firms without unions may pay generously for the very purpose of keeping unions out.",
      "questions": [
        {
          "q": "The passage authors' central concern appears to be to:",
          "choices": [
            "explore various factors that might be responsible for the relationship between a firm's ownership and job rewards.",
            "present evidence supporting the claim that employees of foreign-owned firms earn more than those of domestic firms.",
            "advocate greater equity with regard to job rewards for employees of domestic firms.",
            "explain why a firm's nationality of ownership directly affects job rewards."
          ],
          "ans": 0,
          "cat": "CMP",
          "skill": "Foundations of Comprehension",
          "subj": "cars",
          "diff": "E",
          "twin": "pe3-cars:84",
          "exp": "1. Match the purpose to the layout: one paragraph states the pattern, then five paragraphs each offer an explanation that “may” apply.\n2. That is an exploration of possible factors.\n3. Higher pay is taken as agreed in paragraph 1, not argued for (true but not responsive); equity is never advocated (out of scope).\n4. “Directly affects” is too strong: the factors are possibilities, and many, such as industry or location, are not about ownership itself.\n**Rule to reuse:** Match the purpose to the passage's layout.",
          "id": "p_carsq3_5_q1"
        },
        {
          "q": "The discussion of the work itself (paragraph 5) seems to contradict the earlier claim that:",
          "choices": [
            "foreign-owned firms have more tiers of management than do domestic firms.",
            "foreign-owned firms have more difficulty filling jobs than do domestic firms.",
            "workers in foreign-owned firms have more autonomy than those in domestic firms.",
            "workers in foreign-owned firms have less autonomy than those in domestic firms."
          ],
          "ans": 3,
          "cat": "RWT",
          "skill": "Reasoning Within the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe3-cars:85",
          "exp": "1. Paragraph 5 says skilled workers “may also be trusted with more autonomy,” and monitoring trouble could explain “employees having more autonomy.”\n2. The earlier claim it clashes with: foreign-owned employees enjoy “less” autonomy (paragraph 1).\n3. More autonomy is the trap: it matches paragraph 5's own words, but it is not the earlier claim being contradicted.\n4. Tiers of management and filling jobs are not contradicted by paragraph 5 (out of scope).\n**Rule to reuse:** For “contradicts the earlier claim,” pick the earlier claim, not the new one.",
          "id": "p_carsq3_5_q2"
        },
        {
          "q": "The authors intend to suggest in paragraph 5 [from “Then again, insofar as” to “how well their employees perform”] that foreign-owned firms:",
          "choices": [
            "overestimate the quality of their employees' performance.",
            "underestimate the quality of their employees' performance.",
            "hire independent consultants to estimate the quality of their employees' performance.",
            "are willing to pay high fees to obtain an accurate estimate of the quality of their employees' performance."
          ],
          "ans": 0,
          "cat": "RWT",
          "skill": "Reasoning Within the Text",
          "subj": "cars",
          "diff": "D",
          "twin": "pe3-cars:86",
          "exp": "1. Trace the effect back: “high pay is the reward for high-quality work,” and these firms pay more “because they cannot accurately tell how well their employees perform.”\n2. Paying more than the work is worth means they rate their workers too high.\n3. Underestimate is the trap: “cannot accurately tell” could go either way, but higher pay points to overrating.\n4. Consultants and paying for accurate estimates are never mentioned (out of scope).\n**Rule to reuse:** Trace the stated effect back to the direction of the cause.",
          "id": "p_carsq3_5_q3"
        },
        {
          "q": "Which of the following findings would most weaken the claim that because of greater complexity, foreign-owned firms offer more opportunities for promotion and less autonomy than domestic firms (paragraph 4)?",
          "choices": [
            "Openings in foreign-owned firms are most often filled by people already working within the firm.",
            "The larger a firm's staff, the more difficult coordination among employees becomes.",
            "Employee autonomy at domestic firms is constrained by informal supervision.",
            "Most added divisions in foreign-owned firms sit side by side, at the same skill and status level."
          ],
          "ans": 3,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "D",
          "twin": "pe3-cars:87",
          "exp": "1. Find the hidden step: more divisions mean more chances to rise, which assumes the divisions add rungs to a ladder.\n2. If most added divisions sit side by side at the same level, they add no rungs, and the step breaks.\n3. Filling openings from inside fits the promotion claim, and harder coordination fits the autonomy claim; both support it.\n4. Informal supervision at domestic firms touches autonomy, but not the link to complexity (true but not responsive).\n**Rule to reuse:** Find the hidden step, then the finding that breaks it.",
          "id": "p_carsq3_5_q4"
        },
        {
          "q": "Applying the firm–employee autonomy discussion in the passage to a team–athlete situation, which of the following athletes is most likely to have the LEAST autonomy?",
          "choices": [
            "One whose coaches do not supervise individual training",
            "One whose team enforces a formal written code of conduct",
            "One who receives a large signing bonus",
            "One who plays for a team in a small town"
          ],
          "ans": 1,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe3-cars:88",
          "exp": "1. The passage's cause of low autonomy: “formal procedures that further limit employee autonomy.”\n2. In the new setting, a formal written code of conduct plays that role.\n3. Small town is the trap: it sounds confining, but in the passage small towns go with domestic firms, which have more autonomy.\n4. Unsupervised training points to more autonomy (opposite), and a bonus is pay, not control (out of scope).\n**Rule to reuse:** Translate the passage's cause into the new setting, then match.",
          "id": "p_carsq3_5_q5"
        },
        {
          "q": "What does the passage imply about worker autonomy?",
          "choices": [
            "Autonomy is the main job reward in foreign-owned firms.",
            "Autonomy tends to parallel wages.",
            "Most workers desire autonomy.",
            "Few workers think autonomy is important."
          ],
          "ans": 2,
          "cat": "CMP",
          "skill": "Foundations of Comprehension",
          "subj": "cars",
          "diff": "M",
          "twin": "pe3-cars:89",
          "exp": "1. The passage calls autonomy a “reward”: workers enjoy “less of one other reward: autonomy.” A reward is something people want.\n2. Main reward in foreign-owned firms runs opposite: those firms give less of it.\n3. Paralleling wages is the trap: skilled workers may get both, but foreign-owned firms pay more and give less autonomy.\n4. Few caring runs opposite to calling it a reward.\n**Rule to reuse:** When a passage calls something a reward, assume people want it.",
          "id": "p_carsq3_5_q6"
        }
      ]
    }
  ],
  "standalones": []
},
{
  "id": "cars_half_4",
  "title": "CARS Quiz 4",
  "timeMin": 39,
  "order": [
    "p_carsq4_1",
    "p_carsq4_2",
    "p_carsq4_3",
    "p_carsq4_4"
  ],
  "passages": [
    {
      "id": "p_carsq4_1",
      "subj": "cars",
      "type": "passage",
      "topic": "CARS",
      "cats": [
        "RBT",
        "RWT",
        "CMP"
      ],
      "title": "Do cheetah mothers teach?",
      "passage": "The cheetahs live on the short-grass plains of the Serengeti. Followed for months by field biologists from a wildlife institute in Tanzania, the mothers hunted in plain view, and they did something remarkable: they brought live prey back to their cubs. Again and again, a mother ran down a young gazelle, carried it alive to the waiting cubs, and let it go in front of them, then watched as the cubs chased and fumbled. If the gazelle broke away, the mother sprinted after it, knocked it down, and set it before the cubs once more. The researchers said the patience with which mothers staged these lessons, slowly turning clumsy cubs into capable hunters, made the cheetah one of the clearest cases of teaching in a wild mammal.\n\n“In animal behavior research, we call an animal a teacher if it alters its conduct when a naive individual is present, pays a price for doing so, and as a result speeds that individual's learning beyond what it would otherwise manage,” said the team's leader, whose account of the cheetah mothers has reopened argument over what learning and teaching mean among animals.\n\nThe team maintains that its months of watching proved the mothers were teaching. A mother who killed a gazelle at once could feed her family within minutes; releasing it alive for the cubs cost her energy, time, and sometimes the meal itself, when the prey escaped for good. Killing the gazelle and letting the cubs watch would have been far safer. The mothers persisted anyway, according to the team, most likely because a cub that only watches never learns to bring down a twisting, kicking animal by itself.\n\nAccording to the team, the mothers used methods that skilled human teachers have long favored. The lessons were graduated and adaptive, and their pace was set by the cubs. The youngest cubs were given prey that was already dead; older cubs received small, injured prey; the oldest were left to chase healthy animals. If the cubs were failing, the mother intervened again. If they were succeeding, she held back.\n\nNot every scientist accepts that the cubs are acquiring a skill rather than simply receiving information. The psychologist Helen Varga argues that the transfer of information is commonplace among animals. She notes that vervet monkeys give distinct alarm calls for leopards, eagles, and snakes. Calling is dangerous, since it can attract the predator's attention to the caller. But it allows the rest of the troop to take the right evasive action.\n\n“Is that teaching?” Varga asks. “The caller bears a cost. The others gain a benefit, along with knowledge of where the danger is that they would not otherwise have had. Signals like these are found throughout nature, yet nobody describes them as teaching, although information has obviously changed hands, because nothing suggests the caller understands what another animal knows.”\n\nVarga holds that real teaching requires the teacher to grasp, in some way, that the pupil is ignorant. Whether the cheetah mothers actually perceive their cubs' inexperience, or merely follow an inborn routine triggered by the cubs' growing size and changing behavior, remains unresolved, and perhaps it always will.",
      "questions": [
        {
          "q": "Assume that the description of teaching behavior in the second paragraph applies to a human context, not just to the animal world. Which one of the following scenarios would qualify as teaching behavior, according to the criteria the research team adopts?",
          "choices": [
            "A child says her ears are freezing, and the teacher takes off her own hat and shows the child how to pull it down over her ears.",
            "A toddler says he is thirsty, and the teacher shows him how to open his water bottle.",
            "A child miscounts aloud, and the teacher corrects him by counting the blocks properly beside him.",
            "A student of German watches as a teacher points to objects in the room whose names are neuter nouns."
          ],
          "ans": 0,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe3-cars:90",
          "exp": "1. Test every part of the definition: behavior changed for a naive individual, “pays a price,” and faster learning.\n2. The teacher gives up her own hat, so she is cold: that is the cost. She also shows the child how to wear it.\n3. The water bottle and the counting both help a learner, but the teacher pays no cost (missing a part).\n4. Pointing at objects pays no cost either, and nothing shows a change made for this student.\n**Rule to reuse:** Test every part of a definition; the cost part is usually the one missing.",
          "id": "p_carsq4_1_q1"
        },
        {
          "q": "If one assumes that the cheetahs are exhibiting teaching behavior, as the research team maintained, the kind of prey a mother offers would likely be influenced by:",
          "choices": [
            "her own hunger.",
            "her skill at hunting.",
            "her estimate of what her cubs are ready to learn.",
            "the kind of prey other mothers are offering."
          ],
          "ans": 2,
          "cat": "CMP",
          "skill": "Foundations of Comprehension",
          "subj": "cars",
          "diff": "M",
          "twin": "pe3-cars:91",
          "exp": "1. Assume the team's view and follow it: the lessons are “graduated and adaptive,” with “their pace . . . set by the cubs.”\n2. Dead prey for the youngest, injured prey for older cubs, healthy prey for the oldest: the prey tracks what the cubs can handle.\n3. Her own hunger is the trap: mothers do give up meals, but the kind of prey follows the cubs.\n4. Her hunting skill and other mothers' choices are never linked to the kind of prey (out of scope).\n**Rule to reuse:** Assume the stated view, then follow its logic.",
          "id": "p_carsq4_1_q2"
        },
        {
          "q": "In the context of the passage, the comparison between how quickly a mother could kill a gazelle and how long she spends when her cubs are learning is LEAST reliable as an index of how much:",
          "choices": [
            "restraint is exercised by the mother.",
            "help the cubs appear to need.",
            "effort the task being performed should take.",
            "effort is made to guide and instruct the cubs."
          ],
          "ans": 2,
          "cat": "RWT",
          "skill": "Reasoning Within the Text",
          "subj": "cars",
          "diff": "D",
          "twin": "pe3-cars:92",
          "exp": "1. The comparison measures the extra time a mother spends beyond a quick kill. Find what it does not measure.\n2. How much effort the task itself should take is not shown: the extra time comes from the lesson, not from the task.\n3. Restraint and teaching effort are what the extra time does show; the mother holds back from killing and guides the cubs.\n4. The help cubs need is tracked too, since she intervenes when they fail and holds back when they succeed.\n**Rule to reuse:** For LEAST reliable index, find what the evidence does not measure.",
          "id": "p_carsq4_1_q3"
        },
        {
          "q": "Which one of the following groups of people is likely to find support for their educational ideas in Varga's distinction between learning and information?",
          "choices": [
            "Opponents of classroom discussion and debate",
            "Opponents of rote memorization",
            "Proponents of team teaching",
            "Proponents of case study approaches"
          ],
          "ans": 1,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe3-cars:93",
          "exp": "1. Varga's distinction: receiving information is not the same as learning a skill, and true teaching requires grasping what the pupil does not know.\n2. Rote memorization passes on information without that deeper learning, so its opponents find support.\n3. Opposing discussion runs opposite to valuing more than information transfer.\n4. Team teaching and case studies sound richer, but nothing in the passage touches them (out of scope).\n**Rule to reuse:** Translate the passage's distinction into the new setting, then match.",
          "id": "p_carsq4_1_q4"
        },
        {
          "q": "It would be consistent with Varga's views in the passage to regard threats to survival as catalysts for animal responses that are:",
          "choices": [
            "aggressive.",
            "unique.",
            "acquired.",
            "automatic."
          ],
          "ans": 3,
          "cat": "RWT",
          "skill": "Reasoning Within the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe3-cars:94",
          "exp": "1. Varga's own description: alarm calls happen although “nothing suggests the caller understands what another animal knows,” and mothers may “merely follow an inborn routine.”\n2. A response without understanding, set off by danger, is automatic.\n3. Acquired is the trap: the troop gains knowledge, but the caller's response is not learned.\n4. Aggressive runs opposite: the troop flees. Unique runs opposite too: such signals “are found throughout nature.”\n**Rule to reuse:** Match the one-word choice to the speaker's own description.",
          "id": "p_carsq4_1_q5"
        }
      ]
    },
    {
      "id": "p_carsq4_2",
      "subj": "cars",
      "type": "passage",
      "topic": "CARS",
      "cats": [
        "RBT",
        "RWT",
        "CMP"
      ],
      "title": "The trial proofs of Edith Calder",
      "passage": "The exhibition Edith Calder: Iron and Ink made clear once again why so many people count Calder among the great American printmakers of the twentieth century. Although they keep acquiring fresh layers of historical interest, her etchings of the city, many of them drawn directly onto copper plates on the street corners of lower Manhattan in the 1930s and 1940s, have lost none of their kinetic urgency; the best of her prints of pigeons and stray dogs offer dry, pointed comments on human pride; her views of the elevated railway take up where John Sloan and Reginald Marsh left off and lead somewhere unexpected; and in recording public events of every sort, from parades to rent strikes to subway openings, Calder added greatly to the visual record of the city in those decades. With her fondness for tilted perspectives and crowded margins, Calder made prints that at first struck many viewers as careless in their design. Today we can recognize how cunning and surprising her arrangements are, and how finely she often balances incident against pattern.\n\nThe curator, Simon Pryce, built the show around a neglected corner of Calder's output: her trial proofs. Calder pulled these trial impressions from plates still in progress, beginning in the mid-1930s and continuing until the late 1940s, when she stopped drawing her plates outdoors. She never explained why she gave up working in the street, but the weight of the copper and the difficulty of keeping a varnished plate clean amid the city's grime may have played a part.\n\nPryce was particularly drawn to the proofs Calder pulled from her plates of the elevated trains at night, and he selected fourteen of them for the exhibition. In each, the lit windows of the cars race across a dark ground, often crossed by smudged, nearly abstract girders. One startling, lopsided proof shows a single window that seems to float free of its train into the blackness.\n\nThis small group left one eager to see more of the proofs. Yet it was the proofs that set off some of the sharpest disputes among curators. Anne Pruett objected to exhibiting them in any form, because Calder had never approved them. Calder had chosen the finished editions in the estate from among her proofs for printing in full, Pruett observed, but the trial proofs had passed through no such selection. Pruett argued that the estate's thousands of trial proofs and abandoned plates should be kept for scholars alone, never reproduced or put on view.\n\nPryce replied that strict obedience to the profession's rules would leave the estate's “best-kept secrets” buried for good. He also observed that Calder bequeathed her plates, proofs, and sketchbooks to a library in Boston with no restrictions, a sign, he said, that she expected them to be seen and copied. Had Calder wished the proofs to stay hidden, Pryce said, she could easily have destroyed them. Indeed, others noted, some printmakers have shaped their reputations by canceling their plates and burning their trial impressions. Others stressed how much posthumous discoveries have added to what we know of artists. One curator went further still: artists, she said, rarely judge their own work best, and she recalled Franz Kafka's request that his friend Max Brod burn his manuscripts, and Brod's refusal to do so, to the lasting benefit of literature.",
      "questions": [
        {
          "q": "The author's use of the term kinetic urgency (first paragraph) to describe Calder's etchings most likely refers to the etchings':",
          "choices": [
            "ability to capture the rush and motion of city life.",
            "incorporation of animal scenes.",
            "historically significant details and context.",
            "unique compositional strategies."
          ],
          "ans": 0,
          "cat": "CMP",
          "skill": "Foundations of Comprehension",
          "subj": "cars",
          "diff": "M",
          "twin": "pe3-cars:95",
          "exp": "1. Read the phrase the term describes: etchings drawn “on the street corners of lower Manhattan” that have kept their urgency. “Kinetic” means motion.\n2. So the term points to the rush and movement of the city.\n3. Historical details is the trap: the same sentence mentions history, but “Although” sets it against the term.\n4. Animal scenes and composition are separate items later in the sentence (true but not responsive).\n**Rule to reuse:** Read the phrase the term describes, not the clause it is contrasted with.",
          "id": "p_carsq4_2_q1"
        },
        {
          "q": "If Anne Pruett's arguments against the presentation of Calder's trial proofs and abandoned plates (paragraph 4) were accepted, which of the following would NOT be a logical outcome?",
          "choices": [
            "Less of Calder's work would be seen by the general public.",
            "Critical opinion of Calder's abilities would be lacking in some areas.",
            "Calder's trial proofs would be forgotten by all but specialist scholars.",
            "Calder's recognition as one of America's great printmakers would be lessened."
          ],
          "ans": 3,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe3-cars:96",
          "exp": "1. Pruett's rule: the proofs are “kept for scholars alone, never reproduced or put on view.”\n2. That follows for less public viewing, gaps in critical opinion, and proofs known only to scholars.\n3. Lessened recognition does not follow: her fame rests on the finished etchings, which stay on view.\n4. Forgotten by all but scholars sounds extreme, but it is exactly what scholars-only means.\n**Rule to reuse:** For NOT questions, the answer is the one outcome that doesn't follow.",
          "id": "p_carsq4_2_q2"
        },
        {
          "q": "Someone who agreed with Pryce's defense of his choice to show the trial proofs would be most likely to also approve of:",
          "choices": [
            "exhibiting works that an artist had donated to a library for scholarly purposes only.",
            "examining the rest of Calder's trial proofs and selecting some for display.",
            "requiring that artists clearly state their intentions for display and publication when donating works to a library.",
            "organizing an exhibition that included all of Calder's work whether previously shown or not."
          ],
          "ans": 1,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "D",
          "twin": "pe3-cars:97",
          "exp": "1. Pryce's reasons: the bequest had “no restrictions,” and the hidden proofs are worth revealing. His limit: he “selected fourteen.”\n2. Looking through the rest and choosing some fits both his reasons and his limit.\n3. Showing all her work pushes his view too far; he chose a few.\n4. Overriding a scholars-only gift runs opposite to his point about an unrestricted bequest; requiring statements of intent is a new rule he never proposes (out of scope).\n**Rule to reuse:** An extension must fit the view's reasons and its limits.",
          "id": "p_carsq4_2_q3"
        },
        {
          "q": "The curator who used the example of Brod refusing to burn Kafka's manuscripts (final sentence) was most likely implying that:",
          "choices": [
            "the individual wishes of an artist are sometimes outweighed by the greater public and artistic good.",
            "the destruction of an artist's work is never warranted.",
            "once a work of art is created, its destruction is almost a crime against humanity.",
            "great artists will always attempt to keep their works from being seen and must be prevented from doing so."
          ],
          "ans": 0,
          "cat": "RWT",
          "skill": "Reasoning Within the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe3-cars:98",
          "exp": "1. The curator says artists “rarely judge their own work best,” then gives a case where ignoring Kafka's wish helped literature.\n2. So an artist's wishes can sometimes give way to the larger good.\n3. “Never warranted” sounds like the moral, but “rarely” leaves room for exceptions (too extreme).\n4. A crime against humanity and “always attempt” are far stronger than the example supports (too extreme).\n**Rule to reuse:** Cut choices with “never” or “always” when the passage hedges.",
          "id": "p_carsq4_2_q4"
        },
        {
          "q": "By using terms such as cunning, surprising, and finely in describing Calder's work, the author seems to be implying that:",
          "choices": [
            "Calder was not interested in fame or monetary rewards.",
            "Calder's talent is not readily apparent to viewers of her work.",
            "only art experts can appreciate Calder's work.",
            "Calder attempted to do too much with her prints."
          ],
          "ans": 1,
          "cat": "RWT",
          "skill": "Reasoning Within the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe3-cars:99",
          "exp": "1. Read the words against what viewers first thought: her prints “at first struck many viewers as careless.” “Today we can recognize” the cunning.\n2. Her skill was there but took time to see.\n3. Only experts is too extreme: “we” can see it now.\n4. Fame and doing too much are never discussed (out of scope).\n**Rule to reuse:** Read descriptive words against what viewers first thought.",
          "id": "p_carsq4_2_q5"
        },
        {
          "q": "If it were established with certainty that Calder did, as the author suggests, stop drawing her plates outdoors because of “the weight of the copper and the difficulty of keeping a varnished plate clean amid the city's grime” (paragraph 2), this information would best support which of the following arguments?",
          "choices": [
            "Calder would have liked her trial proofs printed in full editions once technology made this feasible.",
            "Calder felt that drawing plates outdoors was stylistically inferior to working in the studio.",
            "The trial proofs should be viewed as finished products and not reproduced.",
            "Calder would have returned to drawing her plates outdoors once materials improved."
          ],
          "ans": 3,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe3-cars:100",
          "exp": "1. The cause was practical: heavy copper and dirty varnish. Remove that cause, and the behavior should come back.\n2. Lighter, cleaner materials would let her return to working outdoors.\n3. Printing the proofs in full mentions technology, but the problem was drawing outdoors, not printing (true but not responsive).\n4. Style and the proofs' status have nothing to do with a practical cause (out of scope).\n**Rule to reuse:** If a cause is removed, predict the behavior resumes.",
          "id": "p_carsq4_2_q6"
        }
      ]
    },
    {
      "id": "p_carsq4_3",
      "subj": "cars",
      "type": "passage",
      "topic": "CARS",
      "cats": [
        "CMP",
        "RWT",
        "RBT"
      ],
      "title": "The FairBloom label",
      "passage": "Shoppers at one of the largest grocery chains in the Netherlands will soon find the FairBloom label on every bunch of cut flowers in the store, the chain announced recently. It also plans to stock more potted plants from FairBloom-certified farms. The news was released to mark “Bloom Fair Week,” a week-long promotion of FairBloom goods.\n\nTo earn FairBloom certification, a buyer must give growers a price high enough to cover sustainable cultivation and to provide a living income. FairBloom roses, for instance, carry a floor price of 22 cents a stem, no matter how far the auction price falls. Small growers must join cooperatives or comparable associations run on one member, one vote. Large farms and packhouses can use the label provided they pay workers fair wages; satisfy health, safety, and environmental rules, among them limits on pesticides; let workers form unions or other associations; supply protective clothing to anyone handling chemicals; and employ no children and no forced labor.\n\nFairBloom has its critics. Victor Lindahl, who directs the Center for Trade Freedom in Brussels, calls the FairBloom campaign “a well-meaning dead end.” He argues, not without justice, that flower prices fell not because big wholesalers were greedy but because vast greenhouse farms spread rapidly in a few countries, while cheaper air freight and refrigerated shipping opened European markets to faraway growers.\n\nIf we want to help small growers, in Lindahl's view, we should push them either out of flower growing and into better-paid work (here he is right to name rich countries' tariffs and farm subsidies as barriers that must come down) or toward costlier, higher-value products, such as rare varieties sold straight to florists.\n\nBut FairBloom arguably does just what Lindahl prescribes: it moves growers toward a premium product that fetches a better price. Free-market economists raise no complaint when companies openly play on vanity to sell things. When brides pay $400 for a bouquet because a celebrated designer arranged it, no economist protests that the market has been distorted. Why complain, then, when shoppers decide to pay $18 for a dozen roses they know were raised with few pesticides by workers whose children can now stay in school?\n\nThe economists' answer might be that anyone eager to keep growers' children in school should buy an ordinary dozen for $14 and send the $4 difference to a charity that pays for schooling in farm villages.\n\nFairBloom, however, has strengths of its own. Growers know they must deliver flowers shoppers want, valued both for freshness and for how they were grown. When the flowers sell well, growers can be proud of producing something sought after in faraway cities. To the growers themselves, a premium earned for a FairBloom crop beats a charitable gift that would come whatever they did and however good their flowers were.\n\nA shopper who pays a premium for the FairBloom label is hardly more “anti-market” than one who splurges on a designer brand, and the FairBloom purchase reflects better ethical priorities. FairBloom is no government handout; its fortunes rest on what shoppers want, not on lobbying. Fortunately, demand is climbing fast in the Netherlands and across much of Europe. With luck, shoppers in the rest of the wealthy world will soon want the label just as much.",
      "questions": [
        {
          "q": "The author mentions “Bloom Fair Week” (first paragraph) most likely in order to:",
          "choices": [
            "provide background information.",
            "imply a judgment.",
            "question a practice.",
            "include Dutch terminology."
          ],
          "ans": 0,
          "cat": "RWT",
          "skill": "Reasoning Within the Text",
          "subj": "cars",
          "diff": "E",
          "twin": "pe3-cars:101",
          "exp": "1. The detail comes before the argument starts, in a paragraph that only reports the chain's news.\n2. So it gives background.\n3. Implying a judgment is the trap: “Fair” sounds loaded, but the author is only naming the event.\n4. Nothing is questioned, and the name is English, not Dutch (out of scope).\n**Rule to reuse:** Before the argument starts, a detail is usually background.",
          "id": "p_carsq4_3_q1"
        },
        {
          "q": "According to the passage, FairBloom certification procedures take into account all of the following EXCEPT which one?",
          "choices": [
            "Social justice",
            "Environmental responsibility",
            "Market value",
            "Ethical behavior"
          ],
          "ans": 2,
          "cat": "CMP",
          "skill": "Foundations of Comprehension",
          "subj": "cars",
          "diff": "M",
          "twin": "pe3-cars:102",
          "exp": "1. Check each item. Social justice: a “living income” and unions. Environmental responsibility: “limits on pesticides.” Ethical behavior: “no children and no forced labor.”\n2. Market value is ruled out: the floor price holds “no matter how far the auction price falls.”\n3. Environmental responsibility is easy to miss, but the pesticide limits are listed.\n**Rule to reuse:** For EXCEPT, the answer is the one item the passage rules out or omits.",
          "id": "p_carsq4_3_q2"
        },
        {
          "q": "If Victor Lindahl's information is correct, how reasonable is his claim that FairBloom is “a well-meaning dead end” (paragraph 3)?",
          "choices": [
            "Not very reasonable, because his information concerns other countries, not the Netherlands",
            "Not very reasonable, because it indicates a misunderstanding of the purpose of FairBloom",
            "Very reasonable, because without the support of large wholesalers, FairBloom is ineffective",
            "Very reasonable, because his information deals specifically with flower prices"
          ],
          "ans": 1,
          "cat": "RWT",
          "skill": "Reasoning Within the Text",
          "subj": "cars",
          "diff": "D",
          "twin": "pe3-cars:103",
          "exp": "1. Grant his facts: prices fell because of big greenhouse farms and cheap freight, not greedy wholesalers.\n2. The label does not depend on blaming wholesalers; it moves growers to “a premium product,” as Lindahl himself advises. His facts do not reach his conclusion.\n3. Being about flower prices is true, but the label is not only about prices (true but not responsive).\n4. Other countries is beside the point, since the label works across markets; wholesalers' support is never said to be needed (out of scope).\n**Rule to reuse:** True evidence can still fail to reach a broad conclusion.",
          "id": "p_carsq4_3_q3"
        },
        {
          "q": "With which of the following statements about Victor Lindahl's comments would the passage author most likely agree?",
          "choices": [
            "They are not without some merit.",
            "They are inhumane.",
            "They are internally consistent.",
            "They are justifiably biased."
          ],
          "ans": 0,
          "cat": "CMP",
          "skill": "Foundations of Comprehension",
          "subj": "cars",
          "diff": "M",
          "twin": "pe3-cars:104",
          "exp": "1. Concession words show partial agreement: he argues “not without justice,” and “he is right to name” the trade barriers.\n2. So the author finds some merit in his comments.\n3. Internally consistent is the trap: the author turns his own advice against his conclusion.\n4. Inhumane and justifiably biased are far harsher or odder than anything the author says (out of scope).\n**Rule to reuse:** Concession words like “some” and “correctly” signal partial agreement.",
          "id": "p_carsq4_3_q4"
        },
        {
          "q": "Suppose that there were no trade barriers in existence anywhere for the import and export of shoes. Information in the passage suggests that which of the following would most likely be the case?",
          "choices": [
            "FairBloom-style shoes would develop.",
            "Shoemaking would be a profitable industry.",
            "“Designer” equivalents would flood the shoe market.",
            "The shoe industry would develop more efficient technologies."
          ],
          "ans": 1,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "D",
          "twin": "pe3-cars:105",
          "exp": "1. The obstacle the passage names: tariffs and subsidies are “barriers that must come down” before poor producers can find better-paid work.\n2. Remove the barriers, and the work they block becomes profitable.\n3. Better technology appears in the passage (cheaper freight), but not as a result of free trade (true but not responsive).\n4. FairBloom-style labels and designer goods are never linked to trade barriers (out of scope).\n**Rule to reuse:** Remove the obstacle the passage names and predict its effect.",
          "id": "p_carsq4_3_q5"
        },
        {
          "q": "Which of the following, if assumed to be true, most supports the author's position on FairBloom?",
          "choices": [
            "It is difficult to monitor growers' compliance with labor standards.",
            "People will hesitate to pay $18 for a dozen roses.",
            "Many non-FairBloom buyers pay growers a fair price.",
            "Much of the money given to charities does not reach its intended recipients."
          ],
          "ans": 3,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe3-cars:106",
          "exp": "1. The main objection: buy ordinary roses and “send the $4 difference to a charity.”\n2. If charity money often fails to arrive, that objection falls, and the label looks better.\n3. Hard monitoring and hesitant shoppers both hurt the label (opposite).\n4. Fair-paying non-FairBloom buyers neither help nor hurt the label (true but not responsive).\n**Rule to reuse:** To support an argument, knock down its main objection.",
          "id": "p_carsq4_3_q6"
        },
        {
          "q": "The hope expressed by the author in the last paragraph depends on an increase in:",
          "choices": [
            "political lobbying.",
            "trade barriers.",
            "consumers' prioritization of ethics.",
            "consumers' disdain for designer brands."
          ],
          "ans": 2,
          "cat": "CMP",
          "skill": "Foundations of Comprehension",
          "subj": "cars",
          "diff": "E",
          "twin": "pe3-cars:107",
          "exp": "1. The condition the author names: FairBloom's “fortunes rest on what shoppers want,” and the purchase “reflects better ethical priorities.”\n2. So the hope needs more shoppers who put ethics first.\n3. Lobbying runs opposite: the label depends “not on lobbying.” Trade barriers are what the author wants removed.\n4. Scorn for designer brands is the trap: the author compares the two but never needs shoppers to scorn brands.\n**Rule to reuse:** Find the condition the author says success depends on.",
          "id": "p_carsq4_3_q7"
        }
      ]
    },
    {
      "id": "p_carsq4_4",
      "subj": "cars",
      "type": "passage",
      "topic": "CARS",
      "cats": [
        "RBT",
        "RWT"
      ],
      "title": "The madrasa thesis",
      "passage": "In The Endowed House of Learning, the historian Karim Haddad and the Latinist Margaret Ellery argue that “a large body of direct and circumstantial evidence shows that the colleges of medieval Paris and Oxford were modeled on the madrasa of the Islamic world.” Haddad and Ellery draw both on the long Islamic tradition of founding colleges of law through charitable endowments, or waqfs, and on the records of Latin founders such as Jocius of London and Walter de Merton to support their claim that “the endowed madrasa, with its lodging, stipends, and permanent income for scholars, not only preceded the first Latin colleges but also furnished the pattern from which they were built.”\n\nMany scholars of Islam and many teachers have embraced this argument, now called the madrasa thesis. In one review of a world history curriculum, for example, a panel urged teaching that Islamic institutions “such as the endowed college have shaped the development of universities in Europe and around the world.”\n\nMany historians, however, remain unconvinced by the madrasa thesis in general or by Haddad and Ellery's version of it in particular. Critics observe that Jocius, in founding the College of the Eighteen in Paris in 1180, drew on the hospital of the Hôtel-Dieu, where his eighteen poor clerks were first lodged, as well as on the rules of monastic houses. They also note that Latin Christians already knew perpetual charitable foundations, which the Church had used for centuries to support hospitals, almshouses, and monasteries.\n\nThe historian Lucy Brandt argues that the parallels between the madrasa and the early colleges are inexact: although the Paris colleges, like the madrasas, housed students on endowed income, the madrasa was built around a salaried teacher of law, whereas most early colleges employed no teachers at all and sent their residents to lectures elsewhere. Furthermore, Brandt writes, Haddad and Ellery depend on a single source, an unsigned letter attributed to a returning crusader, to support their account of how Islamic practice passed over several generations into the statutes of the first colleges.\n\nAccording to the historian Henri Garnier, Haddad and Ellery hold that the madrasa reached the Latin colleges by two routes: one ran through reports that travelers and crusaders carried home directly to the founders, and the other through Islamic practices that Latin founders observed and adopted as models when they designed their own houses. In weighing the second claim, Garnier says, three different pictures of the madrasa must be kept apart: (a) the madrasa as it actually was in the eleventh and twelfth centuries; (b) the madrasa as Latin founders of the twelfth and thirteenth centuries understood it to be; and (c) the madrasa as advocates of the thesis have described it. In Garnier's view, only the founders' picture of the madrasa could have shaped the colleges.\n\nHad the founders known more about the madrasa, Garnier continues, they would probably have found it of no use as a model for their own houses: “The madrasa trained jurists in a sacred law under a master chosen by the donor. The Latin founders wanted to house poor clerks who would study the liberal arts and theology in a university governed by its own masters. The two institutions served fundamentally different kinds of learning.”",
      "questions": [
        {
          "q": "The point of some historians regarding Jocius (paragraph 3) is vulnerable to which of the following criticisms?",
          "choices": [
            "They likely reverse cause and effect.",
            "They fail to appreciate an argument by analogy.",
            "They invoke an inapplicable principle.",
            "They unjustifiably assume a mutual exclusivity."
          ],
          "ans": 3,
          "cat": "RWT",
          "skill": "Reasoning Within the Text",
          "subj": "cars",
          "diff": "D",
          "twin": "pe3-cars:108",
          "exp": "1. Their point: Jocius drew on the Hôtel-Dieu and monastic rules, so he did not draw on the madrasa.\n2. But a founder can use several models at once. Assuming one source rules out another is assuming mutual exclusivity.\n3. Reversed cause is the trap: dates are involved, but nothing is flipped.\n4. No analogy or general principle is at work in their point (out of scope).\n**Rule to reuse:** “Used X” does not prove “didn't use Y.”",
          "id": "p_carsq4_4_q1"
        },
        {
          "q": "The passage implies that, according to Brandt, to say A influenced B, A and B must:",
          "choices": [
            "be more or less similar.",
            "be the same.",
            "have at least one feature in common.",
            "have more features in common than not."
          ],
          "ans": 1,
          "cat": "RWT",
          "skill": "Reasoning Within the Text",
          "subj": "cars",
          "diff": "D",
          "twin": "pe3-cars:109",
          "exp": "1. Brandt admits a shared feature (both “housed students on endowed income”) but rejects influence because of one difference: teachers.\n2. If one difference sinks the claim, her standard is that the two be the same.\n3. More or less similar is the trap: they are similar, which is why her objection implies she wants an exact match.\n4. One feature in common and more features in common than not are both met here, yet she still rejects influence, so neither is her standard.\n**Rule to reuse:** If a small difference sinks the claim, the standard is identity.",
          "id": "p_carsq4_4_q2"
        },
        {
          "q": "Suppose that while drafting the statutes of an early college, its founder wrote privately that the endowed schools of the Muslim cities “deserve our closest study” and would help in designing the new house. This supports which of the following, as their views are presented in the passage?",
          "choices": [
            "Haddad and Ellery",
            "Brandt",
            "Garnier",
            "The passage author"
          ],
          "ans": 0,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe3-cars:110",
          "exp": "1. Sort the voices: Haddad and Ellery argue for influence; Brandt and Garnier argue against; the author mostly reports.\n2. A founder studying the madrasa while drafting statutes is direct evidence of influence, so it supports Haddad and Ellery.\n3. Garnier is the trap: he cares about the founders' picture of the madrasa, but he concludes they would have rejected it as a model.\n4. Brandt doubts the parallels, and the author takes no clear side (opposite or out of scope).\n**Rule to reuse:** Sort the voices first: who argues for, who against.",
          "id": "p_carsq4_4_q3"
        },
        {
          "q": "The principles common to the madrasa and the Latin colleges are present in the charitable schools of almost all literate societies. What is the relevance of this to the information provided in the passage?",
          "choices": [
            "It strengthens Brandt's objection.",
            "It reinforces the three-part distinction made by Garnier.",
            "It extends the reach of Haddad and Ellery's thesis.",
            "It challenges Haddad and Ellery's thesis."
          ],
          "ans": 3,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "D",
          "twin": "pe3-cars:111",
          "exp": "1. If almost every literate society has these principles, Latin founders could have reached them without the madrasa.\n2. A feature everyone shares cannot show who borrowed from whom, so it challenges the thesis.\n3. Extending the thesis is the trap: wider reach sounds like support, but it undercuts the madrasa as the source.\n4. Brandt's objection is about inexact parallels, and Garnier's distinction is about pictures; the new fact touches neither (out of scope).\n**Rule to reuse:** A feature everyone has can't prove who borrowed from whom.",
          "id": "p_carsq4_4_q4"
        },
        {
          "q": "The point that Garnier makes about the three pictures of the madrasa (paragraph 5) is most analogous to:",
          "choices": [
            "the argument that missionaries often readily adopt the customs of the people they hope to convert.",
            "the claim that mapmakers draw a coastline as they perceive it, rather than as it can be empirically measured.",
            "the idea that translators must understand the beliefs of a people before they can render its poetry.",
            "the belief that the underlying rules of chess have remained constant across centuries and cultures."
          ],
          "ans": 1,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe3-cars:112",
          "exp": "1. Name the logic: what shaped the colleges was the madrasa as the founders “understood it to be,” not as it “actually was.” Perception, not reality.\n2. Mapmakers drawing a coast as they perceive it, not as it measures, has the same logic.\n3. Translators and beliefs sounds scholarly, but it is not about perception versus reality.\n4. Missionaries adopting customs and chess rules staying constant are about borrowing and sameness, not perception (out of scope).\n**Rule to reuse:** Name the passage's logic in a few words, then find its twin.",
          "id": "p_carsq4_4_q5"
        }
      ]
    }
  ],
  "standalones": []
},
{"id":"cars_half_5","title":"CARS Quiz 5","timeMin":49,"order":["p_carsq5_1","p_carsq5_2","p_carsq5_3","p_carsq5_4","p_carsq5_5"],
"passages":[
{"id":"p_carsq5_1","subj":"cars","type":"passage","topic":"CARS","cats":["RWT","RBT","CMP"],"title":"Tower Builders of the Halvar Coast",
"passage":"Along the windswept Halvar coast stand dozens of tall, hollow towers of dry-laid stone, and for generations the question of who built them invited guesswork. For decades, travelers’ accounts filled the gaps with tales of giant mariners and drowned kingdoms. A romantic notion, widely repeated, credited them to a seafaring race that had since disappeared. That notion collapsed in the 1890s, when the geologist Mathilde Arnaud showed that the towers had been raised by the forebears of the coast’s present inhabitants, and further that tower building had gone on in a few valleys until colonial missionaries landed.\n\nEven so, scholars hesitated to grant that the coastal peoples had invented the towers on their own. The practice seemed to appear on the coast abruptly and rather late, and borrowing from some older center looked like the most natural explanation. Some proposed that the idea had traveled south from the frozen straits, together with the net-impressed pottery common along the coast; they conceded, though, that neither towers nor such pottery had turned up anywhere along the route between. Others had the custom arriving by boat from the southern archipelago.\n\nThe favored theory, however, looked inland, to the Quell delta in the west, and imagined either the spread of ideas or the migration of settlers. The height of the towers suggested a large crew of workers with spare months for building. The carved soapstone lamps placed inside them seemed to be the work of full-time artisans who no longer had to hunt or fish. Such spare time and such specialists, it was held, could arise only among farmers, and so scholars concluded that the tower builders grew rye, chickpeas, and gourds, all crops first domesticated in the delta. From these pieces a tidy story emerged: delta colonists brought their crops, their potting, and their towers to the coast and ruled the local fishing peoples as an aristocracy.\n\nThe story began to fray as dating improved. The towers of the northern coast proved older than those nearer the delta, although a custom spreading outward from the west should have left younger sites, not older ones, the farther it traveled. Surveys along the eastern margin of the delta found no earlier tower-building people from whom the coastal builders could have learned. And when the hamlets beside the northern towers were dug, their soil held almost no trace of rye. Each of these findings, taken alone, might have been explained away; together they were hard to dismiss.\n\nThe flagging delta theory was revived for a time by the site of Brask Hollow, at the coast’s western end, where charcoal from the oldest tower gave a date near 1400 BC, roughly eight centuries earlier than the northern towers. Lying a short walk from the main pass out of the delta, Brask Hollow seemed an obvious landing point for delta migrants, and at first it looked like exactly what the theory needed. Yet its pottery bore no sign of delta workmanship, and rye was nowhere to be found. Gourds may well have been grown there, but they say little about ties to the delta, since gourds had already spread along the whole coast by 2100 BC.",
"questions":[
{"q":"The author assumes that the spread of gourds along the Halvar coast:","choices":["occurred alongside the spread of pottery.","is evidence of the crop’s hardiness.","was not due to delta influence.","explains why rye was not found at Brask Hollow."],"ans":2,"cat":"CMP","skill":"Foundations of Comprehension","subj":"cars","diff":"M","twin":"pe4-cars:60","exp":"1. The author says gourds “say little about ties to the delta, since gourds had already spread along the whole coast by 2100 BC.”\n2. That reasoning works only if the early spread itself did not come from the delta. That is the missing link: it was not due to delta influence.\n3. Alongside pottery is the opposite: Brask Hollow pottery “bore no sign of delta workmanship.” Hardiness is never discussed (out of scope). The missing rye is a separate fact the author never ties to gourds (out of scope).\n**Rule to reuse:** For “the author assumes,” find the reasoning and supply its missing link.","id":"p_carsq5_1_q1"},
{"q":"Which of the following of the scholars’ assumptions described in paragraph 3 is NOT supported by evidence or reasoning in the passage?","choices":["The tower builders had a large crew of workers.","The tower builders had spare months for building.","The tower builders grew rye, chickpeas, and gourds.","The tower builders included full-time artisans."],"ans":2,"cat":"RWT","skill":"Reasoning Within the Text","subj":"cars","diff":"M","twin":"pe4-cars:61","exp":"1. The crew and the spare months rest on evidence: “The height of the towers suggested” them.\n2. The artisans rest on evidence too: the lamps “seemed to be the work of full-time artisans.”\n3. The reasoning shows only that the builders farmed. Nothing shows they grew these three crops in particular, and later digs found “almost no trace of rye.”\n4. The other three are true but not the answer: each has a reason in the passage.\n**Rule to reuse:** For NOT supported, find the claim with no “suggested” or “seemed” before it.","id":"p_carsq5_1_q2"},
{"q":"Which of the following aspects of the towers described in the passage best explains scholars’ reluctance to grant that the coastal peoples invented them?","choices":["Their seemingly sudden appearance","Their relatively early appearance","Their height","Their purpose"],"ans":0,"cat":"RWT","skill":"Reasoning Within the Text","subj":"cars","diff":"E","twin":"pe4-cars:62","exp":"1. The claim: scholars “hesitated to grant” local invention.\n2. The next sentence gives the reason: the practice “seemed to appear on the coast abruptly and rather late.”\n3. Early appearance is the opposite (“rather late”). Height is used for a different point, the workforce (not responsive). Purpose is never discussed (out of scope).\n**Rule to reuse:** For “best explains,” read the sentence right after the claim.","id":"p_carsq5_1_q3"},
{"q":"If net-impressed pottery were found in the lands between the frozen straits and the Halvar coast, this would support the notion that tower building spread from:","choices":["the southern archipelago.","the frozen straits.","the eastern mainland.","the Quell delta."],"ans":1,"cat":"RBT","skill":"Reasoning Beyond the Text","subj":"cars","diff":"E","twin":"pe4-cars:63","exp":"1. The northern theory tied towers to “net-impressed pottery” coming “south from the frozen straits.”\n2. Its admitted weakness: no such pottery “had turned up anywhere along the route between.”\n3. Pottery found along that route fixes exactly that weakness.\n4. The archipelago and the delta are rival theories this find does not touch; the eastern mainland is never named (out of scope).\n**Rule to reuse:** New evidence helps the theory whose admitted weakness it fixes.","id":"p_carsq5_1_q4"},
{"q":"Which of the following findings would most weaken the delta hypothesis as presented in the passage?","choices":["An abundance of free time does not go along with an abundance of fine soapstone carving.","Pottery from the Quell delta closely matches pottery found beside the coastal towers.","There is evidence that migrants left the Quell delta about 1400 BC for the interior plains.","Groups that take up farming usually end up with less free time than they had as foragers."],"ans":3,"cat":"RBT","skill":"Reasoning Beyond the Text","subj":"cars","diff":"D","twin":"pe4-cars:64","exp":"1. The chain: tall towers and fine lamps mean spare time and specialists, which “could arise only among farmers,” so the builders farmed delta crops.\n2. Every later step needs the link that farming creates spare time. If farming cuts free time, the chain breaks.\n3. Free time without carving is too weak: tower height alone still suggests spare time, so the chain to farming survives. Matching pottery would help the theory (opposite). Migrants to the interior plains are out of scope.\n**Rule to reuse:** To weaken a chain, attack the link every later step needs.","id":"p_carsq5_1_q5"},
{"q":"The author describes the research of Mathilde Arnaud most likely because it:","choices":["discredits the belief that the towers were built by a vanished race.","supports the belief that people from the Quell delta influenced tower building.","establishes when tower building occurred on the Halvar coast.","challenges the diffusion theory put forward by scholars."],"ans":0,"cat":"RWT","skill":"Reasoning Within the Text","subj":"cars","diff":"E","twin":"pe4-cars:65","exp":"1. The verb attached to Arnaud: the vanished-race notion “collapsed” when she “showed” local forebears built the towers.\n2. So her work discredits the vanished-race belief.\n3. The delta theory comes later and is not hers (out of scope). She shows who built them and that building lasted until missionaries, not when it began (not responsive). The diffusion theories come after her work, and she never addresses them (not responsive).\n**Rule to reuse:** For “describes X because,” find the verb the author attaches to X.","id":"p_carsq5_1_q6"}
]},
{"id":"p_carsq5_2","subj":"cars","type":"passage","topic":"CARS","cats":["RWT","CMP","RBT"],"title":"Dentists and the Countryside",
"passage":"Many people in the rural United States have poor access to dental care. The problem has two roots: the large number of Americans who carry no dental coverage, and the tendency of dentists to open their practices in well-off cities and suburbs.\n\nDental schools could help by admitting, preparing, and placing more graduates who want to work in the countryside. In the Journal of Dental Education, L. M. Brandt reports that students who grew up in rural counties are more likely to enter general dentistry and to settle back home; that residents who train in rural clinics tend to remain in country practice; that general dentistry is the core of rural dental care; and that dentists tend to open offices near where they trained. This strategy lets the market do the work. New dentists move toward neglected counties because they want to, not because a government delivery program, with all the cost, conflict, and red tape such programs can bring, has sent them there. Strategies of this kind are hard to test with controlled trials, yet there is plenty of evidence that they succeed. Public dental schools in largely rural states, above all those that define their purpose as producing general dentists, see large shares of their graduates end up in small-town practice. Research-centered private schools in large cities that show no interest in general dentistry, by contrast, place almost no graduates in rural areas.\n\nWell-aimed incentives offer another way to draw dentists outward. The approach rests on the premise that dentists, like other professionals, behave as rational economic actors. Raise the pay for rural work, the argument goes, and more dentists will choose it. New Zealand and Norway have had some success with this method, offering several kinds of bonus payments to selected dentists who serve remote districts.\n\nWhere neither training nor pay changes where dentists work, the main remaining tool is a program that delivers care directly to the places that lack it. Such programs are many; two of the best known are the public school sealant clinics and the state-run mobile dental vans. These two public efforts are still the leading safety net for dental care in rural America.\n\nLast, teledentistry (the use of digital images and video links to examine and advise patients from afar) holds great promise for rural communities. At present the field is energetic but loosely organized; public agencies and private firms are running trials side by side. Some uses, such as sending dental X-rays to a distant specialist for reading, are already routine, while others, such as orthodontic checkups by video, are available in many places yet follow no common rules for image transfer, follow-up, quality review, or billing.\n\nFor teledentistry to serve rural patients well, three problems must be solved. Licensing rules must be revised so that dentists in cities can lend their skill to distant towns, even across state lines. A shared technical network is needed, letting small-town offices consult many distant specialists at a fair price without being locked into one vendor. And insurers must be obliged to cover care given at a distance at reasonable rates.",
"questions":[
{"q":"What is the main topic of the passage?","choices":["Solutions to problems with the geographic distribution of dentists in the U.S.","Proposed revisions to the current urban and rural dental care systems in the U.S.","Dental diseases that strike rural residents of the U.S. more often than others","Differences in the quality of dental care across regions of the U.S."],"ans":0,"cat":"CMP","skill":"Foundations of Comprehension","subj":"cars","diff":"E","twin":"pe4-cars:66","exp":"1. Paragraph 1 names the problem: dentists settle in “well-off cities and suburbs.”\n2. Every later paragraph offers a fix: schools, incentives, direct programs, teledentistry.\n3. Revising whole urban and rural systems is too broad. Rural disease rates are out of scope. Quality is never compared; the passage is about access (out of scope).\n**Rule to reuse:** For main topic, pick the choice that covers every paragraph.","id":"p_carsq5_2_q1"},
{"q":"Based on the passage, which of the following factors affect a person’s access to dental care?\n\nI. The person’s level of schooling\nII. Whether the person has dental coverage\nIII. How close dentists practice to the person","choices":["I only","II only","I and III only","II and III only"],"ans":3,"cat":"CMP","skill":"Foundations of Comprehension","subj":"cars","diff":"M","twin":"pe4-cars:67","exp":"1. Paragraph 1 names two roots: Americans “who carry no dental coverage” (II) and dentists who settle in “well-off cities and suburbs” (III).\n2. A patient’s schooling is never named (I is out of scope); the passage’s “students” are dental students.\n3. Keep II and III only.\n**Rule to reuse:** For Roman numerals, keep only what the passage actually names.","id":"p_carsq5_2_q2"},
{"q":"Which of the following best describes the relationship of the reference to Brandt (paragraph 2) to the passage as a whole?","choices":["It questions the importance of a previously mentioned problem.","It supports a previously mentioned solution.","It enables critique of a scenario mentioned later in the passage.","It explains a paradox mentioned later in the passage."],"ans":1,"cat":"RWT","skill":"Reasoning Within the Text","subj":"cars","diff":"M","twin":"pe4-cars:68","exp":"1. Right before Brandt, the author proposes a solution: dental schools “could help by admitting, preparing, and placing” rural-minded graduates.\n2. Brandt’s findings show why that would work, so the reference supports it.\n3. Brandt never doubts the problem (opposite). No later scenario is critiqued with Brandt, and the passage names no paradox (out of scope).\n**Rule to reuse:** For a reference's role, read the claim right before it.","id":"p_carsq5_2_q3"},
{"q":"Which of the following policy suggestions demonstrates acceptance of one or more of Brandt’s claims, as they are described in the passage?","choices":["An increase in the number of total seats at big-city dental schools","Classification of all general dentistry as primary care","Travel grants for city dentists willing to treat rural patients","Tuition aid for people from rural counties who apply to dental schools"],"ans":3,"cat":"RBT","skill":"Reasoning Beyond the Text","subj":"cars","diff":"M","twin":"pe4-cars:69","exp":"1. Brandt claims students “who grew up in rural counties” are likelier to “settle back home.”\n2. Tuition aid for rural applicants only makes sense if that claim is true.\n3. More big-city seats ignores rural origin and rural training (out of scope). Relabeling general dentistry as primary care is not a Brandt claim (out of scope). Travel grants rely on pay, the incentive approach of paragraph 3, not on Brandt (not responsive).\n**Rule to reuse:** For “accepts the claim,” pick the policy that needs the claim to be true.","id":"p_carsq5_2_q4"},
{"q":"For which of the following passage statements is evidence NOT provided?","choices":["“Strategies of this kind are hard to test with controlled trials, yet there is plenty of evidence that they succeed” (paragraph 2).","“[D]entists, like other professionals, behave as rational economic actors” (paragraph 3).","“These two public efforts are still the leading safety net for dental care in rural America” (paragraph 4).","“At present the field is energetic but loosely organized” (paragraph 5)."],"ans":2,"cat":"RWT","skill":"Reasoning Within the Text","subj":"cars","diff":"D","twin":"pe4-cars:70","exp":"1. The training claim is followed by school results: rural public schools send “large shares of their graduates” to small towns.\n2. The economic claim is followed by New Zealand and Norway having “some success.”\n3. The teledentistry claim is followed by examples: X-rays are “already routine,” video checkups have “no common rules.”\n4. The safety-net claim ends its paragraph with nothing after it. Nothing backs it.\n**Rule to reuse:** For NOT supported, find the claim nothing comes after.","id":"p_carsq5_2_q5"},
{"q":"Based on the passage, the author most likely believes that the public school sealant clinics and the state-run mobile dental vans may be:","choices":["preferable to the care options created through the market.","underused in many rural counties.","costly, contentious, and tangled in red tape.","providing care that recipients are not necessarily entitled to."],"ans":2,"cat":"RWT","skill":"Reasoning Within the Text","subj":"cars","diff":"D","twin":"pe4-cars:71","exp":"1. The author’s general view: a “government delivery program” comes “with all the cost, conflict, and red tape such programs can bring.”\n2. The clinics and the vans are “public efforts” that deliver care directly, so that view applies to them.\n3. Preferable to the market is the opposite: the author praises letting “the market do the work.” Underuse and entitlement are never discussed (out of scope).\n**Rule to reuse:** For “author believes,” link the case to the author's stated general view.","id":"p_carsq5_2_q6"}
]},
{"id":"p_carsq5_3","subj":"cars","type":"passage","topic":"CARS","cats":["RBT","RWT","CMP"],"title":"The Hill People of Ossar",
"passage":"Since 1872, when quarrymen in the Ossar hills broke into a cave that held the bones of short, heavy-jawed people, the vanished population now called the Ossar folk has endured an unkind reputation. Their thick bones and plain flint scrapers helped make them the dull country cousins of prehistory. Though their skulls held brains as large as those of the farmers who later settled the valleys below, they have often been pictured as lacking speech, planning, imagination, and the other mental gifts of their successors. On this account, the Ossar folk were bound to fade once the farmers, with their painted pots and polished axes, arrived some 7,000 years ago. Lately, though, research has begun to treat the hill people more generously.\n\nIn 1998, in a rock shelter on the eastern slopes, an Ossar skeleton was found buried with drilled shell beads, likely strung as necklaces, and discs cut from antler. Some researchers have argued that the Ossar folk were imitating the showier finery of the newly arrived farmers. The team behind the 1998 find proposed that the beads were gained by trade. Still others have suggested that the hill people gathered ornaments from camps the farmers had left behind. All of these readings are challenged, however, by the archaeologist Helena Varos. Her study of the beads and of the drills recovered from the shelter points to techniques and raw materials quite unlike those credited to the farmers.\n\nAnd if the Ossar folk made their own ornaments, perhaps to mark kinship or rank, they must have grasped the idea of a symbol. “We cannot say whether the Ossar folk arrived at symbols by themselves or through contact with the farmers,” the prehistorian Marek Dolny says. “What we can say is that they used symbols in no way different in kind from the farmers, and that undermines the claim that their minds were inferior.” Dolny and his coworkers would even turn the old ranking upside down, floating the bold idea that the farmers may have learned certain crafts from the hill people.\n\nMany prehistorians have taken it for granted that the Ossar folk could not hunt for themselves and lived instead on what others left. Surveys of bones from hill caves suggest that they got most of their meat by stealing the kills of bears and lynx, since most bones at Ossar sites come from skulls and hooves, parts that carry little flesh. Reading a heap of bones, though, is something like restoring a shattered mosaic, and some scholars argue that the surveys ignored the most revealing fragments, such as thigh and shin bones, many of which, say Ilse Marten and her colleagues, bear chop and slice marks that point to regular hunting.\n\nThe Ossar folk did not just hunt often; they also made a range of weapons, the archaeologist Tomasz Reid argues. His study of projectile points from thirty-seven Ossar sites shows both antler-tipped and flint-tipped darts, which led him to propose that each kind served for a different quarry.\n\nPut together, these studies leave scholars with new riddles. Signs that the Ossar folk behaved much like the farmers fit poorly with their very different skeletons, which leads some researchers to expect that the two groups would have developed separate ways of life. Many specialists now agree that differences of body alone cannot account for the fate of the Ossar folk. But if the two peoples acted so much alike, why did the hill people disappear?",
"questions":[
{"q":"Which of the following, if true, would most strengthen Varos’s hypothesis (paragraph 2) regarding the ornaments found at Ossar sites?","choices":["They predate the farmers’ settlements in the region.","There are more ornaments made of shell than of antler.","They look identical to ornaments found at farming settlements.","They are typically found at what are believed to be Ossar burial sites."],"ans":0,"cat":"RBT","skill":"Reasoning Beyond the Text","subj":"cars","diff":"M","twin":"pe4-cars:72","exp":"1. Varos holds that the Ossar folk made the ornaments themselves; rivals say they copied, traded for, or gathered the farmers’ ornaments.\n2. If the ornaments are older than the farmers’ settlements, copying, trade and gathering all become impossible.\n3. Shell versus antler counts are not responsive. Identical to farmers’ ornaments is the opposite: it helps the rivals. Burial sites do not show who made them (not responsive).\n**Rule to reuse:** To strengthen, pick the fact that makes rival views impossible.","id":"p_carsq5_3_q1"},
{"q":"Dolny’s argument about the Ossar folk and symbols (paragraph 3) necessarily requires which of the following?","choices":["Proof that the Ossar folk used ornaments as symbols","Proof that the Ossar folk invented ornaments to wear as symbols","Proof that the Ossar folk copied ornament designs from the farmers","Proof that the Ossar folk traded with the farmers to obtain ornaments"],"ans":0,"cat":"RWT","skill":"Reasoning Within the Text","subj":"cars","diff":"M","twin":"pe4-cars:73","exp":"1. Dolny’s point: they “used symbols in no way different in kind from the farmers.”\n2. That point cannot stand unless they really used ornaments as symbols.\n3. Dolny says “We cannot say” whether they got symbols “by themselves or through contact,” so invention, copying and trade are all left open. Each is more than the argument needs (too extreme).\n**Rule to reuse:** For “necessarily requires,” pick only what the argument cannot lose.","id":"p_carsq5_3_q2"},
{"q":"Which of the following, if true, would most weaken Reid’s hypothesis regarding antler-tipped and flint-tipped darts (paragraph 5)?","choices":["Flint-tipped darts are more durable than antler-tipped darts.","Wherever both kinds of dart are found, only one kind of prey animal is found.","Wherever Ossar sites are found, there is a range of crafting tools as well as hunting tools.","Both antler-tipped and flint-tipped darts are found at farming settlements."],"ans":1,"cat":"RBT","skill":"Reasoning Beyond the Text","subj":"cars","diff":"M","twin":"pe4-cars:74","exp":"1. Reid’s link: “each kind served for a different quarry.”\n2. If both kinds turn up where only one prey animal lived, the link fails right where it should hold.\n3. Durability could explain two kinds without touching prey (not responsive). Crafting tools are out of scope. Darts at farming sites say nothing about Ossar prey (out of scope).\n**Rule to reuse:** To weaken, show the hypothesis's link fails where it should hold.","id":"p_carsq5_3_q3"},
{"q":"Which of the following statements best conveys the main point of the passage?","choices":["The Ossar folk did not actually disappear.","The Ossar folk invented ornaments and hunting.","The emerging view depicts the Ossar folk as capable of creative, flexible behavior.","Most researchers credit the Ossar folk with being hardy people who survived the harsh hill winters."],"ans":2,"cat":"CMP","skill":"Foundations of Comprehension","subj":"cars","diff":"E","twin":"pe4-cars:75","exp":"1. Paragraph 1 turns: “Lately, though, research has begun to treat the hill people more generously.”\n2. The rest shows ornaments, symbols, hunting and varied weapons: creative, flexible behavior.\n3. The last line asks “why did the hill people disappear?” (opposite of not disappearing). Inventing ornaments and hunting is too extreme. Surviving winters is never discussed (out of scope).\n**Rule to reuse:** For main point, find the “however” turn in paragraph 1.","id":"p_carsq5_3_q4"},
{"q":"Which of the following best describes the author’s attitude toward the subject of the passage?","choices":["Intrigue","Disbelief","Confusion","Approval"],"ans":0,"cat":"RWT","skill":"Reasoning Within the Text","subj":"cars","diff":"M","twin":"pe4-cars:76","exp":"1. The last lines: the studies “leave scholars with new riddles,” ending on an open question.\n2. Curious interest in riddles is intrigue.\n3. The author reports the new findings without doubting them (disbelief is the opposite). The author lays out the puzzle clearly, not in a muddle (confusion is out of scope). The author never praises the Ossar folk or the studies (approval is too strong).\n**Rule to reuse:** For attitude, read the last lines and match their tone.","id":"p_carsq5_3_q5"}
]},
{"id":"p_carsq5_4","subj":"cars","type":"passage","topic":"CARS","cats":["CMP","RBT","RWT"],"title":"The Playwright as Lamp",
"passage":"One act or five, a play is more than a well-oiled evening out. It is also more than the open window onto real rooms that the stage naturalists promised their audiences. For a good playwright is not really a window; a good playwright is a lamp. One window frames the street much as any other does, a plain pane of glass, but a lamp may be anything from the bare bulb in a church hall to the great rig that floods a national theater with light. When all is said, a play is only as good as the person who wrote it. It shows only what its author has the power to light, and it throws its author’s shadows across the stage.\n\nIt ought to unsettle me, and it does, to discuss my own plays, since both the plays and my comments on them may betray dim corners or blind spots I have never noticed. That sounds as though I dreaded being caught out, as though my plays were disguised diaries or puzzles with a secret key, and as though any character who seems to speak for me must really be me, smuggling my opinions and grudges onto the stage in costume.\n\nWhich is, needless to say, maddening nonsense. No play, not even one built from its author’s childhood, can be taken in so simple-minded a way, though letters from theatergoers show me that people take plays that way constantly. Playwrights are much slyer than the trusting spectator imagines. We are all practiced mimics and quick-change artists; we can put on bodies and voices that belong to someone else. Each of us needs at least a little of the gift for living inside a stranger. Ibsen had that gift in the highest degree; he could speak with complete conviction as Hedda Gabler or Peer Gynt, as a disgraced banker or a stubborn doctor. Chekhov, too, had it in the highest degree. You could no more piece together Chekhov’s life or temperament from his plays than you could rebuild Ibsen from his. Other playwrights, though, have, or use, that gift barely at all. The plays of Eugene O’Neill and Tennessee Williams, for two, are haunted by a returning figure who looks like a double of the man who wrote him.\n\nThe gap between those poles of detachment and self-display is real but not decisive. Some playwrights want to show themselves, some to mask themselves, some to vanish altogether. Some who seem to show themselves are twisting their own image for private purposes. The disorder of a life can be given shape in many ways; but because good playwrights write from what matters most to them, they are sure to appear on stage somewhere, as actors or onlookers or advocates.\n\nIf every play is in some sense autobiography, it is no less true that every memoir is a kind of play. Not long ago I was asked to write a short account of my life for a theater encyclopedia, and the job left me uneasy for three reasons. The first was the struggle to fit my treasured life into a few thousand words; the second was a nagging feeling that I had already written all of it; and the third was the steady temptation, on every page, to invent and embellish. I was dancing in iron boots, weighed down by facts, whereas when I had put some of the same events into plays I could treat them loosely, though out of loyalty to a deeper honesty I still wanted to get them right. And I cannot tell which version is truer.",
"questions":[
{"q":"Which of the following comparisons is consistent with the opinions expressed by the author of this passage?","choices":["Ibsen was a much better playwright than Williams.","Chekhov’s plays are much more personal than Williams’s plays.","Williams’s plays have a wide variety of characters.","Williams’s plays are more clearly personal than Chekhov’s plays."],"ans":3,"cat":"RBT","skill":"Reasoning Beyond the Text","subj":"cars","diff":"M","twin":"pe4-cars:77","exp":"1. Chekhov had the gift of “living inside a stranger” in “the highest degree”; you could not “piece together Chekhov’s life” from his plays.\n2. Williams’s plays are “haunted by a returning figure who looks like a double” of him.\n3. So Williams’s plays are more clearly personal than Chekhov’s.\n4. The author never ranks quality (out of scope). Chekhov more personal is the opposite. A wide variety of characters is the opposite of one “returning figure.”\n**Rule to reuse:** For “consistent with,” stay inside the author's own comparison; don't add rankings.","id":"p_carsq5_4_q1"},
{"q":"Based on the first paragraph, which of the following statements best summarizes the stage naturalists’ view of drama?","choices":["Drama should reveal the author’s inner feelings.","Drama should reorder life’s events in a pleasing manner.","Drama should illustrate life’s important ideas.","Drama should strive to show life’s events exactly as they are."],"ans":3,"cat":"CMP","skill":"Foundations of Comprehension","subj":"cars","diff":"M","twin":"pe4-cars:78","exp":"1. The naturalists promised “the open window onto real rooms.”\n2. A window simply shows what is there, so their view is that drama shows life exactly as it is.\n3. Revealing the author’s feelings is the author’s own “lamp” view, not theirs (author’s view, not the reported one). Pleasing reorder and important ideas are never tied to the naturalists (out of scope).\n**Rule to reuse:** Separate the reported view from the author's reply before answering.","id":"p_carsq5_4_q2"},
{"q":"Based on the passage, the author feels that his audiences are generally:","choices":["very forgiving of the mistakes he makes in his plays.","unconcerned with how they are being manipulated by him.","confused by the way he gives shape to disorder.","quick to assume that he is writing from his own experiences."],"ans":3,"cat":"CMP","skill":"Foundations of Comprehension","subj":"cars","diff":"M","twin":"pe4-cars:79","exp":"1. Lines about the audience: “letters from theatergoers show me that people take plays that way constantly,” meaning as the author speaking in costume.\n2. So they are quick to assume he writes from his own life.\n3. Forgiveness is never mentioned (out of scope). “Trusting” spectators are not described as unconcerned (out of scope). Confusion about how he shapes disorder is never tied to audiences (out of scope).\n**Rule to reuse:** For “author feels about X,” find each line that names X.","id":"p_carsq5_4_q3"},
{"q":"What is the main point of the first paragraph?","choices":["A playwright must be faithful to real life to be successful.","A play reveals its maker’s strengths and weaknesses.","A playwright is like a window that perfectly shows real life.","A playwright’s shadows are what make a play fascinating."],"ans":1,"cat":"CMP","skill":"Foundations of Comprehension","subj":"cars","diff":"E","twin":"pe4-cars:80","exp":"1. The closing claim: a play “shows only what its author has the power to light, and it throws its author’s shadows.”\n2. Light and shadow are the maker’s strengths and weaknesses.\n3. Faithful to real life and the perfect window are the naturalist view the author rejects (reported view). Shadows making a play fascinating is the opposite: shadows are flaws.\n**Rule to reuse:** For a paragraph's point, read its closing claim, not the view it rejects.","id":"p_carsq5_4_q4"},
{"q":"Which of the following statements best summarizes the fourth paragraph?","choices":["There are many ways that playwrights reveal themselves in their plays.","It makes a big difference whether a playwright’s work is detached or self-revealing.","Most playwrights’ lives are disordered, and they create order through writing.","Many playwrights want their lives to be visible in their plays."],"ans":0,"cat":"RWT","skill":"Reasoning Within the Text","subj":"cars","diff":"M","twin":"pe4-cars:81","exp":"1. The paragraph lists playwrights who “show,” “mask,” or “vanish,” or twist their image, yet all are “on stage somewhere.”\n2. That whole list is many ways of revealing themselves.\n3. A big difference is the opposite: the gap is “real but not decisive.” Most lives being disordered is too extreme. Wanting to be visible covers only one item in the list (too narrow).\n**Rule to reuse:** For a summary, pick the choice that covers every item in the list.","id":"p_carsq5_4_q5"}
]},
{"id":"p_carsq5_5","subj":"cars","type":"passage","topic":"CARS","cats":["RBT","RWT","CMP"],"title":"The Franchise Ballet",
"passage":"For more than a century, most of the story ballets that have lasted in the repertory have been adaptations of one kind or another. Their choreographers assumed, however, that these works were original creations of the dance stage and owed nothing to whether the audience knew the source, be it a fairy tale, a novel, or a legend; choreographers routinely bent their sources almost beyond recognition. Such ballets usually received new titles, to signal that they stood on their own.\n\n“Franchise ballets,” by contrast, are dance versions of hugely profitable, much-loved animated films. They are aimed at families who already know and adore the films. To lure those families, the ballets keep the films’ titles and follow their plots scene by scene. Dancers may even be costumed and made up to mimic the source: the principals in the touring Ocean Princess, for instance, wore wigs and gowns copied stroke for stroke from the cartoon. For the most part, such ballets lack the inventiveness that once made story ballet the crown of the classical stage. They are harmless diversions at best, stupefying chores at worst.\n\nWhy, then, have franchise ballets come to dominate the programs of the large national companies, which command the finest stages and the deepest budgets in the country? One reason is that company directors see them as safer wagers than fresher, riskier work. A franchise title arrives with its audience already built. In 1972, the season Winter Lanterns entered the repertory, the best seat at a major company cost $9 (about $65 in today’s money). Today the same seat sells for roughly $180.\n\nA second reason is that choreographers can no longer lean on a shared language of movement. The ballets of the classical “golden age” were all built from one vocabulary, a fusion of court dance, pantomime, and virtuoso leaps and turns that audiences everywhere learned to read as easily as print. When modern dance pushed that vocabulary aside in the middle of the twentieth century, story ballet was slow to respond, and now that modern dance has itself lost its brief hold on the public, no style of movement remains that every audience understands. It is therefore harder still for choreographers to speak to the general public, which makes it likelier that they will fall back on the franchise ballet because they must.\n\nFor these two reasons, the franchise ballet marks a grave defeat for the art. Such works crowd out their competitors precisely because they are safe, and so choreographers find it harder to work at the large companies without submitting to their cramped formulas.\n\nWhat can be done to let original ballets thrive on the major stages? Nothing. Even revivals of classic ballets now tend to need a dancer famous from television to fill the house. It costs too much to mount anything else. Boards that once underwrote a risky premiere now ask first whether the title will sell.\n\nThe franchise ballet, then, is as much a sign of the illness as its cause, and the illness will likely outlast us. Although dance in America remains vigorous, that vigor now lives in small troupes and regional festivals far from the national stages. The old story ballet, with its grandeur and teeming invention, has vanished for good, giving way for now—and perhaps for many years—to a diluted, borrowed imitation of the real thing.",
"questions":[
{"q":"Why does the author most likely mention Ocean Princess (paragraph 2)?","choices":["To make a point about the titles of franchise ballets","To illustrate the closeness of adaptations to sources in franchise ballets","To indicate that costuming is the most important element of a successful adaptation","To provide an example of a ballet that was based on an animated film"],"ans":1,"cat":"RWT","skill":"Reasoning Within the Text","subj":"cars","diff":"M","twin":"pe4-cars:82","exp":"1. The claim before “for instance”: dancers are costumed “to mimic the source.”\n2. Ocean Princess shows that mimicry: gowns “copied stroke for stroke from the cartoon.” It illustrates how close the adaptations stay to their sources.\n3. Titles are a separate point made earlier (not responsive). Costuming as the most important element is too extreme. Based on an animated film is true but not responsive: the example is about copying.\n**Rule to reuse:** For “why mention X,” read the claim right before “for instance.”","id":"p_carsq5_5_q1"},
{"q":"The specific mention by name of Winter Lanterns (paragraph 3) is:","choices":["ironic.","incidental.","dismissive.","significant."],"ans":1,"cat":"RWT","skill":"Reasoning Within the Text","subj":"cars","diff":"E","twin":"pe4-cars:83","exp":"1. Winter Lanterns only dates the year: “the season Winter Lanterns entered the repertory.”\n2. The point is the ticket price, $9 then and $180 now. Swap in any other ballet and nothing changes, so the name is incidental.\n3. No irony or scorn is attached to it (out of scope). It carries no weight in the argument (significant is the opposite).\n**Rule to reuse:** Swap the detail in your head; if nothing changes, it is incidental.","id":"p_carsq5_5_q2"},
{"q":"Which of the following is most like the current situation at the large national ballet companies, as it is described in the passage?","choices":["Pop singers draw bigger crowds when they add acrobatics to their shows.","Gallery owners favor paintings that are cheerful or uplifting in some way.","Most magicians perform at small private parties before moving to large theaters.","Radio stations fill their playlists with familiar hits and add only one new song each week."],"ans":3,"cat":"RBT","skill":"Reasoning Beyond the Text","subj":"cars","diff":"M","twin":"pe4-cars:84","exp":"1. The pattern: safe, familiar works “crowd out their competitors precisely because they are safe”; new work struggles to get in.\n2. Playlists full of familiar hits with one new song a week match that pattern.\n3. Adding acrobatics is about showmanship, not safe familiar fare (out of scope). Uplifting paintings is about mood (out of scope). Small venues first is a career path (out of scope).\n**Rule to reuse:** For “most like,” state the pattern in plain words, then match it.","id":"p_carsq5_5_q3"},
{"q":"The author’s attitude toward franchise ballets is one of:","choices":["enthusiastic endorsement.","grudging admiration.","contingent disappointment.","strong disapproval."],"ans":3,"cat":"CMP","skill":"Foundations of Comprehension","subj":"cars","diff":"E","twin":"pe4-cars:85","exp":"1. The author’s own words: “stupefying chores at worst,” “a grave defeat for the art,” “a diluted, borrowed imitation.”\n2. Those words are strong and negative: strong disapproval.\n3. Endorsement is the opposite. Admiration is never shown (opposite). Contingent disappointment is too weak: the author says “Nothing” can be done, with no condition.\n**Rule to reuse:** For attitude, gather the author's own loaded words and match their strength.","id":"p_carsq5_5_q4"},
{"q":"The ballet The Firebird was built from several Russian folk tales, yet its plot matches none of them. What is the relevance of this to the passage?","choices":["It supports a claim about franchise ballets.","It challenges a claim about story ballets and adaptations.","It challenges a claim about the titles of franchise ballets.","It supports a claim about story ballets that are not franchise ballets."],"ans":3,"cat":"RBT","skill":"Reasoning Beyond the Text","subj":"cars","diff":"M","twin":"pe4-cars:86","exp":"1. Sort the case: The Firebird is a folk-tale story ballet, not a version of an animated film, so it is not a franchise ballet.\n2. Paragraph 1 says such choreographers “routinely bent their sources almost beyond recognition.” A plot that matches none of its tales supports that.\n3. Franchise ballets follow plots “scene by scene,” so it fits no franchise claim (wrong group). It agrees with the adaptation claim, so “challenges” is the opposite. Franchise titles are not responsive.\n**Rule to reuse:** Sort the new case into the right group before judging support.","id":"p_carsq5_5_q5"},
{"q":"Some dance critics scorn the popularity of the “golden age” ballets, preferring less accessible works that they would call “high art.” How would this view most likely be regarded by the passage author?","choices":["The passage equation of franchise and golden age ballets suggests that the author would agree with the critics.","The passage discussion of golden age ballets suggests that the author would regard these critics as unnecessarily dismissive.","The passage discussion of the “shared language of movement” of earlier ballets suggests that the author would side with these critics.","The passage position on the cost of today’s ballet productions suggests that the author would reject the critics’ views."],"ans":1,"cat":"RBT","skill":"Reasoning Beyond the Text","subj":"cars","diff":"D","twin":"pe4-cars:87","exp":"1. The author praises the golden age: a vocabulary audiences “learned to read as easily as print,” and “grandeur and teeming invention.”\n2. So the author would find critics who scorn that popularity unnecessarily dismissive. Verdict and reason both fit.\n3. The passage never equates the two kinds of ballet (opposite). The shared language is praised, so siding with the critics is the opposite. Cost is the wrong reason: it is about safe programming, not the critics’ taste (not responsive).\n**Rule to reuse:** Check both the verdict and the reason in each choice.","id":"p_carsq5_5_q6"},
{"q":"The author views the franchise ballet as:","choices":["innovative.","ambiguous.","derivative.","ambitious."],"ans":2,"cat":"CMP","skill":"Foundations of Comprehension","subj":"cars","diff":"E","twin":"pe4-cars:88","exp":"1. The sharpest phrase: “a diluted, borrowed imitation of the real thing.”\n2. Borrowed imitation translates to derivative.\n3. Innovative and ambitious are the opposite: such ballets “lack the inventiveness” of the old ones. Ambiguous is out of scope: the author’s view is clear.\n**Rule to reuse:** For a one-word view, translate the author's sharpest phrase.","id":"p_carsq5_5_q7"}
]}
],
"standalones":[]},
{"id":"cars_half_6","title":"CARS Quiz 6","timeMin":41,"order":["p_carsq6_1","p_carsq6_2","p_carsq6_3","p_carsq6_4"],
"passages":[
{"id":"p_carsq6_1","subj":"cars","type":"passage","topic":"CARS","cats":["RBT","CMP"],"title":"Film, Feeling and Reason",
"passage":"In the early decades of cinema, the reformers who campaigned for strict film censorship held that the movies’ grip on the feelings justified keeping most films from the public. Their case depended on a conviction that the passions are unreasonable: they weaken the control of reason over the individual viewer and, by extension, over the nation. Underneath lay the assumption that reason and passion are enemies. Because films speak to the passions, the reformers concluded, a gripping melodrama or a thrilling chase speaks to what is unruly in us and so erodes our capacity to master ourselves through reason.\n\nCurrent psychology and philosophy of mind turn this assumption on its head. The prevailing view holds that reason is woven into the emotions and cannot be separated from them. Yet to be confident that emotion is no unruly force, we need a clear account of what it is. One sensible suggestion is that an emotion is a condition of the body. Hormones shift as one grows embarrassed—blood vessels in the face widen, and warmth spreads across the cheeks and neck. When one is ashamed, the gaze drops, the shoulders curl inward, and one may stammer. One may also notice a prickling of the skin, a sinking in the stomach, an urge to hide. Everyday language recognizes these sensations when it speaks of emotions as things we “feel.”\n\nYet emotions are more than bodily sensations. Imagine that the bodily changes you underwent the last time you were embarrassed are brought on by an injection. You are then left by yourself, in precisely the bodily condition you were in years ago, when you tripped on the stage at a school recital. Are you embarrassed? No, you are merely flushed and awkward—unless someone or something offers you grounds for embarrassment. The recital does not come to mind. The injection has caused only the outward marks of emotion.\n\nThe example shows that emotion has at least two ingredients: bodily events that can be recorded and a belief about some person or circumstance, real or imagined. Further, there is reason to think that even intense emotions are rational in a sense—that is, they are guided by thought, and they can be trained. We ease a child’s shame over a spilled drink by showing her that nobody at the table minded. In the same way, if we learn that laughter we overheard was not aimed at us, our embarrassment generally subsides.\n\nEmotions carry standards of fittingness that can be evaluated; they are by nature sensitive to reason and evidence. Since thought can penetrate our emotional responses, film does not necessarily undermine reason by moving us. In fact, because the bodily part of emotion is set off so fast, it may aid the reflective part by fixing our attention on what matters to us.\n\nEmotion is part of what evolution has handed down to us. This does not make emotions immune to culture. It means that natural selection can account for the presence of the same emotions in every human society. We have emotions because, like binocular vision, the capacity for speech, and a long childhood, they have helped our species endure.\n\nThe emotions that films arouse do not defeat reason, because reason—recollection, association, judgment—is an inseparable element of those responses and indeed one that shapes them. Still, although the reformers were wrong to suppose that every moving picture menaces reason, some films that stir emotion—those that cultivate distorted beliefs—are offenses against reason. The only genuine danger of film to society, then, lies not in its arousal of the passions but in its capacity to implant false beliefs. The reformers’ sweeping case against the movies must be set aside.",
"questions":[
{"q":"Suppose that a child persists in feeling ashamed despite adults’ assurances that the shame is unreasonable. Which of the following reasons for this shame would undermine the passage author’s argument?","choices":["The shame is instinctive and beyond the child’s control.","The child assumes that the adults did not see what happened.","The child believes that the adults are being dishonest.","The shame is a displaced expression of anxiety about starting a new school."],"ans":0,"cat":"RBT","skill":"Reasoning Beyond the Text","subj":"cars","diff":"M","twin":"pe4-cars:89","exp":"1. The author’s argument: emotion needs “a belief about some person or circumstance,” so it is “guided by thought” and “can be trained.”\n2. A shame that is instinctive and beyond control has no belief behind it, so no reason could reach it. That undermines the argument.\n3. Thinking the adults did not see, or are dishonest, are beliefs the child holds, so the shame still rests on a belief (fits the argument, not against it). A displaced anxiety is still about something (not responsive).\n**Rule to reuse:** To undermine, pick the case with no belief behind the emotion.","id":"p_carsq6_1_q1"},
{"q":"The passage author’s assertions imply that concern about harmful social effects would be justified by a:","choices":["war film that induces grief and horror.","film that promotes belief that witches cause crop failures.","political film that incites anger at the authorities.","romantic film that arouses longing."],"ans":1,"cat":"RBT","skill":"Reasoning Beyond the Text","subj":"cars","diff":"M","twin":"pe4-cars:90","exp":"1. The author’s “not X but Y”: the danger lies “not in its arousal of the passions but in its capacity to implant false beliefs.”\n2. A film that spreads a belief in crop-killing witches plants a false belief, so concern is justified.\n3. Grief and horror, anger, and longing are passions only; the author says arousing passions is not the danger (opposite).\n**Rule to reuse:** Use the author's “not X but Y” to sort the choices.","id":"p_carsq6_1_q2"},
{"q":"Suppose that psychological studies show that films arouse emotion only if viewers find the characters and situations shown believable. What is the relevance of this finding for the passage author’s conclusions?","choices":["It affirms them by implying an unreasoned impulse that serves human survival.","It affirms them by implying a reasoned engagement with the film.","It violates them by implying a logically unjustified emotional response.","It violates them by implying that this form of art opposes reason."],"ans":1,"cat":"RBT","skill":"Reasoning Beyond the Text","subj":"cars","diff":"D","twin":"pe4-cars:91","exp":"1. Direction first: if emotion depends on judging a film believable, thought is shaping the emotion. That fits the author’s claim that reason is “an inseparable element” of these responses, so it affirms.\n2. Reason second: a judgment of believability is a reasoned engagement with the film.\n3. An unreasoned impulse has the right direction but the wrong reason. The two “violates” choices have the wrong direction (opposite).\n**Rule to reuse:** For relevance, pick the direction first, then check the reason.","id":"p_carsq6_1_q3"},
{"q":"Assume that a study is performed in which only the bodily aspects of emotion are suppressed by a drug and that the participants are then placed in a situation that would normally embarrass them. The passage author would presumably expect the participants to experience:","choices":["an abnormally intense embarrassment at the situation.","an apparently normal response to the situation.","indifference and inattention to the situation.","a calm judgment that the situation is embarrassing."],"ans":3,"cat":"RBT","skill":"Reasoning Beyond the Text","subj":"cars","diff":"D","twin":"pe4-cars:92","exp":"1. The author’s model: emotion has two ingredients, “bodily events” and “a belief about some person or circumstance.”\n2. Remove only the bodily part and the belief is left: a calm judgment that the situation is embarrassing.\n3. Intense embarrassment and a normal response both need the bodily part that was removed (opposite). Indifference is too extreme: the belief, and the attention, remain.\n**Rule to reuse:** For predictions, run the author's model with the change.","id":"p_carsq6_1_q4"},
{"q":"In the reformers’ opinion as the passage author represents it, the relationship of emotion to reason is most like that of:","choices":["brick to wall.","mold to bread.","spring to river.","ice to water."],"ans":1,"cat":"RBT","skill":"Reasoning Beyond the Text","subj":"cars","diff":"M","twin":"pe4-cars:93","exp":"1. Name the relation: for the reformers, passion “erodes our capacity to master ourselves through reason.” Emotion harms reason.\n2. Mold spoils bread: harms.\n3. Brick to wall is a part that builds a whole, closer to the author’s view that reason and emotion work together (author’s view, not the reformers’). Spring to river is a source that helps. Ice to water is one thing becoming another (not responsive).\n**Rule to reuse:** For analogies, name the relation first: harms, helps, or becomes.","id":"p_carsq6_1_q5"},
{"q":"Implicit in the argument that emotions are not merely bodily sensations is the idea that emotion:","choices":["concerns a specific object or situation.","is genuine only if produced by an injection.","involves clear bodily changes.","is active during the making of films."],"ans":0,"cat":"CMP","skill":"Foundations of Comprehension","subj":"cars","diff":"M","twin":"pe4-cars:94","exp":"1. The injection case leaves you “merely flushed and awkward” because “the recital does not come to mind.”\n2. What the example adds: emotion needs “someone or something” it is about, a specific object or situation.\n3. Genuine only if injected is the opposite: the injection gives “only the outward marks.” Bodily changes are what the example rules out as enough (true but not responsive). Making films is out of scope.\n**Rule to reuse:** For “implicit,” ask what the example adds beyond what it rules out.","id":"p_carsq6_1_q6"},
{"q":"The passage argument implies that socially responsible film:","choices":["does not stir dark moods and feelings.","uses people’s feelings to stimulate their thought.","evokes people’s culture-specific emotions.","purges people of unhealthy emotions."],"ans":1,"cat":"CMP","skill":"Foundations of Comprehension","subj":"cars","diff":"M","twin":"pe4-cars:95","exp":"1. The author’s positive claim: the bodily part of emotion “may aid the reflective part by fixing our attention on what matters to us.”\n2. So good film uses feelings to stimulate thought.\n3. Avoiding dark moods is not required: arousing passions is not the danger (opposite). Culture does shape emotion, but the author never ties it to good film (out of scope). Purging emotions is never discussed (out of scope).\n**Rule to reuse:** For “implies good X,” build from the author's positive claim.","id":"p_carsq6_1_q7"}
]},
{"id":"p_carsq6_2","subj":"cars","type":"passage","topic":"CARS","cats":["CMP","RBT","RWT"],"title":"Three Steps to the Top",
"passage":"In 1958, the industrial sociologist Harold Brenner described a meeting between a junior clerk and a visiting director at a company picnic, where the two discovered that the clerk’s uncle had once roomed with the director at college. Brenner then ran a study that stretched this coincidence into a principle: any employee of a large firm, he argued, could reach any other—perhaps anyone in the entire industry—through no more than three intermediaries, a figure that came to be known as “three steps to the top.”\n\nIn the decades that followed, Brenner’s claim came unmoored from its data and drifted into the territory of wishful imagination. Business writers and management consultants embraced the phrase, and it has appeared in training films and in airport bestsellers. But the striking claim rests on very little evidence. “Three steps to the top” may, in truth, be simply mistaken—the corporate equivalent of a ghost story.\n\nIn his study, Brenner asked “starters” at branch plants in small towns to deliver a sealed memo to a target executive at company headquarters in a distant city. A starter could hand the memo only to a coworker known by first name. That coworker then passed it to someone believed to be closer to the target, and so on down the line. Remarkably, Brenner announced that no more than three steps separate any two employees: on average only two go-betweens stood between a starter and the executive.\n\nBrenner’s own files tell a different story: few of his memos ever arrived. In his first, unpublished trial, only five of eighty memos—about 6 percent—reached the target. Even in the trials he published, fewer than one in four arrived. Few later attempts to repeat the study across separate sites have been made, and in those, too, most memos stalled, above all where chains had to cross from the shop floor to the executive suite or between rival divisions.\n\nPerhaps employees simply could not be bothered to pass the memos on. Such was Brenner’s account. Yet the memo was no casual note; it came in a heavy envelope stamped with the company seal and marked “Priority—Office of the President.” Had the employees known a way to reach the targets, they would almost surely have used it.\n\nSome evidence suggests that Brenner may be right despite his own results. Lena Okoro and her colleagues have built mathematical models that show how a small organizational world could arise. A few random cross-links in a network—secretaries, say, or union stewards who know people in many departments—can greatly shorten the path between any two members.\n\nIt is just as possible that Brenner was wrong. But if the top is not so near after all, why does the idea win belief so readily? One answer is that it reassures employees that those in charge are within reach. And the chance encounters people have at work reinforce their faith that hard work is noticed and rewarded.\n\nThere is, besides, a gap between the small-world experience as most workers know it and what modelers study. The odds of running into someone who knows one’s boss are not the odds of a link between two employees chosen at random. Over a long career, the odds of meeting a former colleague are high, especially for managers who move through the same circles of meetings and conferences.\n\nAnd when a truly unlikely link appears, the firm does feel small, whatever the numbers say.",
"questions":[
{"q":"According to the passage, the key distinction between what most workers think of as a small-world experience and Okoro’s mathematical models of small worlds is that the mathematical models:","choices":["limit the number of possible targets.","rely on the cooperation of participants.","cannot take union stewards into account.","select the people to be linked at random."],"ans":3,"cat":"CMP","skill":"Foundations of Comprehension","subj":"cars","diff":"M","twin":"pe4-cars:96","exp":"1. The sentence that names both sides: the odds of meeting someone who knows one’s boss “are not the odds of a link between two employees chosen at random.”\n2. So the models pick the people to be linked at random.\n3. Limited targets is never said (out of scope). Cooperation belongs to Brenner’s memo study, not the models (not responsive). The models use union stewards as cross-links (opposite).\n**Rule to reuse:** For “key distinction,” go to the sentence that names both sides.","id":"p_carsq6_2_q1"},
{"q":"Based on the passage, it can be reasonably inferred that business writers and management consultants accepted Brenner’s theory because it:","choices":["had already appeared in training films and bestsellers.","appealed to their imaginations.","could be modeled mathematically.","ignored lines of rank and division."],"ans":1,"cat":"RWT","skill":"Reasoning Within the Text","subj":"cars","diff":"M","twin":"pe4-cars:97","exp":"1. The metaphor around the event: the claim “drifted into the territory of wishful imagination,” and then writers “embraced the phrase.”\n2. So it appealed to their imaginations.\n3. Films and bestsellers came after the embrace, so they are a result, not the cause (wrong order). The models are a later, separate point (not responsive). Ignoring rank and division is where memos failed, not why writers liked it (out of scope).\n**Rule to reuse:** For “because,” read the metaphor the author wraps around the event.","id":"p_carsq6_2_q2"},
{"q":"If a researcher studying the spread of gossip among coworkers were to use the same methodology as that of Brenner’s memo study, which of the following actions would be part of the methodology?","choices":["Making sure starters and targets work at the same site","Ignoring cases in which a starter does not pass the gossip on","Offering a bonus for each completed chain of retellings","Submitting the data to mathematicians for analysis"],"ans":1,"cat":"RBT","skill":"Reasoning Beyond the Text","subj":"cars","diff":"D","twin":"pe4-cars:98","exp":"1. Brenner’s “three steps” came only from memos that arrived; most memos “stalled,” and he blamed people who “could not be bothered.”\n2. Copying that method, flaw included, means ignoring chains where a starter does not pass the gossip on.\n3. Same site is the opposite: starters were at branch plants, targets at headquarters. A bonus is never mentioned (out of scope). Mathematicians belong to Okoro’s work, not Brenner’s (not responsive).\n**Rule to reuse:** For “same methodology,” copy what the original did, flaws included.","id":"p_carsq6_2_q3"},
{"q":"A researcher applying Okoro’s mathematical models as described in the passage to research on the spread of a new slang word through a city’s schools can most reasonably assume that:","choices":["a small number of students could cause a widespread adoption of the word.","all students who use the word would contribute equally to its spread.","widespread adoption of the word is more likely in a city of many isolated cliques.","the spread of the word among students who do not know each other is highly unlikely."],"ans":0,"cat":"RBT","skill":"Reasoning Beyond the Text","subj":"cars","diff":"M","twin":"pe4-cars:99","exp":"1. The model’s mechanism: “a few random cross-links” can “greatly shorten the path between any two members.”\n2. Carried over unchanged: a few well-connected students could spread the word widely.\n3. Equal contribution is the opposite: a few links matter most. Isolated cliques is the opposite: cross-links do the work. Spread between strangers being unlikely is the opposite: the model shows short paths between any two members.\n**Rule to reuse:** For “apply the model,” carry its mechanism over unchanged.","id":"p_carsq6_2_q4"},
{"q":"Implicit in the author’s discussion of Brenner’s memos (paragraph 5) is the belief that:","choices":["people will cooperate more fully if they think they are involved in something official.","the design of the memos confused the participants.","something more elaborate than a simple chain letter does not work well in such studies.","going from branch plants to headquarters works best with a memo-passing design."],"ans":0,"cat":"CMP","skill":"Foundations of Comprehension","subj":"cars","diff":"M","twin":"pe4-cars:100","exp":"1. The author answers Brenner’s excuse by noting the memo bore “the company seal” and was marked “Priority,” then says employees “would almost surely have used” a path if they had one.\n2. That reply works only if people cooperate more with something official.\n3. Confusing design is never suggested (out of scope). An elaborate format failing is the opposite of the author’s point. Branch-to-headquarters design is not discussed as better or worse (out of scope).\n**Rule to reuse:** For “implicit,” ask what the author must believe for the reply to work.","id":"p_carsq6_2_q5"}
]},
{"id":"p_carsq6_3","subj":"cars","type":"passage","topic":"CARS","cats":["RBT","CMP","RWT"],"title":"A Philosopher at the Banquet",
"passage":"The great occasion of the Buenos Aires social season of 1910 was a visit from the seventy-year-old French philosopher Émile Varenne. Nowhere did Varenne command a larger following than in Argentina, where his books were prized as forceful defenses of unfettered enterprise. Rivalry was decreed by nature; its outcome was advance; and laws that restrained the ambitions of individuals offended the natural scheme. Thanks to Varenne, the cattle barons of the pampas knew that nature was on their side.\n\nVarenne hated addressing crowds, and he no longer needed fees, since his books sold in enormous numbers. A chronic sufferer from indigestion and sleeplessness who had broken down completely in 1871, he had crossed the Atlantic to calm what he called his “ruined nerves,” and he declined every invitation to what he termed “worldly commotion.” But the pressure from Argentina’s most distinguished Varennists could not be withstood, and he consented to attend a banquet at the city’s grandest hotel.\n\nMinisters, ranchers, bankers, and professors came in large numbers. The foreign minister called Varenne the deepest thinker who had ever lived. A general announced that the civil wars of the previous century would never have broken out had the provinces read Varenne. And the rector of the university hailed him as “the supreme intelligence of the modern world.”\n\nInstead of receiving these compliments politely, Varenne told his admirers that they had gravely misread him. He did not care for the culture of Argentine commerce, though he admired its harbors and its wealth. Work, he told them, had become for Argentines a sickly mania that threatened both body and mind. He urged them to “preach the gospel of repose.” Having dealt that blow to the country’s favorite virtue, Varenne sailed home to France.\n\nVarenne had been known as a theorist of adaptation long before the botanist Louis Pradel published his Theory of Variation, but while Pradel refused to carry the idea into ethics, society, or politics, Varenne saw adaptation everywhere. He is often called a social Pradelian, but it is more accurate to call Pradel a botanical Varennist. Readers indifferent to the orchids of Madagascar were passionately concerned with whether the state should house the poor or whether seizing new colonies in Africa was just.\n\nVarenne maintained that clumsy public institutions could do almost nothing to speed adaptation and so improve the world. Governments had no duty, or even right, to require schooling or the inspection of meat, keep children out of the packinghouses, pave and drain the streets, or relieve poverty. Private generosity might improve the character of the giver, but state relief, while teaching idleness to its recipients, embittered the taxpayers who funded it. “Protect people from the price of their own stupidity,” he wrote, “and you will soon have a nation of the stupid.”\n\nWatching Varenne derive specific laws from his theory of adaptation, however, is like trying to choose a pair of shoes from a theory of gravitation. The flood does put out the fire, but it ruins the house.\n\nVarenne’s Memoirs lingered over his frail digestion and the lessons he thought it had taught him, among them several scientific arguments for holidays. But cheerfulness was never natural to him, and he prescribed repose not as a carefree impulse but as a careful regimen grounded in theory.",
"questions":[
{"q":"Passage context implies that Varenne’s strong following in Argentina during the early twentieth century was attributable, in part, to the country’s:\n\nI. relatively large number of wealthy residents.\nII. relatively strong sense of social responsibility.\nIII. relatively strong grounding in Pradel’s theories.","choices":["I only","III only","I and II only","II and III only"],"ans":0,"cat":"RWT","skill":"Reasoning Within the Text","subj":"cars","diff":"D","twin":"pe4-cars:101","exp":"1. Cut what the passage contradicts first. III: Varenne was known “long before” Pradel, and Pradel is called “a botanical Varennist,” a follower, so Pradel cannot explain Varenne’s appeal. II: Varenne’s fans prized books against state relief, the opposite of social responsibility.\n2. Keep I: his books defended “unfettered enterprise,” and “the cattle barons of the pampas knew that nature was on their side.” Wealthy ranchers and bankers filled his audience.\n3. Only I is left.\n**Rule to reuse:** For Roman numerals, cut any numeral the passage contradicts first.","id":"p_carsq6_3_q1"},
{"q":"What could be interpreted as a paradoxical aspect of Varenne’s behavior was his:","choices":["obvious wealth, despite an explicit scorn for money.","fervent belief in free enterprise, despite evidence from his theory against it.","apparent sense of inferiority, despite glowing praise from his followers.","willing public appearance, despite a dislike of worldly commotion."],"ans":3,"cat":"CMP","skill":"Foundations of Comprehension","subj":"cars","diff":"E","twin":"pe4-cars:102","exp":"1. Fact one: he “declined every invitation to what he termed ‘worldly commotion.’”\n2. Fact two: he “consented to attend a banquet at the city’s grandest hotel.” These pull opposite ways: a paradox.\n3. He never scorns money (out of scope). His theory supports free enterprise (opposite). He scolds his admirers rather than feeling inferior (opposite).\n**Rule to reuse:** For a paradox, find two facts from the passage that pull opposite ways.","id":"p_carsq6_3_q2"},
{"q":"The passage suggests that the “favorite virtue” Varenne had assaulted during his banquet speech was the Argentines’ tendency:","choices":["to give large amounts of money to charities.","to devote large amounts of time to earning a living.","to believe that rivalry, rather than hard work, brings wealth.","to be showy in displaying their wealth."],"ans":1,"cat":"CMP","skill":"Foundations of Comprehension","subj":"cars","diff":"E","twin":"pe4-cars:103","exp":"1. The two sentences before the phrase: work had become “a sickly mania,” and he urged them to “preach the gospel of repose.”\n2. So the virtue he struck was devoting large amounts of time to earning a living.\n3. Charity is discussed later and not in the speech (out of scope). Rivalry versus hard work is never contrasted (out of scope). Showy display is never mentioned (out of scope).\n**Rule to reuse:** For a quoted phrase, read the two sentences before it.","id":"p_carsq6_3_q3"},
{"q":"For which of the following questions does the passage fail to provide any information about Varenne’s likely response?","choices":["If Varenne’s hosts believed him to be a firm champion of Argentine commerce, did they fully grasp his ideas?","If the government does not pave and drain the streets, who should do it?","If a country has many wealthy people, why shouldn’t they help the poorer ones?","If people want to be rich, why shouldn’t they work without rest until they become rich?"],"ans":1,"cat":"RWT","skill":"Reasoning Within the Text","subj":"cars","diff":"M","twin":"pe4-cars:104","exp":"1. Hosts: answered; he said “they had gravely misread him.”\n2. Wealthy helping the poor: answered; private generosity “might improve the character of the giver,” while state relief breeds idleness.\n3. Working without rest: answered; work as “a sickly mania that threatened both body and mind.”\n4. Who should pave the streets: he only says government has no duty; no line says who should. Nothing answers it.\n**Rule to reuse:** For “fails to provide,” cross off every question a line answers.","id":"p_carsq6_3_q4"},
{"q":"Passage context suggests that when Varenne came to Argentina in 1910, he probably planned to:","choices":["write a book about his travels.","introduce changes to his theory.","spend much of his time alone.","leave again within a short time."],"ans":2,"cat":"RBT","skill":"Reasoning Beyond the Text","subj":"cars","diff":"M","twin":"pe4-cars:105","exp":"1. Stated purpose: he came “to calm what he called his ‘ruined nerves.’”\n2. Behavior: he “declined every invitation” and “hated addressing crowds.” Together these point to spending much of his time alone.\n3. A travel book is never mentioned (out of scope). He defends his theory and does not change it (out of scope). He does sail home after the banquet, but nothing says a short stay was his plan (not responsive).\n**Rule to reuse:** For a likely plan, combine the stated purpose with the behavior.","id":"p_carsq6_3_q5"},
{"q":"According to Varenne’s views, if a wealthy person gives money to the poor, which outcome is to be expected for the giver?","choices":["A heightened sense of virtue","A heightened sense of social duty","A reduced sense of social duty","A reduced sense of guilt"],"ans":0,"cat":"RBT","skill":"Reasoning Beyond the Text","subj":"cars","diff":"E","twin":"pe4-cars:106","exp":"1. Varenne’s exact line: “Private generosity might improve the character of the giver.”\n2. Translate one word: improved character means a heightened sense of virtue.\n3. Social duty, up or down, is never tied to the giver (out of scope). Guilt is never mentioned (out of scope).\n**Rule to reuse:** For “according to X,” use X's exact line and translate one word.","id":"p_carsq6_3_q6"},
{"q":"Suppose it is true that the expression “the rule of the adapted” was originally coined by Varenne and later adopted by Pradel. Is this fact relevant to any of the ideas in the passage?","choices":["No; it has no relevance because the expression is not mentioned in the passage.","Yes; it weakens the claim that Pradel restricted his theories to the plant world.","Yes; it supports the characterization of Pradel as a “botanical Varennist.”","Yes; it supports the rector’s praise of Varenne as “the supreme intelligence of the modern world.”"],"ans":2,"cat":"RBT","skill":"Reasoning Beyond the Text","subj":"cars","diff":"D","twin":"pe4-cars:107","exp":"1. The claim about the same thing: it is “more accurate to call Pradel a botanical Varennist,” meaning Pradel borrowed from Varenne.\n2. Pradel taking Varenne’s phrase supports that.\n3. The new fact bears on a passage idea, so “no relevance” is wrong. Borrowing a phrase does not mean Pradel left botany (not responsive). One coined phrase does not prove “supreme intelligence” (too extreme).\n**Rule to reuse:** For relevance, match the new fact to the claim about the same thing.","id":"p_carsq6_3_q7"}
]},
{"id":"p_carsq6_4","subj":"cars","type":"passage","topic":"CARS","cats":["RBT","RWT","CMP"],"title":"The Timid Critics of New Music",
"passage":"Where are the towering composers of America and Western Europe today? By and large, the new concert music of our time is not very good, and what is good is surely not great. Skilled composers abound—no one disputes that—but their pieces divert us for an evening or tease the ear for a quarter of an hour.\n\nAcross the past century, and particularly since the 1960s, we have been enduring one of the slumps that from time to time drain a culture’s inventive strength. Such slumps resemble long winters, except that they arrive far less often and loosen their grip far more slowly. One followed, some historians say, the great polyphonists of the late sixteenth century, and another the passing of Handel and Bach. Not every period can produce masterworks, and perhaps the decades around 1900, having yielded so many towering symphonies and operas, earned music a century’s holiday.\n\nWhatever the long history of our slump, though, its immediate cause is plainly the universal, unquestioning esteem in which critics now hold new music. What most distinguishes recent writing about concert music from all that came before is its stubborn reluctance to say what is wrong with the works our composers produce. In one recent Sunday arts section of a major national newspaper, a section that probably covers concert music more fully than any other general publication, all eight reviews of premieres were favorable, though the approval was of the faint, hedged, evasive sort. It is hard to imagine the same paper’s critics of novels, films, plays, or even restaurants lapsing into such meekness. Yet this timidity is the rule in music criticism today. Critics have quietly redefined themselves as companions of the creative process, whose role is to support composers and tactfully suggest refinements. Delivering verdicts on new works, they feel, is not their task.\n\nThis frame of mind grows intelligible once we remember how regularly critics have failed to grasp the finest music of their own era. Recall the scorn heaped on Carmen, on Tchaikovsky’s Violin Concerto, and on The Rite of Spring, which most reviewers of the day attacked with gleeful contempt. Surveying the past, one can pick out two types of music critic: Eduard Hanslick, the stern guardian of established forms, and Robert Schumann, the generous champion of new talent. Since the Schumanns have proved right far more often than the Hanslicks, every critic now strives to be a Schumann. Never again, critics swear, will they be caught napping as their elders were when Stravinsky first shook the concert hall. Better that a thousand mediocrities be hailed as the next Stravinsky than that the next Stravinsky be greeted with jeers or silence!\n\nThis attitude has spread to the listening public, or at any rate to the few million who seek out new concert music. Who can say what is good music and what is bad? they ask. Didn’t Carmen fail at its premiere? Like the critics, they are fiercely determined not to join the dull-witted crowd who think a toddler at a piano could write a modern sonata. No, today’s lovers of new music belong, emphatically, to the enlightened circle that understands. Consequently, the keener their interest in music, the less they trust their own ability to judge it. And so the decline of concert music goes on, with no floor beneath it.",
"questions":[
{"q":"What idea about music critics does the author mean to convey by the statement: “This frame of mind grows intelligible once we remember how regularly critics have failed to grasp the finest music of their own era” (paragraph 4)?","choices":["They are indifferent to the goals of particular composers today.","They are too impressed by novelty to appreciate good music.","They are afraid to commit themselves to definite opinions.","They are unaware of the standards usually applied to music."],"ans":2,"cat":"RWT","skill":"Reasoning Within the Text","subj":"cars","diff":"M","twin":"pe4-cars:108","exp":"1. “This frame of mind” points back to the behavior it explains: reviews of “the faint, hedged, evasive sort,” and verdicts that are “not their task.”\n2. Past critics were wrong, so today’s critics are afraid to commit to definite opinions.\n3. Critics “support composers,” so indifference is the opposite. Being too impressed by novelty is a different charge than the passage makes (out of scope). Unaware of standards is never said; they know them but will not apply them (out of scope).\n**Rule to reuse:** For “what idea,” link the statement to the behavior it explains.","id":"p_carsq6_4_q1"},
{"q":"How would the passage argument be affected if it were demonstrated that most Americans are interested in the new concert music now being written?","choices":["Its comparison between music and a long winter would be false.","Its wish for real critical debate would be encouraged.","Its discouraging conclusion would not be justified.","Its disparaging remarks would apply to more people."],"ans":3,"cat":"RBT","skill":"Reasoning Beyond the Text","subj":"cars","diff":"D","twin":"pe4-cars:109","exp":"1. Whom the claim covers: the attitude spread to “the few million who seek out new concert music,” and the keener their interest, “the less they trust their own ability.”\n2. If most Americans are interested, the same criticism now covers far more people.\n3. The winter comparison is about how slumps behave, not who listens (not responsive). More interest does not mean more debate (out of scope). More interested listeners would not lift the gloom; they would spread it (opposite).\n**Rule to reuse:** Ask first whom a claim covers; new numbers often just widen it.","id":"p_carsq6_4_q2"},
{"q":"Suppose that some critics have always expressed strong opinions about what makes a composition good or bad. This supposition implies that the passage author has probably:","choices":["correctly judged how easily the public is swayed.","misunderstood the comments made in the newspaper reviews.","overestimated the influence of criticism on composers.","underestimated the merits of recent concert music."],"ans":2,"cat":"RBT","skill":"Reasoning Beyond the Text","subj":"cars","diff":"D","twin":"pe4-cars:110","exp":"1. The author’s cause claim: the slump’s “immediate cause is plainly” critics’ unquestioning esteem.\n2. If bold critics have always existed, earlier slumps came with bold critics too. Then timid critics may not drive the slump, so the author overrated criticism’s influence on composers.\n3. The public’s gullibility is not what the supposition tests (out of scope). The eight reviews would still read the same (out of scope). The quality of recent music is not touched (out of scope).\n**Rule to reuse:** When new facts hit a cause claim, the author overrated that cause.","id":"p_carsq6_4_q3"},
{"q":"What result would be most predictable if conditions analogous to those described in the passage prevailed in the smartphone industry?","choices":["Manufacturers would try to hide any flaw in a model.","Buyers would rely on personal experience to compare the models.","Consumer advocates would report the defects of unreliable models.","Phone reviews would emphasize the advantages of each model."],"ans":3,"cat":"RBT","skill":"Reasoning Beyond the Text","subj":"cars","diff":"M","twin":"pe4-cars:111","exp":"1. Map the roles: critics judge, composers make, listeners buy. In the passage the judges praise everything; “all eight reviews” were favorable.\n2. In phones the judges are reviewers, so reviews would stress each model’s advantages.\n3. Hiding flaws puts the makers in the critics’ role (wrong role). Buyers trusting their own experience is the opposite: listeners “trust their own ability” less. Advocates reporting defects is the opposite of timid judging.\n**Rule to reuse:** For analogies, map the roles first: who judges, who makes, who buys.","id":"p_carsq6_4_q4"},
{"q":"The passage implies that relative to music critics, film critics are:","choices":["more forthright.","more respected.","less pretentious.","less qualified."],"ans":0,"cat":"CMP","skill":"Foundations of Comprehension","subj":"cars","diff":"E","twin":"pe4-cars:112","exp":"1. The trait criticized: music critics’ “meekness” and “timidity.”\n2. It is “hard to imagine” the paper’s film critics “lapsing into such meekness.” Flip the trait: film critics are more forthright.\n3. Respect, pretension and qualifications are never compared (out of scope).\n**Rule to reuse:** For an implied comparison, flip the trait the author criticizes.","id":"p_carsq6_4_q5"}
]}
],
"standalones":[]}
];
