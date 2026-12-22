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
      "passage": "The practical ideal of cooperative ownership is that the entire membership of a society should assemble in general meeting and determine every question of its business by direct vote. Such an arrangement restricts the scope of delegated management, since no salaried director stands between the members and their enterprise. Yet it provides no safeguard against the formation of an exclusive ring of insiders who administer the society from the back office. The professional manager is indeed deprived of his position, because his functions are transferred to the members themselves. But a vast meeting is perpetually susceptible to suggestion, and it yields readily to the eloquent orator who understands how to manipulate it; moreover, a body that receives no patient report and examines no accounts at leisure invites precipitate and ruinous resolutions, carried by whichever individuals are most vociferous and adroit.\n\nA great assembly of members is more easily dominated than a small committee. Its assent is instantaneous, unreserved, and undeliberated. Once a speaker has secured its allegiance, the crowd has scant tolerance for the member who hesitates, and still less for the solitary objector. Congregated in one hall, several thousand members communicate alarm and enthusiasm to one another far more rapidly than seven or eight persons gathered at a desk, who can confer privately and consider the proposal dispassionately.\n\nWhoever has attended such meetings knows that the largest gatherings customarily approve a loan or an amalgamation by acclamation, whereas the same members, if divided into committees of ten, would hesitate and demand the relevant figures. Even experienced tradesmen, assembled by the thousand, conduct themselves in this manner. The meeting regards a considerable expenditure far more casually than the individual members would regard it in their own households. This is no transitory mood but a permanent characteristic of assemblies: within the throng the single member disappears, and with him disappear his prudence and his sense of responsibility for the decision.\n\nThe most serious objection to the economic sovereignty of the membership, however, concerns the impossibility of its practical realization. An entire society of members is incapable of making even the most elementary commercial decision with the attention that responsible administration requires. The impotence of the general meeting, like the strength of the small committee, proceeds directly from considerations of number.\n\nA meeting of two thousand members already encounters formidable difficulties of accommodation and transportation; a meeting of thirty thousand could find no hall sufficiently large to contain it. A gathering of that magnitude could not even be furnished with copies of a single balance sheet in less than a fortnight. Even supposing that the printing works and the railways became immeasurably swifter than they are at present, how could such a multitude be brought together in one place, on an appointed day, as frequently as the affairs of a considerable business demand? Nor could any treasurer, however powerful his lungs, make his report audible to thirty thousand listeners.\n\nFurther obstacles, of a technical and managerial character, prevent an entire membership from conducting its own business. If the boiler in a single bakery of the society must be replaced, it is preposterous to expect every member from every district to visit the bakery, inspect the deteriorating boiler, and compare the prices of replacements with his own eyes. On the same grounds, in a great modern cooperative, it is impracticable for the members as a body to direct each of the innumerable transactions that arise within it.",
      "questions": [
        {
          "q": "Which of these statements, taken from the passage, most strongly indicates a date of composition before the twenty-first century?",
          "choices": [
            "“[A] vast meeting is perpetually susceptible to suggestion. . . .”",
            "“[T]he same members, if divided into committees of ten, would hesitate and demand the relevant figures.”",
            "“A gathering of that magnitude could not even be furnished with copies of a single balance sheet in less than a fortnight.”",
            "“An entire society of members is incapable of making even the most elementary commercial decision with the attention that responsible administration requires.”"
          ],
          "ans": 2,
          "cat": "CMP",
          "skill": "Foundations of Comprehension",
          "subj": "cars",
          "diff": "M",
          "twin": "pe1-cars:60",
          "exp": "1. Look for a limit that modern tools would remove. Copying one balance sheet taking “less than a fortnight” is that limit.\n2. The next sentence confirms it: “Even supposing that the printing works and the railways became immeasurably swifter than they are at present.” Today a balance sheet is copied and sent in seconds.\n3. The vast-meeting line and the committees-of-ten line are true but not dated: crowds and small groups still behave this way.\n4. The entire-society line is about numbers, not technology, so it is not dated either.\n**Rule to reuse:** For “when was it written,” pick the line modern technology would fix.",
          "id": "p_carsq1_1_q1"
        },
        {
          "q": "For which of the following assertions does the author of the passage provide a practical example as support?",
          "choices": [
            "“[A] body that receives no patient report . . . invites precipitate and ruinous resolutions, carried by whichever individuals are most vociferous and adroit.”",
            "“[I]t provides no safeguard against the formation of an exclusive ring of insiders who administer the society from the back office.”",
            "“The professional manager is indeed deprived of his position, because his functions are transferred to the members themselves.”",
            "“[I]t is impracticable for the members as a body to direct each of the innumerable transactions that arise within it.”"
          ],
          "ans": 3,
          "cat": "RWT",
          "skill": "Reasoning Within the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe1-cars:61",
          "exp": "1. Find the concrete case first: the bakery boiler. Members cannot all “visit the bakery, inspect the deteriorating boiler, and compare the prices.”\n2. The very next sentence draws the claim from it: “On the same grounds . . . it is impracticable for the members as a body to direct each of the innumerable transactions.”\n3. The ruinous-resolutions line and the ring-of-insiders line are bare assertions; no case follows either one (true but not responsive).\n4. The manager line is backed by a reason (“because his functions are transferred to the members”), not by an example.\n**Rule to reuse:** Find the concrete case first, then the claim it leads into.",
          "id": "p_carsq1_1_q2"
        },
        {
          "q": "A newly founded cooperative asks the author what form of management it ought to establish. Judging from the passage, the author would probably recommend:",
          "choices": [
            "a sole directorship, with every decision made by one supreme manager.",
            "a representative committee system, with decisions entrusted to a limited number of elected members.",
            "a general meeting, with decisions reserved to the entire membership of the society.",
            "an oligarchy, with decisions confined to a small group of founding families."
          ],
          "ans": 1,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe1-cars:62",
          "exp": "1. The author praises small groups: “the strength of the small committee,” where members “consider the proposal dispassionately” and “demand the relevant figures.”\n2. A committee of members keeps both things the author values: members decide, and they decide in small numbers.\n3. A general meeting is the opposite of the author's view; the whole passage attacks it.\n4. An oligarchy (rule by a few) is the “exclusive ring of insiders” the author warns against. A sole directorship drops the members altogether and is never what the author praises (out of scope).\n**Rule to reuse:** For “would recommend,” pick the option that fits all the author's worries.",
          "id": "p_carsq1_1_q3"
        },
        {
          "q": "Groups defined as “cliques” are secretive factions whose members generally meet behind closed doors and obey an authoritarian, charismatic leader. If it is assumed that every clique has fewer than 30 members, this information would tend to weaken what the passage asserts about the:",
          "choices": [
            "ability of eloquent orators to sway large meetings.",
            "loss of prudence and sense of responsibility.",
            "difficulties involved in convening large assemblies.",
            "reasonableness of small groups compared to large groups."
          ],
          "ans": 3,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "D",
          "twin": "pe1-cars:63",
          "exp": "1. The new fact is about small groups: cliques have fewer than 30 members, yet they obey an authoritarian leader.\n2. The passage claims small groups are reasonable: seven or eight persons “consider the proposal dispassionately.” A small group that just obeys a leader cuts against that claim.\n3. Eloquent orators and loss of prudence are claims about large crowds; facts about small cliques do not touch them (true but not responsive).\n4. Convening large assemblies is a problem of space and travel, not of group behavior (out of scope).\n**Rule to reuse:** New info about small groups only hits claims about small groups.",
          "id": "p_carsq1_1_q4"
        },
        {
          "q": "The author uses the term “the economic sovereignty of the membership” (paragraph 4) apparently to mean the ability of the members to:",
          "choices": [
            "vote in elections that decide who their managers will be.",
            "make every decision concerning their business.",
            "discuss all the potential consequences of specific transactions.",
            "understand the difference between eloquent orators and professional managers."
          ],
          "ans": 1,
          "cat": "CMP",
          "skill": "Foundations of Comprehension",
          "subj": "cars",
          "diff": "E",
          "twin": "pe1-cars:64",
          "exp": "1. The passage defines the ideal at the start: the members “determine every question of its business by direct vote.”\n2. Paragraph 4 restates it: the whole society would be “making even the most elementary commercial decision” itself.\n3. Electing managers is delegation, the opposite of what the term means.\n4. Discussing all the consequences is what the meeting fails to do, not what the term means; telling orators from managers is never raised (out of scope).\n**Rule to reuse:** For a term's meaning, find where the passage defines or restates it.",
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
      "passage": "Readers, considered as a class, must frequently strike authors as a perplexing disappointment. Why do they not honor the bargain on which the whole enterprise rests, take up the book and read it through? Instead they solicit inscribed flyleaves, locks of hair, the spectacles worn at the last lecture, a cup of tea in the kitchen where the novels were drafted. This species of devotion, obsequious in its manners and insatiable in its demands, is as much at home in the reading room as in the concert hall.\n\nThe appetite for souvenirs is strong among the bookish, and it arrives with its own justification: anyone who treasures the trivial, so the argument runs, must value the serious all the more. Take the walking stick of the novelist Arthur Penrose. When Penrose died at sixty-two, the gardener who had served him for a quarter century found himself besieged by a procession of pilgrims. Had he, they inquired, preserved any small memento of his master? He would acknowledge, with a display of reluctance, that he still possessed the very stick Penrose had carried on the walks during which he plotted his last three novels. Of course, he could never part with it. He could, as events demonstrated, part with it many times over, and by the time the gardener himself died the stick from those final walks was reposing in enough parlors to furnish a modest umbrella stand.\n\nLiving novelists can at least learn to endure the idolatry of their admirers with good grace. The dead have no such defense. When the essayist Margaret Thorne died, her friend the poet Daniel Asher wrote that she had become “a guest in other people's houses.” From that day she would be interpreted and admired on terms she had never accepted, possessed by her readers with no means of reply:\n\nShe sleeps now in the attics of the curious,\nIs passed from hand to hand by those she never knew,\nPraised in a grammar that was never hers\nAnd sentenced by a court she did not choose.\n\nAuthors who live long enough learn to fear those houses and that court. Today their sentence will very probably include betrayal by biography: the interviews with former lovers, the hunt for the unpaid debt, the childhood reconstructed in reverent detail to account for every metaphor. The more illustrious the name, the more inevitable the inquiry. A great author, we are reminded, belongs to everyone. Why should the private life be exempt?\n\nThe customary suspicion is that authors dread biography because the life contains scandals: the cruelty to a spouse, the drinking, the friend betrayed for a more favorable review. No doubt that dread is a factor (though no more for novelists than for bishops or bankers), but the predominant motive lies elsewhere. It is an obstinate desire to keep the reader's attention on the work itself. A life is not, as the biographer supposes, the hidden source of the books. It is a miscellany of habits, quarrels, and accidents, like everyone's life. What counts is the book the author elected to publish. Yet that book is readily eclipsed by the story of the person who wrote it. And even the biography written in homage, affectionately researched, can be one more gentle betrayal. What novelist, given the choice, would not prefer that you reread her chapters rather than scrutinize her quarrels?\n\nYou may feel intimate with an author when you stand in the parlor where she wrote and touch the arm of her chair, but true intimacy lies only in reading each sentence exactly as she chose to publish it. That act alone is honest; the rest is distraction, gossip, betrayal, admiration grown indolent. The biography is merely stick collecting with an index.\n\nWe assure ourselves that the life illuminates the work, but I suspect we do not entirely believe it. The life supplies neat and spurious explanations: he lost his father at nine, so the novel about a drowned sailor must be about his father. Only the books can explain the books. Perhaps, then, we pursue the life for some older and less rational motive. Analogies between religion and reading are usually strained, yet the literary biography may have inherited the position once held by the lives of the saints, except that in our skeptical age the reader no longer seeks the example of a blameless life but the particulars of a disordered one. The modern reader warms to the transgression rather than the virtue. And as the faithful once wore a saint's medal on a cord about the neck, so we preserve the author's portrait on the shelf, though we anticipate no miracle from it.",
      "questions": [
        {
          "q": "The statement that “anyone who treasures the trivial, so the argument runs, must value the serious all the more” (paragraph 2) functions in the passage to:",
          "choices": [
            "demonstrate that souvenir hunters act from motives superior to those of biographers.",
            "convey what the author believes about the motives of souvenir hunters.",
            "explain how souvenir hunters justify the enterprise to themselves.",
            "suggest that hunting for souvenirs is more respectable than it might seem."
          ],
          "ans": 2,
          "cat": "RWT",
          "skill": "Reasoning Within the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe1-cars:65",
          "exp": "1. Ask who holds the view. The appetite “arrives with its own justification,” and “so the argument runs” hands the reasoning to the hunters.\n2. So the line reports how souvenir hunters excuse their habit.\n3. The author's belief is the trap: the author reports this view but mocks it with the stick story (a view the author reports but doesn't hold).\n4. Superior to biographers and more respectable both run opposite to the author's scorn.\n**Rule to reuse:** For a line's function, first ask who holds the view.",
          "id": "p_carsq1_2_q1"
        },
        {
          "q": "The story of Penrose's gardener (paragraph 2) is probably included in order to:",
          "choices": [
            "demonstrate that those who treasure the trivial also value the serious.",
            "expose the gardener as a charlatan.",
            "establish how pervasive the desire to collect an author's mementos is.",
            "demonstrate the popularity of Penrose's books."
          ],
          "ans": 2,
          "cat": "RWT",
          "skill": "Reasoning Within the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe1-cars:66",
          "exp": "1. The story follows the claim “The appetite for souvenirs is strong among the bookish.”\n2. A “procession of pilgrims” bought enough sticks “to furnish a modest umbrella stand”: many people wanted a relic.\n3. Exposing the gardener as a charlatan (a fraud) is a side effect; the point is how many buyers there were (true but not responsive).\n4. Valuing the serious is the souvenir hunters' excuse, which the author doubts; the books' popularity is never the point (out of scope).\n**Rule to reuse:** An anecdote's purpose is the claim it follows.",
          "id": "p_carsq1_2_q2"
        },
        {
          "q": "The passage assertion that a dead author is “possessed by her readers with no means of reply” (paragraph 3) probably means that:",
          "choices": [
            "the author can no longer challenge how the public responds to the author's life and work.",
            "other writers will no longer oppose the author's views.",
            "readers will no longer intrude on the author's private life.",
            "the author's admirers will buy up all the author's books and relics."
          ],
          "ans": 0,
          "cat": "CMP",
          "skill": "Foundations of Comprehension",
          "subj": "cars",
          "diff": "E",
          "twin": "pe1-cars:67",
          "exp": "1. Read the sentence around the phrase: she “would be interpreted and admired on terms she had never accepted.”\n2. “No means of reply” means she cannot answer how readers treat her life and work.\n3. Buying up books takes “possessed” literally; the point is that she cannot object.\n4. Other writers are never mentioned (out of scope), and readers intruding more, not less, is the passage's point (opposite).\n**Rule to reuse:** Read the sentences around a phrase to fix its meaning.",
          "id": "p_carsq1_2_q3"
        },
        {
          "q": "The phrase “betrayal by biography” (paragraph 4) carries with it the implicit idea that biography:",
          "choices": [
            "often explores the author's personal life against the author's wishes.",
            "reveals the true intentions authors had for their works.",
            "offers no rewards to the interested reader.",
            "is only worthwhile when it glorifies its subject."
          ],
          "ans": 0,
          "cat": "CMP",
          "skill": "Foundations of Comprehension",
          "subj": "cars",
          "diff": "M",
          "twin": "pe1-cars:68",
          "exp": "1. “Betrayal” means someone's wishes are broken. Here the authors “learn to fear” what biography will do.\n2. Biography pursues “the interviews with former lovers, the hunt for the unpaid debt”: the personal life the author wanted kept apart.\n3. True intentions fits the biographer's belief, which the passage rejects: a life is not “the hidden source of the books” (a view the author reports but doesn't hold).\n4. No rewards is too extreme; readers clearly enjoy biography. “Only worthwhile when it glorifies” runs opposite: even the biography “written in homage” (in praise) is “one more gentle betrayal.”\n**Rule to reuse:** A loaded word like “betrayal” tells you whose wishes are broken.",
          "id": "p_carsq1_2_q4"
        },
        {
          "q": "Edwin Marsh's 1931 biography of the novelist Rosa Lindqvist was written with Lindqvist's cooperation and appeared while Lindqvist was still alive. Which of the assertions made in the passage would these facts appear to challenge?",
          "choices": [
            "Authors prefer that readers concentrate on the author's work rather than read a biography of the author.",
            "As they grow older, authors fear what will become of their reputation after death.",
            "Biographies cannot explain the meaning of an author's work.",
            "Most readers take an interest in the lives of their favorite authors."
          ],
          "ans": 0,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe1-cars:69",
          "exp": "1. The new fact is about an author's choice: she helped put her own life before readers.\n2. That cuts against the claim that authors have “an obstinate desire to keep the reader's attention on the work itself.”\n3. Fear for a reputation is not challenged; helping the biographer is one way to protect it (true but not responsive).\n4. Whether a life explains the work, and what readers enjoy, are not touched by her choice (out of scope).\n**Rule to reuse:** New info about a writer's choice challenges claims about writers' wishes.",
          "id": "p_carsq1_2_q5"
        },
        {
          "q": "Suppose that a reader who thinks highly of Thomas Hardy's fiction came upon a biography of Hardy. According to the passage, that reader should:",
          "choices": [
            "use the biography to ascertain the meaning of Hardy's fiction.",
            "read the biography as a replacement for reading Hardy's fiction.",
            "approach the biography with the reverence that people once brought to the lives of the saints.",
            "hesitate to read the biography, because reading it would be a betrayal of Hardy."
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
            "realize that appreciating Brontë's work has nothing to do with the purchase.",
            "investigate the authenticity of the writing box thoroughly before agreeing to purchase it.",
            "preserve the writing box as carefully as a saint's medal."
          ],
          "ans": 1,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe1-cars:71",
          "exp": "1. The author dismisses relics: “true intimacy lies only in reading each sentence”; the rest is “distraction.”\n2. So the box, real or fake, adds nothing to appreciating the novels.\n3. Investigating authenticity is the tempting trap: the stick story invites doubt, but even a genuine relic is beside the point (true but not responsive).\n4. Accepting without question and preserving it like a saint's medal both treat the relic as precious, the opposite of the author's view.\n**Rule to reuse:** When the author dismisses relics, real or fake doesn't matter.",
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
      "passage": "News of the French Revolution reached a Spain that had long endeavored to preserve itself unaltered, even after a generation of royal ministers had advocated new roads, new canals, and economic societies devoted to the dissemination of useful knowledge. The mountain wall of the Pyrenees made the passage of French print to Madrid protracted and uncertain; under the chief minister, the count of Floridablanca, troops and customs guards were stationed along the frontier to intercept French publications; and within the kingdom the officers of the Inquisition and the royal censors stood like sentries at a monastery door, prepared to confiscate any page that cast doubt on crown or Church.\n\nLower in the social hierarchy stood other guardians of the old order: the great mass of commoners (peasants, shepherds, muleteers, laborers), most of them illiterate, who were devotedly attached to their inherited faith, consoled by its processions, enraptured by its festivals, and protected, as they believed, by the intercession of its saints. Higher up were the grandees and lesser nobles, proprietors of vast estates, and the court of Charles IV, a genial king who relinquished the business of government to his ministers; and all of them regarded the Church as the indispensable pillar of personal morality, public tranquility, and divine-right monarchy.\n\nBetween these guardians moved a small band of skeptics (lawyers, officials, a few professors at Salamanca, merchants of Cádiz, some members of the economic societies, even a noble or two) who resented the tyranny of custom, read Rousseau and Voltaire behind locked doors, and dreamed of equitable taxation, an unfettered press, education for the poor, and an honorable place among the enlightened nations of Europe.\n\nUpon those skeptics, those devout commoners, those apprehensive ministers and inquisitors, the news from Paris, however attenuated by censorship, descended as an exhilarating or an ominous portent. A few audacious spirits rejoiced openly; copies of French tracts circulated surreptitiously from student to student; a young secretary of the Spanish embassy in Paris, who may have heard Mirabeau speak, was reported to have publicly toasted the new constitution; and prohibited pamphlets were slipped under doors in Madrid.\n\nBut as the authority of the French king disintegrated, Floridablanca, perceiving the danger to his own master, turned on the liberals of Spain with implacable determination: Gaspar Melchor de Jovellanos was banished from court to Asturias, and the financier Francisco Cabarrús was imprisoned. The Inquisition was exhorted to hunt down French writings, and foreigners residing in Spain were compelled to register with the authorities and swear allegiance to the crown. Floridablanca fell from office in 1792, but the policy of intimidation outlasted him. After Louis XVI was executed in January 1793, Spain embarked upon a disastrous war against the French Republic. Charles's new favorite, Manuel Godoy, negotiated peace at Basel in 1795, for which he was acclaimed as the Prince of the Peace, and in 1796, at San Ildefonso, he went further and bound Spain in alliance to the very republic it had fought. The alliance precipitated Spain into war with Britain, whose fleets soon severed the kingdom from the silver and commerce of its American empire.",
      "questions": [
        {
          "q": "Which of the following played a role, according to the passage, in conserving Spain's older social, religious, and political order?\n\nI. Peasants\nII. Lawyers\nIII. The royal court",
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
          "exp": "1. Rule each numeral in or out first.\n2. I is in: the peasants are “other guardians of the old order.” III is in: the court looked on the Church as “the indispensable pillar” of monarchy.\n3. II is out: lawyers head the list of the “small band of skeptics.”\n4. III only misses the peasants; any choice with II includes a reform group.\n**Rule to reuse:** For Roman numerals, rule each one in or out before looking at choices.",
          "id": "p_carsq1_3_q1"
        },
        {
          "q": "It may be inferred from the passage that Spain might have avoided the unfavorable attention of Britain if it had:",
          "choices": [
            "refused to enter into an alliance with the French Republic.",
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
          "exp": "1. Find the cause the passage names: “The alliance precipitated Spain into war with Britain.”\n2. Undo that cause and the war with Britain goes with it.\n3. Supporting the Revolution more would only bring Spain closer to France (opposite).\n4. Cabarrús's arrest and the 1793 war are real events, but the passage never links either to Britain (out of scope).\n**Rule to reuse:** To avoid an outcome, undo the cause the passage names.",
          "id": "p_carsq1_3_q2"
        },
        {
          "q": "Had the Church ceased to support divine-right monarchy, which of the following would have been the most likely consequence?",
          "choices": [
            "The Church would have lost the allegiance of the common people.",
            "The lawyers would have assumed the political role formerly played by the Church.",
            "Reform could have been prevented without Floridablanca's stringent measures.",
            "Floridablanca would have added priests to his list of political suspects."
          ],
          "ans": 3,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe1-cars:74",
          "exp": "1. Floridablanca's pattern: whoever casts “doubt on crown or Church” becomes a target; he “turned on the liberals.”\n2. A Church that stopped backing divine-right monarchy (a king who rules by God's will) would be a threat, so its clergy would join his suspects.\n3. The common people loved the Church's “processions,” “festivals,” and “saints,” not its politics, so they need not leave it (out of scope).\n4. Lawyers picking up the Church's role has no support; reform being easier to prevent runs opposite, since the crown would lose a key prop.\n**Rule to reuse:** For “what would happen,” extend the actor's pattern to the new case.",
          "id": "p_carsq1_3_q3"
        },
        {
          "q": "The claim that Spanish liberals were in the minority politically receives its strongest support from which of the following facts cited in the passage?",
          "choices": [
            "The king and his court were opposed to them.",
            "Several important liberals were banished or jailed by Floridablanca.",
            "The Inquisition was still active in Spain.",
            "The commoners were politically conservative."
          ],
          "ans": 3,
          "cat": "RWT",
          "skill": "Reasoning Within the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe1-cars:75",
          "exp": "1. The claim is about numbers: liberals were few.\n2. The commoners were “the great mass” of the people, and they were guardians of the old order. If the masses were against reform, liberals were a minority.\n3. The court, the arrests, and the Inquisition show that liberals were weak or watched, not that they were few (true but not responsive).\n**Rule to reuse:** Match the evidence to the exact claim: here, numbers.",
          "id": "p_carsq1_3_q4"
        },
        {
          "q": "In 1812, while Spain fought the armies of Napoleon, an assembly meeting at Cádiz demanded democratic reforms, among them major restrictions on the power of monarchs. Taken together with the passage, this fact most clearly indicates that:",
          "choices": [
            "Floridablanca's fear that new ideas from abroad would undermine monarchical power was justified.",
            "the Catholic Church had lost its stabilizing social influence.",
            "the policies of Britain had become increasingly popular in Spain.",
            "the merchants of Cádiz were coming into the social and political mainstream."
          ],
          "ans": 0,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe1-cars:76",
          "exp": "1. The passage: Floridablanca feared that French ideas would endanger “his own master,” the king.\n2. The new fact: within a generation, a Spanish assembly did demand limits on the king. Together they show his fear was well founded.\n3. The Church's influence and British policy are not mentioned in the new fact (out of scope).\n4. The Cádiz merchants are the trap: the city matches, but the fact is about an assembly, not about merchants.\n**Rule to reuse:** New fact plus passage: pick the claim the two together confirm.",
          "id": "p_carsq1_3_q5"
        },
        {
          "q": "Which of the following facts most strongly supports the author's image of Floridablanca as resistant to social change in the kingdom?",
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
          "exp": "1. Support for a trait must show him acting on it. Shutting down the press is an act that blocks new ideas.\n2. That matches the image of a minister who “turned on the liberals of Spain with implacable determination.”\n3. His death in Seville and his years in Rome say nothing about change (true but not responsive).\n4. A long time in office sounds like stability, but it does not show him blocking anything.\n**Rule to reuse:** Support for a trait must show the person acting on it.",
          "id": "p_carsq1_3_q6"
        },
        {
          "q": "The author implies that the young embassy secretary toasted the new constitution because of genuine sympathy for its ideals. Alternatively, the secretary's action could be explained as indicating that:",
          "choices": [
            "as a resident of France, he was in fear of its new revolutionary government.",
            "his life outside of Spain had broadened his political sympathies.",
            "he was at odds with the repressive policies of Floridablanca.",
            "he was not strongly committed to either political side."
          ],
          "ans": 0,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "D",
          "twin": "pe1-cars:78",
          "exp": "1. The passage's reason is sympathy: he “may have heard Mirabeau speak.” An alternative must give a different motive.\n2. Fear fits: a Spanish official living in revolutionary Paris might toast in public to stay safe.\n3. Broadened sympathies and opposition to Floridablanca are still genuine sympathy, the same reason restated.\n4. No strong commitments does not explain a public toast, and nothing in the passage points to it.\n**Rule to reuse:** For “alternatively,” cut every choice that restates the passage's reason.",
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
      "passage": "Artificial light is a medium of limitless application: anything can be illuminated, and every end can be served by illuminating it. Darkness isolates objects from one another, but lamps disclose them and unite them in a single scene. Under a floodlight, a grain silo becomes the backdrop of a fashion advertisement. Two convictions sustain the widespread American belief that whatever is visible deserves a lamp: nothing should remain in shadow; nothing should escape observation.\n\nBathed in a spotlight, any object acquires glamour or seems to demand contemplation; a rusted pump becomes a sculpture. The lamp entitles anyone to pronounce on beauty, interest, or importance, to declare “that would look stunning lit up.” Light can also be useful, assisting surgery, inspection, and pursuit. Lamps serve the instrumental outlook by exposing details that permit prompt, well-informed action for many purposes: a searchlight can locate a swimmer in a night sea; an operating lamp can reveal a hemorrhaging vessel.\n\nThe aesthetic and the instrumental outlooks elicit contradictory attitudes toward people and places, a tension inherent in any society that divorces the realm of private perception and enjoyment from that of surveillance and social order. Lighting serves both realms admirably. Lamps dramatize and flatter the scenes of that mythical territory called personal life. Lamps also extend vision on behalf of authority: of the state, of commerce, of medicine.\n\nA capitalist economy needs a culture saturated with light. It must produce neon signs, luminous screens, and endless shop windows to captivate consumers and entice them inside. It must also maintain uninterrupted surveillance (parking lots under sodium lamps, warehouses illuminated all night, the floodlit perimeter of every plant), the better to protect property, extend working hours, preserve order, and create employment. Ideally, the lamp's dual powers satisfy both requirements: to make the world enchanting and to make it observable. Light presents the world in the double form that commerce demands: as spectacle to dazzle the public, and as visibility to assist those in authority. What a society chooses to illuminate reveals its prevailing ideology. In the U.S., social change is announced by a change in lighting. The freedom to select among brilliant displays is equated with freedom itself. This contraction of political liberty into the liberty to consume requires the perpetual installation and activation of lights.\n\nConsumption itself supplies the ultimate motive for illuminating everything in a capitalist society. To consume is to burn, to exhaust, and consequently to need more. As displays are lit and seen, viewers demand ever more brilliant ones; signs are replaced with more dazzling signs and forgotten within a season. Artificial light is both antidote and disease. It superimposes on the world a manufactured radiance that keeps alive a fading sense of what is vivid. Yet in doing so it impoverishes the real world further, making candlelight or a starry field appear feeble and obsolete.\n\nThe proliferation of manufactured brightness, never exhausted by the extravagance of consumption, can bleach out and ultimately obliterate the very world it illuminates. Because lamps now imitate daylight more faithfully than anyone anticipated, the distinction between night and day, between the artificial and the natural, grows progressively less plausible. What is needed is a new form of conservation, an ecology of illumination that would ration manufactured light and protect natural darkness alike, until the lit world and the unlit one are restored to some proportion.",
      "questions": [
        {
          "q": "By exploring both the aesthetic and the instrumental approaches to artificial light, the author mainly intends to suggest that a new form of conservation must:",
          "choices": [
            "allow ordinary people to make judgments about beauty.",
            "increase constantly the production of entertaining displays.",
            "solve the problem of the continual proliferation of artificial light.",
            "facilitate the task of governing by developing a coherent ideology."
          ],
          "ans": 2,
          "cat": "CMP",
          "skill": "Foundations of Comprehension",
          "subj": "cars",
          "diff": "M",
          "twin": "pe1-cars:79",
          "exp": "1. A proposed cure answers the problem just named: “The proliferation of manufactured brightness . . . can bleach out and ultimately obliterate the very world it illuminates.”\n2. The new conservation “would ration manufactured light,” so it must curb proliferation (rapid spread).\n3. Judging beauty already happens (“The lamp entitles anyone to pronounce on beauty”), so it is not the goal (true but not responsive).\n4. More entertaining displays is the opposite of rationing; an ideology for governing is never proposed (out of scope).\n**Rule to reuse:** A proposed cure must answer the problem the author just named.",
          "id": "p_carsq1_4_q1"
        },
        {
          "q": "The author's analysis of artificial light rests on the assumption that a capitalist society separates:",
          "choices": [
            "advertising from entertainment.",
            "private perception from social order.",
            "diseases that afflict society from their cures.",
            "free political choice from free economic consumption."
          ],
          "ans": 1,
          "cat": "CMP",
          "skill": "Foundations of Comprehension",
          "subj": "cars",
          "diff": "M",
          "twin": "pe1-cars:80",
          "exp": "1. The premise is stated as a given: any society “that divorces the realm of private perception and enjoyment from that of surveillance and social order.”\n2. The whole analysis builds on that split: light as spectacle and light as visibility.\n3. Political choice and consumption are paired, but one is contracted into the other, not kept separate (opposite).\n4. Advertising and entertainment go together in the passage; light is called “both antidote and disease,” so cure and disease are joined, not split.\n**Rule to reuse:** For an assumption, find the premise the author states as a given.",
          "id": "p_carsq1_4_q2"
        },
        {
          "q": "The author asserts that, according to the instrumental approach, lamps can be used to expose information that facilitates timely, accurate responses. Which of the following best exemplifies this assertion?",
          "choices": [
            "String lights hung to decorate a family's backyard wedding",
            "Stage lighting that produces a show that tells an amusing story",
            "Illuminated billboards used in advertising campaigns to discourage drunk driving",
            "Floodlights installed at a mountain pass to locate stranded drivers"
          ],
          "ans": 3,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "E",
          "twin": "pe1-cars:81",
          "exp": "1. Check every part of the claim: light that exposes information and allows timely, accurate responses.\n2. Rescue floodlights expose stranded drivers so rescuers can act at once, like the searchlight that “can locate a swimmer in a night sea.”\n3. Wedding lights and stage lighting are aesthetic uses, not instrumental ones (opposite).\n4. Billboards are useful, but they expose nothing and prompt no timely response (true but not responsive).\n**Rule to reuse:** Check every word of the claim against the example.",
          "id": "p_carsq1_4_q3"
        },
        {
          "q": "The author's critical view of capitalist society is suggested most strongly by which of the following passage assertions?",
          "choices": [
            "Freedom to select among displays is equated with freedom itself.",
            "Manufactured light makes the real world appear obsolete.",
            "Social change is announced by a change in lighting.",
            "Personal life is a mythical territory."
          ],
          "ans": 0,
          "cat": "RWT",
          "skill": "Reasoning Within the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe1-cars:82",
          "exp": "1. The line must judge capitalist society itself. “Equated with freedom itself” says capitalism mistakes picking products for being free.\n2. The next sentence sharpens it: political liberty is contracted “into the liberty to consume.”\n3. Light making the world appear obsolete is critical, but of light, not of capitalist society.\n4. The social-change line is neutral description, and the mythical-territory line is about personal life (true but not responsive).\n**Rule to reuse:** For “critical of X,” the line must judge X, not something near it.",
          "id": "p_carsq1_4_q4"
        },
        {
          "q": "An artist creates an exhibition made up entirely of police searchlights and ambulance beacons, tastefully arranged. This exemplifies the passage assertion that:",
          "choices": [
            "illuminated grain silos can be used to advertise fashion.",
            "capitalist societies use lighting to help officials preserve order.",
            "any illuminated object, regardless of intention, may be viewed as art.",
            "capitalist societies must provide abundant entertainment."
          ],
          "ans": 2,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe1-cars:83",
          "exp": "1. Ask what role the lights play in the new case: police and ambulance lights, made for use, now serve as art.\n2. That matches “Bathed in a spotlight, any object acquires glamour,” as when “a rusted pump becomes a sculpture.”\n3. Helping officials preserve order is what the lights normally do, but in the exhibition they serve art (true but not responsive).\n4. The silo is about selling, not art; abundant entertainment is about commerce, not about useful objects turned into art.\n**Rule to reuse:** Ask what role the item plays in the new case.",
          "id": "p_carsq1_4_q5"
        },
        {
          "q": "From the passage, one can infer that the author's program for conservation (final paragraph), if implemented, would most likely include suggestions for:",
          "choices": [
            "limiting the use of display lighting in museum galleries.",
            "discouraging the use of neon signs in shopping districts.",
            "increasing police use of searchlights to monitor suspected criminals.",
            "reducing government support for art that the public might find offensive."
          ],
          "ans": 1,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe1-cars:84",
          "exp": "1. The passage names the problem: commerce “must produce neon signs, luminous screens, and endless shop windows,” and displays are replaced “with more dazzling signs.”\n2. Rationing that light means discouraging neon signs where people shop.\n3. Museum lighting would cut light too, but the passage targets consumer display, not museums (out of scope).\n4. More police searchlights adds light (opposite); offensive art is never discussed (out of scope).\n**Rule to reuse:** Pick the case the passage itself names as the problem.",
          "id": "p_carsq1_4_q6"
        },
        {
          "q": "Recent technological developments, such as store lighting that monitors shoppers' movements and diagnostic surgical lamps that reveal hidden tumors, have refined and extended the capacity of lamps to provide information. These developments most strongly support which passage assertion?",
          "choices": [
            "Lamps can illuminate the private, personal lives of individuals.",
            "Capitalist consumption requires the unlimited production of light.",
            "Lamps are a means of impoverishing reality and making it obsolete.",
            "Artificial light can be used to both control and benefit society."
          ],
          "ans": 3,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe1-cars:85",
          "exp": "1. The new info has two parts: monitoring shoppers is control; revealing tumors is benefit.\n2. Only one claim covers both parts: light serves “authority: of the state, of commerce, of medicine.”\n3. Illuminating private lives fits the store lighting but not the surgical lamp (true but not responsive).\n4. Unlimited production and an impoverished reality fit neither use (out of scope).\n**Rule to reuse:** Pick the claim that fits every piece of the new info.",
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
      "passage": "Of the many proposals for raising student achievement, few appear as reasonable or as attractive as placing two certified teachers, rather than one, in every classroom. Yet pairing teachers has one obvious disadvantage: it is extremely expensive. A second salary must be paid for every classroom, expenditures on benefits and pensions double along with it, and districts must recruit and train a substantially larger staff. Such expenses can dwarf those of alternative reforms, such as new reading programs or stipends to retain experienced teachers in hard-to-staff schools. So before hiring a second teacher for each class, administrators ought to ask several questions. Does a second teacher actually raise achievement? If so, under what conditions is the effect greatest? And most important, how substantial is the effect?\n\nAvailable records, such as surveys of district staffing, indicate that over the last few decades the number of adults per classroom has increased in many school systems. National test results, however, reveal no corresponding improvement over the same period. But these figures do not establish that pairing teachers contributes nothing to learning. The effects of a second teacher are difficult to isolate from the myriad other influences on student performance. To isolate them, researchers require controlled experiments that assign considerable numbers of students and teachers, at random, to classrooms with one teacher or two. Several such experiments have now been completed. Most found that pairing can be beneficial, principally for younger children, and only under certain conditions.\n\nThe conventional assumption about pairing is that it affords each child more individual attention. It also permits teachers to divide a class into small groups, to work closely with struggling readers, and to attempt ambitious activities, such as experiments that require two adults to supervise. Unless attention alone is decisive, however, any gains from pairing probably arise mainly from the techniques by which teachers exploit the second adult. Yet studies have found that paired teachers rarely modify their instructional practices. Even a week of collaborative training in small-group instruction did not induce participants to divide their classes. Instead, one teacher typically instructs the entire class while the other circulates, grades papers, or handles discipline. Each child receives marginally more adult attention, but the difference is much too slight to account for any substantial gains in achievement.\n\nHow, then, should we account for the gains that pairing does yield? One plausible answer is that some teachers, who already employ techniques well suited to small groups, flourish when a partner makes those techniques practicable. Their improved performance raises the average. This interpretation agrees with the finding that substantial gains from pairing appear in kindergarten and first grade but diminish rather than accumulate in subsequent years. Kindergarten and first-grade teachers commonly depend on techniques that require several small groups working simultaneously, such as reading circles, activity stations, and guided play.\n\nAlthough pairing teachers does appear to raise achievement in the early grades, no one has evaluated its costs and benefits against those of alternative reforms, such as longer school years or new curricula. Legislators and school boards need considerably stronger evidence on the relative costs and benefits before they can formulate sensible policies. One hopes they obtain it before spending billions more on second teachers in ways that raise achievement inefficiently, or not at all.",
      "questions": [
        {
          "q": "The central thesis of the passage is that classrooms with two teachers:",
          "choices": [
            "can improve academic achievement under some conditions, although other reforms may prove more effective.",
            "improve academic achievement when the techniques teachers use are well suited to small groups.",
            "improve academic achievement only in the early elementary grades.",
            "improve academic achievement less efficiently than other means do."
          ],
          "ans": 0,
          "cat": "CMP",
          "skill": "Foundations of Comprehension",
          "subj": "cars",
          "diff": "M",
          "twin": "pe1-cars:86",
          "exp": "1. The thesis must cover start, middle and end: costs are high, pairing “can be beneficial . . . only under certain conditions,” and its value against other reforms is unknown.\n2. Only “can improve . . . although other reforms may prove more effective” holds both halves.\n3. Small-group techniques and the early grades are details from the middle, not the whole argument (true but not responsive).\n4. “Less efficiently” is too strong: “no one has evaluated its costs and benefits against those of alternative reforms.”\n**Rule to reuse:** The thesis choice must cover the passage's start, middle and end.",
          "id": "p_carsq1_5_q1"
        },
        {
          "q": "What role does the assertion that pairing requires a second salary for every classroom (first paragraph) play in the passage?",
          "choices": [
            "It establishes that pairing is the most expensive way to improve education.",
            "It provides an explanation for the substantial costs of pairing teachers.",
            "It is a conclusion supported by the observation that pairing teachers is quite expensive.",
            "It establishes that the cost-effectiveness of pairing needs more controlled study."
          ],
          "ans": 1,
          "cat": "RWT",
          "skill": "Reasoning Within the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe1-cars:87",
          "exp": "1. Ask: reason or conclusion? The claim “it is extremely expensive” comes first; the second salary follows as the reason.\n2. So the salary line explains why pairing is costly.\n3. Calling it a conclusion supported by the cost reverses the logic: the salary causes the cost.\n4. “Most expensive” is too extreme (the passage says only “can dwarf”); the need for studies comes later, from the test data, not from salaries.\n**Rule to reuse:** Ask whether a line gives a reason or draws a conclusion.",
          "id": "p_carsq1_5_q2"
        },
        {
          "q": "Which of the following passage assertions is supported by the observation that some teachers use techniques well suited to small groups (paragraph 4)?",
          "choices": [
            "Substantial gains from pairing appear in kindergarten and first grade but diminish rather than accumulate in subsequent years.",
            "Paired teachers rarely modify their instructional practices.",
            "Pairing permits teachers to divide a class into small groups, work closely with struggling readers, and attempt ambitious activities.",
            "When teachers are paired, the improved performance of those who already use techniques well suited to small groups raises the average achievement level."
          ],
          "ans": 3,
          "cat": "RWT",
          "skill": "Reasoning Within the Text",
          "subj": "cars",
          "diff": "D",
          "twin": "pe1-cars:88",
          "exp": "1. The observation is followed at once by the claim it supports: “Their improved performance raises the average.”\n2. That claim answers the paragraph's question: what explains the gains pairing does yield.\n3. The early-grade finding comes next, but it is evidence that fits the account, not the claim being supported (true but not responsive).\n4. Rarely modifying practices and dividing a class come from paragraph 3, before the observation is made.\n**Rule to reuse:** The claim an observation supports usually comes right after it.",
          "id": "p_carsq1_5_q3"
        },
        {
          "q": "In a particular state, teachers of every grade emphasize reading circles and activity stations that require several small groups working simultaneously. The passage suggests that pairing teachers in this state would probably:",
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
          "exp": "1. The passage's cause: gains come from teachers who use small-group techniques, and in the early grades that is most teachers.\n2. In this state every grade uses those techniques, so the gains should spread to every grade.\n3. Only the early grades is true in the passage, but only because later teachers teach differently; here they don't.\n4. Better than other reforms is out of scope (no one has compared them); no gain on average runs opposite to the passage's logic.\n**Rule to reuse:** When the cause spreads, the effect spreads with it.",
          "id": "p_carsq1_5_q4"
        },
        {
          "q": "The author offers an explanation of the observed effects of pairing teachers. That explanation would be most weakened by which of the following findings?",
          "choices": [
            "Pairing teachers in the early grades is effective regardless of whether the teachers use techniques well suited to small groups.",
            "Student performance improves much more at all grade levels when teacher salaries are raised than when teachers are paired.",
            "When teachers use techniques well suited to small groups, academic achievement typically improves regardless of the number of teachers.",
            "Even where teachers use techniques well suited to small groups, academic achievement levels are often low."
          ],
          "ans": 0,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "D",
          "twin": "pe1-cars:90",
          "exp": "1. The author's explanation: gains come from teachers who already use small-group techniques.\n2. If pairing works whether or not teachers use those techniques, the effect appears without the proposed cause, so the explanation fails.\n3. Higher salaries hurt the policy, not the explanation (true but not responsive).\n4. Techniques working without a second adult, and low scores in some small-group rooms, do not show what causes pairing's gains (out of scope).\n**Rule to reuse:** Effect without the proposed cause weakens the explanation.",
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
      "passage": "As members of the international design profession, that imagined republic of the drafting table, architects are expected to owe no allegiance to any particular stretch of country; they are meant to belong to the placeless world of forms, movements, and universal principles, not to the stubbornly specific world of floodplains, prevailing winds, and the building customs of a single coast. Most architects win their commissions through national or international competitions, and while they may prefer one landscape to another, most go wherever a client will pay.\n\nThough most Americans still live and work in buildings that stand in their own home regions, those buildings are designed by this cosmopolitan company of visitors. It would be surprising if the restlessness of the designing class did not shape the expectations of its clients, who are, after all, the most influential patrons of the built environment. Architecture should certainly widen its users' sense of what a building can be, yet surely it owes them something further. Whatever we call that something, one thing seems clear: footloose architects are systematically blind to an essential part of a full human life, the very life that good building is meant to shelter. They cannot see the value of attachment to a place.\n\nThis blindness privileges the voice of the universal over the voice of the particular. It manages this only by ignoring the possibility that, because the problems of dwelling arrive not in the abstract but as concrete, local difficulties, their solutions must also be local and particular. If we cannot remove the sources of this blindness, we can mitigate its consequences. That may even be the better path, since it allows us to keep what is worthwhile in the cosmopolitan outlook and in the regional one alike.\n\nFirst, the profession must overcome its prejudice against the homegrown, so that firms do not treat having trained and worked elsewhere as an unwritten condition of partnership. That prejudice is evident in the case of one young architect who grew up in a delta farming town, studied at the state university an hour away, and designed barns and clinics for her neighbors for years as an independent practitioner, only to be told by a senior partner at a nearby firm that her work was “too provincial” for the firm.\n\nSecond, architects should give genuine weight to local knowledge. Not grand theories of form imported from distant capitals, but close studies of how particular towns actually use their buildings; not glossy generalizations that hover above residents' experience and beyond their power to dispute, but specific observations that residents can verify for themselves; not secondhand claims from the social sciences accepted on faith, but conditions measured on the site, directly and skeptically: these are the materials of a rooted architecture. Treating the surrounding town as a second client will tend to dissolve the artificial boundary between the roles of occupant and citizen, so that the attentiveness people bring to their own rooms carries over into civic life.\n\nFinally, architects ought to pursue a double citizenship: in the world of ideas and design, of course, and equally in the tangible world of watersheds, frost lines, migrating birds, native grasses, and the long webs by which one living thing sustains another. What we need is a generation of cosmopolitan architects willing to live where they build and to build where they live, architects prepared to settle and to cultivate an intimacy with place. Their buildings, and the lives they lead, could then demonstrate how to keep near and far, particular and universal, concrete and abstract in fruitful tension. At a moment when humanity's relations with the natural world call for such patient, long-sighted care, architects fail both their clients and the generations who will inherit their buildings if they offer anything less.",
      "questions": [
        {
          "q": "Which of the following underlying assumptions about architects is implied by the passage argument?",
          "choices": [
            "Most of them are generalists, not specialists.",
            "Most of them lack any preference among geographic areas.",
            "Most of them care about ideas more than about actual places.",
            "Most of them in the U.S. attended architecture school outside their home states."
          ],
          "ans": 2,
          "cat": "CMP",
          "skill": "Foundations of Comprehension",
          "subj": "cars",
          "diff": "M",
          "twin": "pe1-cars:91",
          "exp": "1. Every paragraph needs one belief: architects belong to “the placeless world of forms” and are “blind to” the value of place.\n2. So the argument assumes they care more about ideas than about real places.\n3. Lacking a preference for areas is contradicted: “they may prefer one landscape to another” (opposite).\n4. Generalists and where they studied are never claimed about most architects (out of scope).\n**Rule to reuse:** An assumption is what every paragraph needs to be true.",
          "id": "p_carsq2_1_q1"
        },
        {
          "q": "To fulfill the author's view of an exemplary architect, a designer of hospitals would find it most useful to know which of the following subject areas outside of the discipline?",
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
          "q": "The passage provides a concrete example in support of which of the following points?",
          "choices": [
            "Most architects win their commissions through national or international competitions.",
            "Firms are prejudiced against accepting local candidates as partners in the same region where they had trained.",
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
            "emphasized hands-on experience at building sites over library research.",
            "crossed disciplines and combined sculpture with engineering.",
            "applied local flood and wind measurements to a valley school project.",
            "required a year of working and living in another country."
          ],
          "ans": 2,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe1-cars:94",
          "exp": "1. The author values local knowledge, “conditions measured on the site,” and the natural world of “watersheds” and winds.\n2. A school project built on measurements of one valley's floods and winds meets all of these.\n3. Hands-on site work sounds right, but nothing ties it to knowing one place deeply (true but not responsive).\n4. Mixing sculpture and engineering is out of scope; a year abroad is the footloose pattern the author criticizes (opposite).\n**Rule to reuse:** Pick the option that meets all of the author's values, not just one.",
          "id": "p_carsq2_1_q4"
        },
        {
          "q": "Which of the following is the most likely reason, based on the passage, for the professional reforms that the author suggests?",
          "choices": [
            "To attend more carefully to how humans relate to the natural world around their buildings",
            "To encourage clients to hire architects from their own home regions",
            "To replace a cosmopolitan profession with one that emphasizes the local",
            "To privilege the voice of the particular by silencing that of the universal"
          ],
          "ans": 0,
          "cat": "CMP",
          "skill": "Foundations of Comprehension",
          "subj": "cars",
          "diff": "M",
          "twin": "pe1-cars:95",
          "exp": "1. Read the closing justification: “humanity's relations with the natural world call for such patient, long-sighted care.”\n2. The reforms aim at closer attention to people and the natural world around them.\n3. Hiring locals is one step in the reforms, not the reason behind them (true but not responsive).\n4. Replacing the cosmopolitan and silencing the universal are too extreme: the author wants to keep both “in fruitful tension.”\n**Rule to reuse:** For “reason behind reforms,” read the author's closing justification.",
          "id": "p_carsq2_1_q5"
        },
        {
          "q": "The passage discussion of local knowledge (paragraph 5) assumes which of the following?",
          "choices": [
            "Residents lack the ability to criticize “close studies of how particular towns actually use their buildings.”",
            "A rooted architecture should exclude materials that deal with social sciences.",
            "There is an “artificial boundary between the roles of occupant and citizen.”",
            "Architects travel to distant communities more often than the clients they serve do."
          ],
          "ans": 2,
          "cat": "CMP",
          "skill": "Foundations of Comprehension",
          "subj": "cars",
          "diff": "M",
          "twin": "pe1-cars:96",
          "exp": "1. Ask what the author must believe to say the town-as-client approach “will tend to dissolve the artificial boundary.” A boundary must exist before it can be dissolved.\n2. So the paragraph assumes that a boundary between occupant and citizen exists.\n3. Residents lacking the ability to criticize runs opposite: they get “observations that residents can verify for themselves.”\n4. No social science is too extreme: the author faults claims “accepted on faith,” not the field. Travel compared with clients is never raised (out of scope).\n**Rule to reuse:** For an assumption, ask what the author must believe to make that claim.",
          "id": "p_carsq2_1_q6"
        },
        {
          "q": "The author's argument about the majority of architects would be most weakened by which of the following, if true?",
          "choices": [
            "Most would prefer a career in something other than architecture.",
            "Most did not begin their careers at the firm where they now work.",
            "Most do not design buildings concerned with social issues.",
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
      "passage": "To borrow a phrase the performers frequently applied to themselves, music-hall artistes were “servants of pleasure”: workers whose product vanished at the moment of delivery and who, in their own estimation, stood apart from the clerk and the mill hand. Historians have generally allowed the pleasure to overshadow the servants. They have lingered over the evening's enjoyment rather than the labor that produced it. Yet the dealings of music-hall performers with the proprietors who employed them, like those of so many other wage earners, were full of friction. Locked into an unequal contractual relationship with the syndicates that controlled the halls, performers from the top of the bill to the bottom struggled for equitable terms. In January 1907 that struggle produced a strike, called by the recently formed Variety Artistes' Federation, that closed or disrupted some two dozen London halls before arbitration settled the dispute later that year. The strike reveals a great deal about popular entertainment in the Edwardian years, showing how the concentration of ownership, a tendency visible throughout the economy, was transforming labor in the amusement industry.\n\nOne historian of shopping has argued that modern consumer culture rested on the “obliteration of the mill,” as economic life was divided into a disagreeable realm where things were manufactured and a gratifying realm where they were purchased and enjoyed. Performance, however, is unusual: it is labor conducted under the eyes of the very customers who consume it. The comic singer both produces the commodity and constitutes it; the servant and the pleasure cannot be separated. As a rule the business of the halls disguises this duality. By transforming artistes into objects of delight, it diverts attention from the economic circumstances of their lives. In the strike, by contrast, the artistes could turn their status as commodities into a weapon: when the singer left the stage, the commodity left with her.\n\nThe origins of the strike lay in a thorough reorganization of the halls at the close of the nineteenth century. Independent halls, each engaging its own turns, were supplanted by circuits of houses owned or managed by a few large syndicates. The proprietors coordinated their engagements through central booking offices, a measure that enormously increased their bargaining power, since a single contract could now commit a performer to an entire year of dates on the circuit, and a “barring clause” could prohibit that performer from appearing at any rival hall nearby. In the wake of this change, enterprising men established themselves as agents, extracting a percentage of every engagement, and some eventually became proprietors themselves.\n\nIn the consolidated halls of the Edwardian period, the performers' labor was sharply stratified. Most turns never appeared at the grandest West End houses. Those that did confronted a hierarchy that awarded princely sums to a handful of stars and meager wages to the much larger number who struggled near the bottom of the bill. Though the star system held out the prospect of a sudden ascent, most performers knew only short engagements, idle weeks, and the dread of losing their place on the circuit.\n\nWhat a performer experienced in the wings depended largely on the turn's position on the bill. The stars were comparable to the skilled artisans whom labor historians treat as the core of nineteenth-century industry. Though they repeated the same songs twice nightly, month after month, the command they retained over their own material afforded them substantial independence. The ballet girls of the great spectacles, by contrast, resembled operatives in a modern factory. They were treated as interchangeable units in an extravagant production that effaced each dancer's individuality.",
      "questions": [
        {
          "q": "Based on the passage, which aspect of performing could music-hall artistes make use of during the 1907 strike that was NOT available to most other industrial workers?",
          "choices": [
            "Their role as “servants of pleasure”",
            "Their role as commodities",
            "Their role in producing an object in the amusement industry",
            "Their role in the “obliteration of the mill”"
          ],
          "ans": 1,
          "cat": "CMP",
          "skill": "Foundations of Comprehension",
          "subj": "cars",
          "diff": "M",
          "twin": "pe1-cars:98",
          "exp": "1. Find the sentence: “the artistes could turn their status as commodities into a weapon: when the singer left the stage, the commodity left with her.” A commodity is a thing bought and sold.\n2. A factory worker who strikes does not take the product along; the performer is the product.\n3. Producing an object is true of every industrial worker, so it is not unique (true but not responsive).\n4. “Servants of pleasure” is only the performers' self-description, and the “obliteration of the mill” describes factory work, not something performers used.\n**Rule to reuse:** For “according to the passage,” find the sentence and match its key word.",
          "id": "p_carsq2_2_q1"
        },
        {
          "q": "Professional music-hall performance, as the second paragraph of the passage describes it, is most analogous to which of the following occupations?",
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
          "exp": "1. The defining features: labor done “under the eyes of the very customers who consume it,” where the worker “both produces the commodity and constitutes it” (is the thing being sold).\n2. A lecturer's talk is made live in front of the audience, and the lecturer is the product.\n3. A shopkeeper sells goods made elsewhere, and a sculptor's work is a separate object enjoyed later (missing a feature).\n4. A bookkeeper works out of the customer's sight (opposite).\n**Rule to reuse:** Match every defining feature, not a shared word.",
          "id": "p_carsq2_2_q2"
        },
        {
          "q": "The passage author's focus differs from that of most historians, as the passage explains, because the author:",
          "choices": [
            "concentrates on the Edwardian music hall.",
            "accepts that artistes are “servants of pleasure.”",
            "deals with the economic realities of the music hall.",
            "emphasizes the unequal relationship between proprietors and their employees."
          ],
          "ans": 2,
          "cat": "CMP",
          "skill": "Foundations of Comprehension",
          "subj": "cars",
          "diff": "M",
          "twin": "pe1-cars:100",
          "exp": "1. What others did: historians “lingered over the evening's enjoyment rather than the labor that produced it.”\n2. Then the “Yet”: the author turns to performers' dealings with proprietors and to the concentration of ownership, the economic side.\n3. The unequal relationship is one example of that economic focus, not the whole difference (true but not responsive).\n4. The Edwardian music hall is the shared subject, not the difference; the self-description is only borrowed, not a point of contrast.\n**Rule to reuse:** Find what others did, then the “yet” that follows.",
          "id": "p_carsq2_2_q3"
        },
        {
          "q": "Which of the following statements best explains the historian's use of the phrase “obliteration of the mill,” as it is used in the passage?",
          "choices": [
            "Industrial jobs were declining in number.",
            "Industrial jobs produced consumer goods.",
            "Industrial jobs were hidden from public view.",
            "New models of production were replacing industrial jobs."
          ],
          "ans": 2,
          "cat": "CMP",
          "skill": "Foundations of Comprehension",
          "subj": "cars",
          "diff": "E",
          "twin": "pe1-cars:101",
          "exp": "1. Read the sentence that explains the phrase: life “was divided into a disagreeable realm where things were manufactured and a gratifying realm where they were purchased and enjoyed.”\n2. The work was moved out of the buyer's sight, not abolished.\n3. Declining and being replaced take “obliteration” (wiping out) as real loss; the work still goes on (opposite).\n4. Producing consumer goods is true but does not explain “obliteration” (true but not responsive).\n**Rule to reuse:** Read a vivid phrase through the sentence that explains it.",
          "id": "p_carsq2_2_q4"
        },
        {
          "q": "Which of the author's statements provides the strongest support for the claim that performers were locked into an unequal contractual relationship with the syndicates that controlled the halls?",
          "choices": [
            "“[E]conomic life was divided into a disagreeable realm where things were manufactured and a gratifying realm where they were purchased and enjoyed.”",
            "Performance is unusual in that “it is labor conducted under the eyes of the very customers who consume it.”",
            "“In the consolidated halls of the Edwardian period, the performers' labor was sharply stratified.”",
            "Central booking meant that “a single contract could now commit a performer to an entire year of dates on the circuit.”"
          ],
          "ans": 3,
          "cat": "RWT",
          "skill": "Reasoning Within the Text",
          "subj": "cars",
          "diff": "D",
          "twin": "pe1-cars:102",
          "exp": "1. The claim has two sides: performers and the syndicates. The evidence must show the syndicates' power over performers.\n2. Central booking “enormously increased their bargaining power,” letting one contract commit a performer for a year.\n3. Stratified labor is about inequality among performers, not between performers and owners (true but not responsive).\n4. The two-realms line is about factory work, and the customers line is about performance in general (out of scope).\n**Rule to reuse:** For “strongest support,” the evidence must touch both sides of the claim.",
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
      "passage": "To overstretched property managers and curators, the proposal that they commission historic floor-finish research may initially seem like merely one more impediment imposed by an officious conservation bureaucracy. Far from being an imposition, however, floor-finish research offers extraordinary rewards. The examination of a building's physical fabric is recognized as a fundamental procedure in any architectural survey, and the study of floors makes it possible to reconstruct how a household occupied and rearranged its rooms long after the furniture has disappeared and the partitions have been dismantled. For nearly three centuries, floors have been painted, covered, and recovered by a multitude of techniques but with a comparatively narrow range of materials.\n\nChanges in fashion for floor coverings are frequently attributable to technological advances in methods of manufacture, for manufacturers have always sought materials that are inexpensive, colorful, and durable, to widen a selection otherwise restricted to bare boards, sand, and rush matting. In the 1840s, for instance, power looms designed for weaving carpet in the United States began to produce ingrain and, by the decade's end, Brussels carpeting at a fraction of the former cost; before then, a carpet woven by hand to cover an entire room had been among the most extravagant furnishings a household could purchase.\n\nUnlike rugs and tapestries, which are rolled up and carefully stored, the finishes on a floor are routinely scrubbed off, sanded down, or covered over by subsequent owners. Nevertheless, the successive coats and coverings that accumulate on a floor are now valued as an archaeological resource in their own right, and consequently they demand conscientious management and conservation.\n\nRecent investigations in a Federal-period merchant's house in coastal New England demonstrate how easily that resource is destroyed. A surviving bill from a Boston house painter, dated 1798, documented the decoration of the front hall's floorboards in a checkered pattern. During an extensive restoration in the 1970s, however, the hall floor was “returned to its original state”: every layer of paint and varnish was sanded away to bare pine, in the mistaken belief that the boards had always been left exposed and that the paint was a later Victorian addition.\n\nThe episode makes plain that the indispensable first phase of any floor-finish project is the collection and synthesis of all available evidence. Testing scrapings collected indiscriminately, before the sequence of the building's construction has been established and the documentary evidence consulted, is an unproductive exercise, yet it is precisely what many laboratories undertake, analyzing paint fragments mailed in by owners they have never met. A probate inventory, a letter, or a newspaper notice of sale may describe an interior in terms that are invaluable for planning the investigation, and an entry in a family's account book such as “Laid the new Brussels carpet in the best parlour” may date a significant layer more economically than sophisticated chemical and microscopic analysis. Laboratory analysis remains an essential instrument of floor-finish research, but its function is to answer specific questions, not to substitute for the investigation as a whole.\n\nToo often, moreover, the unsuspecting owner who commissions floor-finish research receives a disorganized report crowded with unlabeled cross-sections, miscellaneous test results, and inconclusive findings. It is hardly surprising that this emerging discipline is frequently regarded with profound suspicion, despite its capacity to illuminate the social history of a household as well as the construction and decoration of its rooms.",
      "questions": [
        {
          "q": "What does the passage suggest about the use of wall-to-wall woven carpet in a house in the eighteenth century?",
          "choices": [
            "It would have been impossible.",
            "It may have been a statement of wealth.",
            "The carpet would have deteriorated quickly.",
            "The carpet may have been woven on a power loom."
          ],
          "ans": 1,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe1-cars:103",
          "exp": "1. Place the time on the passage's timeline: power looms arrived “in the 1840s.” Before then, a hand-woven carpet for a whole room was “among the most extravagant furnishings a household could purchase.”\n2. So in the 1700s such a carpet was possible but very expensive, a sign of wealth.\n3. Impossible is too extreme: hand-woven carpet existed; only the cheap kind did not.\n4. A power loom is out of the time frame, and deteriorating quickly is never said (out of scope).\n**Rule to reuse:** Place the new time on the passage's timeline, then infer.",
          "id": "p_carsq2_3_q1"
        },
        {
          "q": "Over the course of history, the original finish on a floor has typically been covered over not just once but several times. Which of the following best describes the author's attitude toward this fact?",
          "choices": [
            "It makes much of floor-finish research guesswork.",
            "It is what makes floor-finish research such a robust source of information.",
            "It indicates a difference in status between tapestry weavers and floor painters.",
            "It is something that education about floor-finish research might prevent in future."
          ],
          "ans": 1,
          "cat": "RWT",
          "skill": "Reasoning Within the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe1-cars:104",
          "exp": "1. Find the author's own judgment: the layers that build up are “valued as an archaeological resource in their own right.”\n2. So the many layers are what make floors rich in evidence.\n3. Preventing it in future runs opposite: the author says the layers “demand conscientious management and conservation.”\n4. Guesswork is never said, and tapestry weavers' status is out of scope.\n**Rule to reuse:** For attitude, find the author's own adjective about the thing.",
          "id": "p_carsq2_3_q2"
        },
        {
          "q": "Why does the author quote the account book that reads “Laid the new Brussels carpet in the best parlour” (paragraph 5)?",
          "choices": [
            "To return to the passage's earlier point about power looms",
            "To show that occupants have considered interior decoration as important as exterior decoration",
            "To illustrate how valuable it is to consult documentary evidence as part of floor-finish research",
            "To suggest that using one type of evidence without corroboration by another is dangerous"
          ],
          "ans": 2,
          "cat": "RWT",
          "skill": "Reasoning Within the Text",
          "subj": "cars",
          "diff": "E",
          "twin": "pe1-cars:105",
          "exp": "1. Read the sentence around the quote: the entry “may date a significant layer more economically than sophisticated chemical and microscopic analysis.”\n2. The paragraph argues for reading documents first, so the quote shows what documents can do.\n3. Power looms appear earlier, but the quote is not used to return to them (true but not responsive).\n4. Exterior decoration is never discussed (out of scope); the danger of one source is not the point, since the author says only that documents can be cheaper.\n**Rule to reuse:** A quote's purpose is the claim in the sentence around it.",
          "id": "p_carsq2_3_q3"
        },
        {
          "q": "The author's primary purpose is to:",
          "choices": [
            "argue for the value of historic floor-finish research.",
            "critique unqualified practitioners of historic floor-finish research.",
            "provide advice to those who commission historic floor-finish research.",
            "present findings of floor-finish research conducted in a Federal-period house."
          ],
          "ans": 0,
          "cat": "CMP",
          "skill": "Foundations of Comprehension",
          "subj": "cars",
          "diff": "E",
          "twin": "pe1-cars:106",
          "exp": "1. The passage opens “Far from being an imposition, however, floor-finish research offers extraordinary rewards” and closes on “its capacity to illuminate the social history of a household.”\n2. Every part supports the value of the research.\n3. Critiquing laboratories appears only as a caveat in the last paragraphs, and advice to owners is a side effect (true but not responsive).\n4. The Federal-period house is one example, and it reports a loss, not findings.\n**Rule to reuse:** Primary purpose fits the whole passage, not one paragraph.",
          "id": "p_carsq2_3_q4"
        },
        {
          "q": "The author gives the most support to which of the following approaches to research?",
          "choices": [
            "Experimental",
            "Theoretical",
            "Statistical",
            "Holistic"
          ],
          "ans": 3,
          "cat": "CMP",
          "skill": "Foundations of Comprehension",
          "subj": "cars",
          "diff": "E",
          "twin": "pe1-cars:107",
          "exp": "1. The author wants “all available evidence”: the building's construction, documents, and laboratory tests together.\n2. Weighing everything together is a holistic (whole-picture) approach.\n3. Experimental is the trap: laboratory testing matters, but only “to answer specific questions.”\n4. Theoretical and statistical work are never what the author calls for (out of scope).\n**Rule to reuse:** Match the author's description to the one-word label.",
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
      "passage": "For the visiting foreigner, Candomblé has become virtually a synonym for the African heritage of Bahia. The effect of this identification is heritage-as-commodity. The visitor to Salvador soon discovers that the “real Candomblé” is closed to strangers, while staged versions, refreshments included, can be purchased on every side. Yet these assorted staged versions are authentic in their way, since they are simply new permutations of a tradition that has never stopped transforming itself.\n\nCandomblé rests on a polytheistic faith that honors an extensive family of orixás, deities who inhabit a world apart from the living and who govern the forces of nature and the destinies of their devotees. Offerings of food, flowers, and cane liquor are laid before shrines in the terreiro, the house of worship. The orixás are invoked with drums, rattles, songs, and dance; the mãe-de-santo (priestess) and the pai-de-santo (priest) direct the ceremonies and instruct the initiates, the filhas-de-santo, or “daughters of the saint,” who learn to receive the orixás in possession. Possession, the essential mark of any ceremony, belongs to every variety of performance; yet the structure and setting of particular events demonstrate how a ritual performed for worship differs from one performed for an audience. Two cases make the contrast clear.\n\nAt a folkloric show in a restored theater in Salvador's old quarter, the audience consisted wholly of foreign visitors and prosperous Brazilians from other cities. Guests paid admission at the door and watched from rows of cushioned seats. Beer and fruit juices were sold, and spotlights illuminated the tasteful, colonial setting. Although striking moments, such as a dancer whirling until she seemed about to collapse, did occur, everything was meticulously rehearsed, allowing the astonishing to occur (on cue) within a careful selection of whatever in the ritual foreign spectators find agreeable. Meanwhile the show confirms the outsiders' belief in a “mysterious” rite while holding the audience at a distance, so that no genuine transformation (involuntary possession) can occur; in this way it confirms the second part of the outsiders' belief: that the ceremony is “fake.” The theater version is a dramatic production, with a concealed backstage, changes of costume, polished execution, and theatrical lighting.\n\nIn a small town of the Recôncavo, I attended a ceremony held for the members of one terreiro and their neighbors. The mãe-de-santo and her drummers performed in a whitewashed hall crowded with people. The intensity built gradually and steadily; the entire night had a quality of patient development. Townspeople of every age participated, and small children were enthusiastically “practicing” possession. It was often difficult to distinguish genuine possession from play. Some possessions provoked teasing and laughter from the onlookers; others went unnoticed. Those nearest a possessed dancer leaned in and addressed the orixá. The initiates kept their places beside the drums, turned toward the drummers, apart from the crowd. Guests danced as they wished, individually or in couples. The atmosphere was comfortable and unhurried, with no concern for “staging” or for narrative. Outside the door, boys played dominoes on an upturned barrel, and women sold fried bean cakes and sweets.\n\nThe theater's dancers visit the Recôncavo to learn the “real Candomblé” and come back to reproduce it. Yet the tradition survives by perpetually renewing itself. Its knowledge may be stored in memory, yet it is transmitted from one generation to the next through bodies: the many bodies of a congregation dancing together, and the solitary body of the dancer whom the orixá has entered. The theater manufactures a spectacle, and it also, in its fashion, preserves. It is Candomblé, and it is not.",
      "questions": [
        {
          "q": "At a Candomblé ceremony, which of the following entities would one be LEAST likely to see?",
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
          "exp": "1. Sort the items: the mãe-de-santo and pai-de-santo “direct the ceremonies,” and the filhas-de-santo are the initiates who dance.\n2. The orixás are “deities who inhabit a world apart from the living”; people receive them in possession, but the gods themselves are not seen.\n3. Filhas-de-santo is the trap: “daughters of the saint” sounds otherworldly, but they are human initiates.\n4. So the one item that breaks the pattern is the orixás.\n**Rule to reuse:** For LEAST likely, find the one item that breaks the pattern.",
          "id": "p_carsq2_4_q1"
        },
        {
          "q": "The single change to the observed ritual at the theater that would most weaken the author's distinction between theater and small-town Candomblé would be a situation in which:",
          "choices": [
            "all possessions were outwardly apparent.",
            "performances included elements of danger.",
            "audience members were invited to dance with the performers.",
            "one or more audience members became possessed."
          ],
          "ans": 3,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "D",
          "twin": "pe1-cars:109",
          "exp": "1. The theater's defining trait: a distance “so that no genuine transformation (involuntary possession) can occur.” In the town, possession (a god entering the dancer) can be genuine.\n2. If spectators became possessed at the theater, it would gain the town's defining trait and the contrast would blur.\n3. Inviting the audience to dance closes the distance, but a rehearsed dance is still staged (true but not responsive).\n4. Danger already appears in the show (“a dancer whirling until she seemed about to collapse”), and visible possessions do not touch the contrast.\n**Rule to reuse:** To blur a contrast, give one side the other's defining trait.",
          "id": "p_carsq2_4_q2"
        },
        {
          "q": "In the passage, the phrase “heritage-as-commodity” refers to which of the following?\n\nI. Ceremonies staged for paying visitors\nII. Drinks sold to the audience at a staged ceremony\nIII. The sale of carved figures and other souvenirs",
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
          "exp": "1. A commodity is a thing bought and sold. I is in: “Guests paid admission at the door” to watch a staged show.\n2. II is in: at that show, “Beer and fruit juices were sold.”\n3. III is out: carved figures and souvenirs are never mentioned (out of scope).\n**Rule to reuse:** For Roman numerals, keep only what the passage actually says.",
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
          "exp": "1. Check each item. Genders: “mãe-de-santo (priestess)” and “pai-de-santo (priest).” Roles: they “direct the ceremonies and instruct the initiates.”\n2. Beliefs: the faith that “honors an extensive family of orixás” is described.\n3. Ages: nothing in the passage says how old they are. “Every age” refers to the townspeople.\n**Rule to reuse:** For “no information,” the answer is the only item you can't find.",
          "id": "p_carsq2_4_q4"
        },
        {
          "q": "The passage describes an irony of tourist-oriented Candomblé, namely that:",
          "choices": [
            "mães-de-santo and pais-de-santo, although they are human, exert some influence on the orixás.",
            "orixás, although they are deities, deign to inhabit the bodies of humans.",
            "audiences who make the most effort to find authentic Candomblé are least likely to actually find it.",
            "the safe distance kept from audiences reinforces their lack of belief in the powers of Candomblé."
          ],
          "ans": 3,
          "cat": "CMP",
          "skill": "Foundations of Comprehension",
          "subj": "cars",
          "diff": "D",
          "twin": "pe1-cars:112",
          "exp": "1. Irony: an effect that works against the intended one. The show gives visitors the “mysterious” rite they want, yet its distance “confirms the second part of the outsiders' belief,” that the ceremony is fake.\n2. So keeping the audience at a distance feeds their disbelief.\n3. The hardest seekers finding it least sounds ironic, but the author says the staged versions “are authentic in their way.”\n4. Priests influencing gods and gods inhabiting bodies are features of the faith, not ironies of tourism (out of scope).\n**Rule to reuse:** For irony, find an effect that works against the intended one.",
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
      "passage": "Despite the ruinous obligations they can impose on the households that host them, competitive feasts have been staged at least sporadically in nearly every region that ethnographers have investigated, in the past as well as the present. The pervasiveness of the custom has naturally stimulated scientific inquiry.\n\nContemporary explanations of the origins of competitive feasting derive principally from research on small-scale societies that lack markets, banks, and a centralized government. Virtually all of these accounts address three themes:\n\nultimate causes that shape the objectives hosts pursue, such as regional competition for scarce land, water, or trading partners, and enduring conflict between rival clans of the same society;\n\nproximate causes, such as the host's rank in the community and the ambitions of local headmen, frequently centering on the desire for followers, marriage alliances, or political office; and\n\nconsequences of feasts that provoke further feasts, including debts that guests must repay with feasts of their own, the humiliation of those who default, and the prestige conferred on extravagant hosts.\n\nAlthough a few scholars contend that a genetic tendency toward ostentatious display underlies the giving of feasts, theories of innate vanity command little support today. Even so, controversies over the supposed biological foundations of competitive generosity continue to flare up.\n\nThe most comprehensive survey of the subject to date was undertaken in the 2000s by the anthropologists Ingrid Solberg and Kwame Mensah. The two examined ethnographic descriptions of 140 small-scale societies, nearly all of them tiny in comparison with any contemporary nation. Their sources ranged from the reports of colonial administrators to recent fieldwork among cultivators in highland New Guinea. Two readers, working independently, scrutinized this extensive documentation and rated each society on the frequency of competitive feasts and on famines, livestock epidemics, economic inequality, and assorted social and psychological variables, concentrating on a single generation per society.\n\nSolberg and Mensah present their results as a tentative theory: The societies that feast most frequently express substantially greater fear of hardship caused by disasters that are anticipated but unpredictable, such as drought, frost, or swine fever. Fear of being left without allies—evident in child-rearing practices that emphasize vigilance about who owes what to whom—further reinforces the inclination to feast, the two report.\n\nOther scholars have proposed that competitive feasting is most prevalent in societies with high levels of economic inequality, as manifested in large herds or landholdings controlled by a few families. Solberg and Mensah found no such association. Parents in feasting societies do tend to encourage meticulous accounting of debts, but the practice is apparently a result of feasting, not its cause, the two argue. When colonial governments prohibited large feasts, such instruction declined sharply, they found.\n\n“Competitive feasting is not an inherent human disposition,” says the anthropologist Rosa Amari. “Its intensity fluctuates with harvests, population pressure, and contact with outsiders.” Hosts must usually persuade their relatives that a rival has insulted them before a clan will commit its wealth to a feast, she says, and even then families may remain in debt for years. “We should abandon the notion that humans are instinctively driven to compete through gifts.”",
      "questions": [
        {
          "q": "In judging whether Solberg and Mensah's study is valid, it would be most useful to know the answer to which of the following questions?",
          "choices": [
            "Which researcher decided how long a period the study would cover in each society?",
            "Were there any similarities between child-rearing practices in feasting and non-feasting societies?",
            "Which New Guinea societies were included in the study?",
            "Did the societies that worried most about hardship actually attempt to avoid it through feasting?"
          ],
          "ans": 3,
          "cat": "RWT",
          "skill": "Reasoning Within the Text",
          "subj": "cars",
          "diff": "D",
          "twin": "pe3-cars:60",
          "exp": "1. The main finding links fear of unpredictable disasters to frequent feasting. A validity test asks whether that link is real.\n2. If the most fearful societies never used feasts to protect themselves from hardship, the theory would break.\n3. Child-rearing is a side finding, not the core theory (true but not responsive).\n4. Who set the time period and which New Guinea societies were used are details that cannot test the finding (out of scope).\n**Rule to reuse:** To test validity, ask a question that could break the main finding.",
          "id": "p_carsq3_1_q1"
        },
        {
          "q": "Which of the following general statements is most strongly supported by the information in the passage?",
          "choices": [
            "Competitive feasting is inevitable because vanity is an inherent human trait.",
            "Societies hold competitive feasts in response to their need for food or other resources.",
            "The more economically unequal a society, the more it is likely to stage competitive feasts.",
            "The study of feasting among small-scale societies makes it easier to understand gift-giving in industrial societies."
          ],
          "ans": 1,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe3-cars:61",
          "exp": "1. The passage backs this in more than one place: ultimate causes include “scarce land, water, or trading partners,” and the study ties feasting to fear of “drought, frost, or swine fever.”\n2. Both point to feasts as a way of securing food and other resources.\n3. Inherent (inborn) vanity runs opposite: such theories “command little support today.”\n4. Economic inequality runs opposite: the study “found no such association.” Industrial societies are out of scope.\n**Rule to reuse:** Pick the generalization the passage backs in more than one place.",
          "id": "p_carsq3_1_q2"
        },
        {
          "q": "Solberg and Mensah's theory belongs to which of the following categories of explanation described in the passage?\n\nI. Ultimate causes\nII. Proximate causes\nIII. Consequences of previous feasts",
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
          "exp": "1. Test the theory against each definition. The theory is about a whole community's fear of disaster, which shapes “the objectives hosts pursue.” That is I, ultimate (deepest) causes.\n2. II, proximate (nearest) causes, is about a host's rank and headmen's ambitions. The theory is not about leaders' aims, so II is out.\n3. III is about debts and prestige from earlier feasts. The theory says nothing of these, so III is out.\n**Rule to reuse:** For classify questions, test the theory against each definition.",
          "id": "p_carsq3_1_q3"
        },
        {
          "q": "Rosa Amari's views (final paragraph) probably bear the greatest similarity to those of researchers who:",
          "choices": [
            "link competitive feasting with high levels of economic inequality.",
            "believe that feasting causes parents to encourage meticulous accounting of debts in their children.",
            "contend that there is a genetic tendency toward ostentatious display.",
            "disagree with Solberg and Mensah's findings."
          ],
          "ans": 1,
          "cat": "RWT",
          "skill": "Reasoning Within the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe3-cars:63",
          "exp": "1. Amari's direction of cause: feasting is not “an inherent human disposition”; it “fluctuates” (rises and falls) with outside conditions.\n2. Solberg and Mensah say the same about child-rearing: the accounting of debts is “a result of feasting, not its cause.” Both treat the practice as a product of circumstance, not nature.\n3. A genetic tendency is the opposite of Amari's view.\n4. Economic inequality was not found to matter, and Amari's view matches the study rather than disputing it.\n**Rule to reuse:** Compare views by the direction of cause each one claims.",
          "id": "p_carsq3_1_q4"
        },
        {
          "q": "Of the following inferences, which can most reasonably be drawn from what the passage says about competitive feasting?",
          "choices": [
            "Competitive feasting is not inevitable; the needs that lead people to feast could be met in other ways.",
            "Only the union of all societies under a single governing council could eliminate competitive feasting.",
            "Competitive feasting is inevitable; people will always find good reasons to compete.",
            "Scientists now completely understand the reasons for competitive feasting."
          ],
          "ans": 0,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "E",
          "twin": "pe3-cars:64",
          "exp": "1. The passage says feasting is “not an inherent human disposition” and rises with fear of hardship, a need that other means could meet.\n2. So feasting is not inevitable.\n3. “Only . . . a single governing council” is too extreme; the passage never says so.\n4. Inevitable runs opposite to Amari, and “completely understand” is too extreme: the study is only “a tentative theory.”\n**Rule to reuse:** Cut inferences with “only,” “always” or “completely” unless the passage says so.",
          "id": "p_carsq3_1_q5"
        },
        {
          "q": "Assume that competitive feasts tend to be more frequent in societies where internal factions are in a high degree of conflict than in more cohesive ones. With which of the following factors mentioned in the passage does this information most strongly correlate?",
          "choices": [
            "The relationship between natural disasters and competitive feasting",
            "The consequences of competitive feasting",
            "The proximate causes of competitive feasting",
            "The ultimate causes of competitive feasting"
          ],
          "ans": 3,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe3-cars:65",
          "exp": "1. Find the passage's own words for internal conflict: “enduring conflict between rival clans of the same society.”\n2. Those rivalries are listed under ultimate causes.\n3. Proximate causes is the trap: headmen may stir factions, but the passage files rivalries under ultimate causes.\n4. Disasters and the consequences of feasts are not about factions (out of scope).\n**Rule to reuse:** Find the passage's own words for the new fact.",
          "id": "p_carsq3_1_q6"
        },
        {
          "q": "It has been argued that competitive feasting springs from fear of the unknown and that people with confidence in their future do not compete through feasts. Does the information in the passage support this view?",
          "choices": [
            "Yes; according to Solberg and Mensah's research, much competitive feasting is rooted in fear of unpredictable disasters.",
            "Yes; studies show that the innate tendency toward display leads societies to fear outsiders.",
            "No; Amari's views suggest that a society must possess a great deal of confidence to engage in competitive feasting.",
            "No; the theory of consequences of previous feasts suggests that whether a society stages feasts depends little on people's attitudes."
          ],
          "ans": 0,
          "cat": "RWT",
          "skill": "Reasoning Within the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe3-cars:66",
          "exp": "1. The study found that feasting societies “express substantially greater fear of hardship caused by disasters that are anticipated but unpredictable.” That is fear of the unknown, so the answer is yes.\n2. The reason must match too: only the Solberg and Mensah choice gives the right reason.\n3. The innate-tendency choice says yes but rests on a theory the passage rejects.\n4. Both “No” choices misread the passage: Amari stresses insult and debt, not confidence, and the consequences theme never says attitudes don't matter.\n**Rule to reuse:** For yes/no choices, the reason must also match the passage.",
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
      "passage": "The pretend fighting of small children deserves far less condemnation than it has provoked in American schools. Repetitive or not, games of imaginary combat are nearly always staged with considerable ingenuity: elaborated from one recess to the next, adapted to the contours of the playground, suspended at the climax of each pursuit. This play has persisted for generations because of children's preferences: not what they profess to want when teachers interrogate them, but what they actually do the moment adult supervision lapses.\n\nDoing justice to war play may require us first to acknowledge how much aggression and anxiety our inner lives contain. Parents wonder why their sons and daughters adore games in which pirates, soldiers, and monsters fight to the death with sticks for swords. Children select these games out of a genuine inner need for turbulence, and that need deserves respect. A five-year-old is essentially powerless in relation to almost everyone: the domineering sibling, the impatient adult, the classmate who monopolizes the swing. In an imaginary battle, however, the diminutive combatant confronts the enemy and prevails, momentarily omnipotent in a world that ordinarily overwhelms him.\n\nWho objects to these games? Teachers, naturally. But the campaign against them invariably crystallizes at the school board. Parents' nebulous apprehensions about bullying, plus a handful of published “scientific” studies, are transformed by ambitious board members into an urgent cause. Most disputes over school regulations are too tedious for the local newspaper, but reporters seize on this controversy, projecting the board member's name and face into households across the district. The board member's reputation becomes attached to an unassailable cause, the protection of children from violence. The politician is recast as a peacemaker, gentler than the gentle.\n\nScholars play a central role in this campaign: they supply the ammunition, though they would repudiate the metaphor. Admittedly, a thorough examination of their collective research reveals little consensus, but studies with the “right” findings are sufficiently plentiful to equip the reformers. Such studies are taken to legitimize the prohibition of pretend weapons at school; they are cited in every policy statement and every speech. Scholars promote the case against war play explicitly in lectures and interviews, and implicitly by never contradicting the conventional wisdom.\n\nOn war play, professors have generally been needlessly shortsighted. If they had adopted a historical perspective, situating mock battles beside the actual atrocities that recur throughout human history, they would have recognized how comparatively insignificant such games are. Far from a symptom of deterioration, the persistence of war play represents an improvement in the human condition: a harmless outlet for the ordinary anger, frustration, and feelings of vulnerability that well-adjusted people in a civilized society discharge vicariously. From similar games came the sword dances and mock tournaments of earlier centuries, once the delight of communities whose descendants now display the greatest vigilance in policing recess.\n\nIt is reasonable to ask parents and professors alike to apply serious intellectual effort to the question of war play. The historical and psychological evidence alike requires meticulous evaluation. New research should investigate, for instance, why some preschools that permit boisterous pretend combat report substantially fewer genuine fights. Until then, no one can claim a comprehensive understanding of the function of such play in the lives of contemporary children.",
      "questions": [
        {
          "q": "Of the assertions the author makes, which is the most susceptible to empirical verification or refutation?",
          "choices": [
            "A five-year-old feels essentially powerless in the world of human affairs.",
            "Board members seek fame and reputations as crusaders for nonviolence.",
            "Professors lack wisdom on the issues of war play.",
            "Scholars provide the information central to debates about war play."
          ],
          "ans": 3,
          "cat": "RWT",
          "skill": "Reasoning Within the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe3-cars:67",
          "exp": "1. Cut claims about feelings, motives, or values; keep the one you could count.\n2. Whether scholars' studies are the ones “cited in every policy statement and every speech” can be checked by reading the statements and speeches. That is empirical verification (proof by observation).\n3. A child's sense of being powerless is a feeling, and fame-seeking is a motive (not checkable).\n4. Lacking wisdom is a value judgment (not checkable).\n**Rule to reuse:** Cut claims about feelings, motives or values; keep the one you could count.",
          "id": "p_carsq3_2_q1"
        },
        {
          "q": "If readers are to be convinced that the passage argument has merit, which of the author's views is it most important that they share?",
          "choices": [
            "Fantasy violence is an essentially healthy experience.",
            "The taste for war play reflects children's inadequacy.",
            "The majority of people are dishonest about violence.",
            "Professors abuse their positions as teachers."
          ],
          "ans": 0,
          "cat": "RWT",
          "skill": "Reasoning Within the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe3-cars:68",
          "exp": "1. The thesis: war play “deserves far less condemnation.” Ask which belief, if denied, would sink it.\n2. If fantasy violence were unhealthy, the defense would collapse; the author calls it “a harmless outlet” and “an improvement in the human condition.”\n3. Children's inadequacy runs opposite to the author's respect for their “genuine inner need.”\n4. Dishonesty about violence and professors abusing their positions are side jabs at most; the thesis does not depend on them.\n**Rule to reuse:** Ask which belief, if denied, would sink the thesis.",
          "id": "p_carsq3_2_q2"
        },
        {
          "q": "In the context of public policy, the passage author's views on war play are most accurately summarized by which of the following statements?",
          "choices": [
            "The current advocates of war play tend to be highly biased.",
            "Public stances on war play are affected by ulterior motives.",
            "We have good reason to believe that war play benefits society.",
            "The staging of imaginary violence by children is not a public policy issue."
          ],
          "ans": 1,
          "cat": "CMP",
          "skill": "Foundations of Comprehension",
          "subj": "cars",
          "diff": "M",
          "twin": "pe3-cars:69",
          "exp": "1. Match the summary to the part named: public policy. That is the school-board campaign.\n2. There, board members attach their “reputation” to the cause and get their “name and face” into the news, and studies are used for their “right” findings: ulterior (hidden) motives.\n3. War play benefiting society is the author's view of the play, not of the policy fight (true but not responsive).\n4. Biased advocates runs opposite (the author faults the critics); “not a public policy issue” is contradicted by the whole board campaign.\n**Rule to reuse:** Match the summary to the part of the passage the question names.",
          "id": "p_carsq3_2_q3"
        },
        {
          "q": "The author understands widespread war play as an improvement in the human condition (paragraph 5). If this understanding is true, which behavior pattern would be LEAST consistent with it? Children who engage in more than average amounts of war play:",
          "choices": [
            "behave similarly to those who do not.",
            "exhibit more purpose and competence.",
            "exhibit greater moral courage in confronting wrongs.",
            "engage in fewer criminal activities as adults."
          ],
          "ans": 0,
          "cat": "CMP",
          "skill": "Foundations of Comprehension",
          "subj": "cars",
          "diff": "D",
          "twin": "pe3-cars:70",
          "exp": "1. If war play is “a harmless outlet” for anger and frustration, children who play more should differ, for the better.\n2. Behaving just like other children shows no effect at all, which the view says should not happen.\n3. Competence and moral courage are both changes for the better, so they fit.\n4. Fewer crimes fits too: anger worked off in play is not acted on. Compare the preschools that report “fewer genuine fights.”\n**Rule to reuse:** For LEAST consistent, find the result the view says should not happen.",
          "id": "p_carsq3_2_q4"
        },
        {
          "q": "Theorists have long proposed alternate accounts of the functions or effects of violent fantasies. The central point of the passage would be most consistent with which of the following theories?",
          "choices": [
            "The normative: mock battles symbolically affirm important social values.",
            "The mimetic: in fantasy violence, children represent events that actually occur in the real world.",
            "The cathartic: through vicarious fantasies, children dissipate their impulses toward real violence.",
            "The social learning: from episodes of pretend violence, children learn to use force to solve real conflicts."
          ],
          "ans": 2,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe3-cars:71",
          "exp": "1. The author's mechanism: anger and frustration that people “discharge vicariously” (work off through a substitute).\n2. Working feelings off this way is catharsis.\n3. Social learning runs opposite: it is the critics' fear that play teaches real fighting.\n4. Normative values and mimetic copying are never the author's claims (out of scope).\n**Rule to reuse:** Translate the author's mechanism into the theory's name.",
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
      "passage": "The Taj Mahal at Agra, the tomb that the Mughal emperor Shah Jahan erected for his wife Mumtaz Mahal after her death in 1631, was in no sense a sudden invention; it was the culmination of a gradual evolution extending back generations. Its conception grew out of the garden tombs of Central Asia and of earlier Mughal rulers, above all the tomb of Humayun at Delhi, which had set a domed mausoleum on a broad platform at the center of a walled garden some sixty years before. The building is composed of only a handful of elements: a square block with its corners truncated, a lofty arched portal on each face, smaller arches positioned beside it, a bulbous dome elevated on a drum, and four slender towers at the corners of the platform. The underlying principle could hardly be simpler; it consists of little more than placing a dome on a cube and framing each face with arches. The history of the Mughal tomb is largely the story of how this modest vocabulary was refined.\n\nThe mausoleum stands on a high plinth of white marble at the far end of the garden, with the river behind it, so that it is silhouetted against open sky, and its inlaid ornament seems to emerge directly from the marble.\n\nOver the central chamber the architects raised two domes, one inside the other. This double shell served two purposes. The first was to correct an optical illusion. Seen from below, a single dome lofty enough to dominate the skyline would make the chamber appear constricted, like the bottom of a well. The lower inner dome keeps the interior in apparent proportion with the cenotaphs it shelters, while the outer one soars far above it. The second purpose was aesthetic: the swelling outer shell, crowned by its finial, provides the entire building with a buoyant silhouette.\n\nThe design does not adhere to strict mathematical regularity; instead it exhibits several deliberate deviations. A striking one is that the four towers are said to incline very slightly outward, away from the tomb, perhaps so that from the garden they appear perfectly vertical rather than seeming to tilt inward. Moreover, the bands of inlaid calligraphy that frame each great portal are viewed from a much greater distance at the top of the arch than at its base. If the letters were all identical in size, the upper ones would appear smaller. The calligrapher has therefore compensated for this distortion by enlarging the letters and increasing their spacing as the band ascends, so that the inscription appears uniform to a visitor standing below.\n\nFor sheer technical accomplishment, the work is extraordinary. The letters are cut from black stone and set into the white marble so precisely that the joints are virtually undetectable, and the flowers inlaid in colored stone along the walls exhibit comparable precision. If that were all, however, the tomb would be simply a triumph of craftsmanship. It transcends technical execution and becomes art because of the care devoted both to the composition as a whole and to the minutest details of each panel. A sense of perfect balance among the elements is plainly the impression its designers intended. Yet the building achieves that balance through adjustments rather than through mechanical uniformity. Its correctness is psychological, not mathematical: subtle deviations are introduced to accommodate the aberrations of human vision. The tomb was thus constructed on a subjective basis, and, paradoxically, only by that means could it appear objectively regular.",
      "questions": [
        {
          "q": "The discussion of the inscriptions at the tops of the portals (paragraph 4) best supports the passage assertion that:",
          "choices": [
            "Mughal architecture was largely concerned with refining a modest vocabulary of elements.",
            "the tomb's architects strove for a sense of balance among its elements.",
            "the principle behind the tomb's design was extremely simple.",
            "the conception of the tomb was basically that of earlier garden tombs."
          ],
          "ans": 1,
          "cat": "RWT",
          "skill": "Reasoning Within the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe3-cars:72",
          "exp": "1. Ask what the detail is for: the letters grow larger “so that the inscription appears uniform to a visitor standing below.”\n2. The claim that names that aim: “A sense of perfect balance among the elements is plainly the impression its designers intended.”\n3. Refining a modest vocabulary (a small set of parts) and the simple principle are true in the passage, but the inscription fix is about appearance, not about the parts (true but not responsive).\n4. Earlier garden tombs concern the building's origins, not the inscriptions.\n**Rule to reuse:** Ask what the detail is for, then find the claim that names that aim.",
          "id": "p_carsq3_3_q1"
        },
        {
          "q": "Suppose that the chamber beneath a single lofty dome appeared well proportioned when seen from below. This finding would most strongly challenge the passage's assertion that the double dome:",
          "choices": [
            "consists of one shell enclosed within another.",
            "corrects an optical illusion.",
            "provides a buoyant silhouette.",
            "is aesthetically pleasing."
          ],
          "ans": 1,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe3-cars:73",
          "exp": "1. The passage's problem: a single tall dome “would make the chamber appear constricted” (too narrow). The double dome fixes that.\n2. If a single tall dome caused no such problem, the claimed fix loses its point.\n3. The silhouette and the aesthetic appeal are separate purposes; they do not depend on the chamber problem (true but not responsive).\n4. One shell inside another is a description of the structure, which the new fact leaves untouched.\n**Rule to reuse:** Remove the problem, and the claimed fix loses its point.",
          "id": "p_carsq3_3_q2"
        },
        {
          "q": "According to the passage, letters at the top of a portal that are the same size as the letters at its base most likely appear smaller because the upper letters:",
          "choices": [
            "seem to incline slightly outward.",
            "are spaced more widely than the letters below them.",
            "are cut from darker stone than the letters below them.",
            "are viewed from a greater distance than the letters below them."
          ],
          "ans": 3,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "E",
          "twin": "pe3-cars:74",
          "exp": "1. Keep cause and fix apart. The cause: the band is “viewed from a much greater distance at the top of the arch than at its base.”\n2. Wider spacing is the trap: it is in the same sentence, but it is the fix, not the cause.\n3. Leaning belongs to the towers, not the letters (out of scope).\n4. Darker stone is never said; all the letters are “cut from black stone.”\n**Rule to reuse:** Keep causes and fixes apart; the question asks for the cause.",
          "id": "p_carsq3_3_q3"
        },
        {
          "q": "What effect would it have on assertions made in the passage if it were confirmed that Mughal architects did not deliberately strive for strict mathematical regularity in their designs?",
          "choices": [
            "It would challenge the assertion that the tomb's design is psychologically correct.",
            "It would challenge the assertion that the tomb was skillfully designed.",
            "It would support the assertion that the tomb's double dome is aesthetically pleasing.",
            "It would support the assertion that the tomb was constructed on a subjective basis."
          ],
          "ans": 3,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe3-cars:75",
          "exp": "1. Check agree or conflict: the passage says the design's correctness is “psychological, not mathematical” (it looks right to the eye), and that it was constructed “on a subjective basis.”\n2. Architects not aiming at strict regularity agrees with that claim, so it supports it.\n3. Challenging psychological correctness or skill runs opposite: the passage calls the adjustments skillful and right to the eye.\n4. The double dome's beauty is unrelated to mathematical regularity (out of scope).\n**Rule to reuse:** Check whether new info agrees or conflicts before picking support or challenge.",
          "id": "p_carsq3_3_q4"
        },
        {
          "q": "Given the information in the passage, the tomb's inlaid ornament most likely “seems to emerge directly from” the marble (paragraph 2) because:",
          "choices": [
            "craftsmanship gave the tomb an appearance of seamless construction.",
            "mathematical regularity gave the tomb an appearance of balance and harmony.",
            "inclined towers gave the tomb an appearance of verticality.",
            "the double dome gave the tomb an appearance of buoyancy."
          ],
          "ans": 0,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe3-cars:76",
          "exp": "1. Link the effect to the matching cause: the stone is set “so precisely that the joints are virtually undetectable.” No visible joint makes the ornament look part of the marble.\n2. Mathematical regularity runs opposite: the passage says the design departs from it.\n3. Inclined towers and the double dome are real causes, but of verticality and buoyancy, not of the seamless look (true but not responsive).\n**Rule to reuse:** Link a described effect to the passage cause that matches it.",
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
      "passage": "In 2004, nearly a decade after deaths from AIDS in the United States reached their peak, The Meridian Book of American Poetry 1975–2000 was published. It purported to collect the finest poems written in the country during the last quarter of the century. The editor was the critic Gerald Ashby. He chose to exclude all poetry of the epidemic. In his introduction, Ashby was perfectly open about his decision to proscribe the poets of the plague years. He had an aversion to one kind of poem from that period: “Poems that once enjoyed considerable acclaim, spoken from the sickroom, made the hospital ward their exclusive territory. I have omitted them because illness passively endured is no proper subject for art. If such seasons must come, we do best to forget their pain as we forget a fever, recalling only the morning it broke.”\n\nWith a condescending wave of the hand, Ashby dismisses Thom Gunn, Mark Doty, Paul Monette, and the many others who attempted to render those years in verse. Still, in fairness, we may try to understand why Ashby found the poetry of the epidemic so difficult to accommodate. He was a captive of his generation and of his own taste. Nothing like this poetry had existed before. No American generation of poets had watched so many of its own members die so young. The poets he so peevishly rejected are now ranked among the essential voices of their era. His theory that certain subjects are appropriate to poetry and others are not now seems affected. But Ashby could not appreciate what they offered; his contemporaries were equally unprepared. Sickness had long been a subject for poets, but no one had treated it like this.\n\nEarlier American poets, when they addressed mortal illness at all, tended to render it exotic or to keep it remote through allegory and myth. Disease had all the conviction of an emblem carved on a tomb. There were two notable exceptions: Walt Whitman and William Carlos Williams. Whitman, nursing wounded soldiers in the hospitals of Washington, recorded their injuries honestly and with tenderness. Williams, a physician, wrote candidly of his patients' deteriorating bodies, and the poems inspired by his rounds remain among his most impressive.\n\nThe polished workshop lyric that flourished just before the epidemic likewise favored the private epiphany, counterbalanced by nostalgic portraits of suburban childhood. On first inspection, then, the poets who confronted the epidemic seemed ill-equipped to describe it. No tradition sustained them, and few worthwhile models existed. Initially, many relied on the conventional elegy and its familiar consolations. Gradually the genuinely original among them invented their own idioms.\n\nIn the version of literary history accepted in many surveys until quite recently, the poems of the epidemic were a footnote, documents of a crisis rather than enduring literature. That version now looks like the pernicious fiction it was. Gunn, Doty, and Monette are at last receiving serious recognition. So are the numerous lesser-known poets who tried in those years to articulate the inexpressible and to witness the unendurable. Ashby could hardly have been more mistaken. No one needs a plague; yet when one arrives, it is the obligation of poets to ensure that we never “forget their pain as we forget a fever, recalling only the morning it broke.”",
      "questions": [
        {
          "q": "The main point of the passage is that:",
          "choices": [
            "poetry dealing with illness belongs in a class apart from all other poetry.",
            "American poetry prior to the 1980s depicted mortal illness as exotic.",
            "Ashby was wrong to dismiss the works of the poets of the epidemic.",
            "every poet has a duty to portray the sufferings of illness."
          ],
          "ans": 2,
          "cat": "CMP",
          "skill": "Foundations of Comprehension",
          "subj": "cars",
          "diff": "E",
          "twin": "pe3-cars:77",
          "exp": "1. The details serve one verdict: “Ashby could hardly have been more mistaken.”\n2. Poetry of illness being a lesser class is Ashby's view, which the author rejects (a view the author reports but doesn't hold).\n3. Earlier poets making illness exotic is a detail of paragraph 3, not the main point (true but not responsive).\n4. “Every poet” is too extreme: the ending speaks of poets when a plague “arrives,” not of every poet always.\n**Rule to reuse:** The main point is the verdict the details serve.",
          "id": "p_carsq3_4_q1"
        },
        {
          "q": "The passage implies that Ashby would most likely have agreed with which of the following statements about American poetry?",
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
          "exp": "1. Use what Ashby did: he edited a book that “purported” (claimed) “to collect the finest poems” of 1975–2000. He must think that period produced much fine poetry.\n2. The epidemic poetry choice is the opposite of his view; he excluded it.\n3. Earlier poetry and Whitman and Williams are never things Ashby speaks about (out of scope).\n**Rule to reuse:** For “would agree,” use what the person actually said or did.",
          "id": "p_carsq3_4_q2"
        },
        {
          "q": "If a contemporary literary critic shared Ashby's opinion about the poetry of the epidemic, the author of the passage suggests, that critic's view would probably be:",
          "choices": [
            "welcomed as a voice of reason by most readers of poetry.",
            "influential in directing attention to the poetry of later epidemics.",
            "taken into account when poems are selected for the Meridian anthology's next edition.",
            "dismissed by most devotees of contemporary poetry."
          ],
          "ans": 3,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe3-cars:79",
          "exp": "1. The present consensus the author reports: the poets Ashby excluded “are now ranked among the essential voices,” and his view “now seems affected” (put on, artificial).\n2. A critic who repeated his view today would be dismissed.\n3. Welcomed as reason and influential run opposite to that consensus.\n4. A future anthology edition is never discussed (out of scope); the passage says only that the view is now rejected.\n**Rule to reuse:** Apply the present consensus the author reports to the new case.",
          "id": "p_carsq3_4_q3"
        },
        {
          "q": "The author of the passage quotes Ashby's introduction a second time (final paragraph) in order to:",
          "choices": [
            "illustrate Ashby's evocative use of imagery.",
            "show that on some minor points they are in agreement.",
            "acknowledge that Ashby's attitude was understandable in the context of the period.",
            "contradict Ashby's characterization of the relationship between poetry and illness."
          ],
          "ans": 3,
          "cat": "RWT",
          "skill": "Reasoning Within the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe3-cars:80",
          "exp": "1. When a quote returns, ask whether it is used for or against its source. Ashby said we should forget the pain; the author says poets must “ensure that we never” forget it.\n2. The quote is turned against him.\n3. Understanding his attitude is granted in paragraph 2, not with this quote (true but not responsive).\n4. Admiring his imagery and agreeing with him are not the point; the author reverses his words (opposite).\n**Rule to reuse:** When a quote returns, check whether it is used for or against its source.",
          "id": "p_carsq3_4_q4"
        },
        {
          "q": "From the information presented, it is reasonable to conclude that the epidemic's poets were constrained in writing about their experiences because:",
          "choices": [
            "their caregiving obligations had prevented most of them from completing their education.",
            "the style of the poets who might have served as their models was inappropriate to the subject of illness.",
            "the poetic traditions that had preceded them were largely unknown to them.",
            "the style of the previous generation of poets intimidated them."
          ],
          "ans": 1,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe3-cars:81",
          "exp": "1. The cause the passage describes: the lyric before the epidemic “favored the private epiphany” and childhood, so “few worthwhile models existed.”\n2. The available models wrote in a style unfit for illness.\n3. Intimidated is the trap: the old style was unhelpful, not frightening.\n4. Lost schooling is never mentioned (out of scope); knowing little of tradition runs opposite, since they “relied on the conventional elegy.”\n**Rule to reuse:** Pick the cause the passage actually describes, not a plausible extra.",
          "id": "p_carsq3_4_q5"
        },
        {
          "q": "The passage suggests that the poetry of Whitman and Williams was unusual at the time they wrote because it:",
          "choices": [
            "recounted individual acts of heroism.",
            "contained moving elegies to the dead.",
            "celebrated the glories of contemporary medicine.",
            "depicted the physical degradation of illness."
          ],
          "ans": 3,
          "cat": "CMP",
          "skill": "Foundations of Comprehension",
          "subj": "cars",
          "diff": "E",
          "twin": "pe3-cars:82",
          "exp": "1. Find how the exceptions differ from the norm. The norm: poets “tended to render it exotic” or kept it at a distance.\n2. The exceptions: Whitman “recorded their injuries honestly,” and Williams “wrote candidly of his patients' deteriorating bodies.” They showed what illness does to the body.\n3. Heroism and elegies are never said of them (out of scope).\n4. Contemporary medicine names their field, but nothing in the passage says they praised it (out of scope).\n**Rule to reuse:** For “unusual because,” find how the exception differs from the norm.",
          "id": "p_carsq3_4_q6"
        },
        {
          "q": "Literary historians, the passage suggests, changed their assumption that the poems of the epidemic were “a footnote” (final paragraph) because of:",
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
          "exp": "1. Read the clause attached to the change: the old version “now looks like the pernicious fiction it was” (pernicious = harmful) as “Gunn, Doty, and Monette are at last receiving serious recognition.”\n2. The change came from reevaluating those poets.\n3. Whitman and Williams are praised, but as earlier exceptions, not as the cause of the change.\n4. Postmodernism is never mentioned (out of scope); Ashby's anthology supported the old view (opposite).\n**Rule to reuse:** For “because of,” read the clause attached to the change.",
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
      "passage": "How a firm's ownership influences the job rewards of its workers is a complicated question. Still, most researchers seem to accept that people employed by foreign-owned firms receive higher earnings, more generous fringe benefits, and better prospects of promotion than people employed by domestic firms, while enjoying less of one other reward: autonomy. The reasons for these disparities are far more disputed, and several explanations have been proposed.\n\nProduct markets offer one explanation. Many economists believe that foreign-owned firms are disproportionately found in industries dominated by a handful of large producers. Firms in such concentrated industries usually possess greater market power, and with it unusually high profits. That profitability may be what allows foreign-owned firms to surpass domestic ones in wages and benefits.\n\nLabor markets offer a second. A shortage of qualified labor compels employers to increase wages and benefits in order to attract applicants. Foreign-owned firms may be both more able and more motivated to do so than domestic firms, chiefly because, as newcomers, they must fill numerous positions simultaneously. A shortage may also induce employers to retain valued personnel through promotions, again an area in which foreign-owned firms may have the advantage. A different labor-market account assumes that domestic firms are more often located in small communities, where their workers have fewer opportunities for alternative employment than workers at foreign-owned plants in metropolitan areas.\n\nA third explanation concerns organizational structure. Foreign-owned firms typically belong to large corporate groups and consequently exhibit greater complexity and differentiation, both horizontal and vertical, than domestic firms. Differentiation is thought to create more opportunities for advancement, simply because there are more positions to occupy. Complexity also encourages specialization, and specialized workers are interdependent: each person's activities must be coordinated with everyone else's, which restricts individual autonomy. Foreign-owned firms must also answer to distant headquarters, whose reporting requirements encourage formal rules and procedures that further diminish employee autonomy.\n\nA fourth explanation involves job characteristics. Highly skilled, well-qualified workers usually earn more than others and may also be entrusted with greater autonomy. Positions in foreign-owned firms are more likely to demand such skills, both because of the specialization just described and because these firms invest more in training. They may also recruit better-qualified people to economize on supervision. Alternatively, insofar as monitoring is more difficult in foreign-owned firms and high wages are the reward for high-quality work, these firms may pay more than domestic firms because they cannot accurately evaluate their employees' performance. That same difficulty could equally account for employees having greater autonomy.\n\nThe fifth explanation is unionization. Foreign-owned firms may be unionized more frequently than domestic firms, which would account for superior wages and benefits. Alternatively, nonunionized foreign-owned firms may compensate their employees generously precisely in order to discourage unionization.",
      "questions": [
        {
          "q": "The passage authors' central concern appears to be to:",
          "choices": [
            "explore various factors to which the relationship between a firm's ownership and job rewards might be attributed.",
            "present evidence supporting the claim that employees of foreign-owned firms have higher earnings than those of domestic firms.",
            "advocate that employees of domestic firms be granted greater equity with regard to job rewards.",
            "explain why a firm's ownership directly affects job rewards."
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
          "q": "Paragraph 5's discussion of job characteristics seems to contradict the earlier claim that:",
          "choices": [
            "foreign-owned firms have more differentiation than do domestic firms.",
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
          "exp": "1. Paragraph 5 says skilled workers “may also be entrusted with greater autonomy,” and monitoring trouble could explain “employees having greater autonomy.”\n2. The earlier claim it clashes with: foreign-owned employees enjoy “less” autonomy (paragraph 1).\n3. More autonomy is the trap: it matches paragraph 5's own words, but it is not the earlier claim being contradicted.\n4. Differentiation (more divisions and levels) and filling jobs are not contradicted by paragraph 5 (out of scope).\n**Rule to reuse:** For “contradicts the earlier claim,” pick the earlier claim, not the new one.",
          "id": "p_carsq3_5_q2"
        },
        {
          "q": "The authors intend to suggest in paragraph 5 [from “Alternatively, insofar as” to “their employees' performance”] that foreign-owned firms:",
          "choices": [
            "overestimate the quality of their employees' performance.",
            "underestimate the quality of their employees' performance.",
            "rely on independent consultants to estimate how well their employees perform.",
            "will pay high fees if they can thereby obtain an accurate estimate of how well their employees perform."
          ],
          "ans": 0,
          "cat": "RWT",
          "skill": "Reasoning Within the Text",
          "subj": "cars",
          "diff": "D",
          "twin": "pe3-cars:86",
          "exp": "1. Trace the effect back: “high wages are the reward for high-quality work,” and these firms pay more “because they cannot accurately evaluate their employees' performance.”\n2. Paying more than the work is worth means they rate their workers too high.\n3. Underestimate is the trap: “cannot accurately evaluate” could go either way, but higher pay points to overrating.\n4. Consultants and paying for accurate estimates are never mentioned (out of scope).\n**Rule to reuse:** Trace the stated effect back to the direction of the cause.",
          "id": "p_carsq3_5_q3"
        },
        {
          "q": "According to paragraph 4, greater complexity and differentiation lead foreign-owned firms to offer more opportunities for promotion and less autonomy than domestic firms. Which of the following findings would most weaken this claim?",
          "choices": [
            "People already working within foreign-owned firms fill most of those firms' job openings.",
            "The more complex a firm, the more difficult coordination among employees becomes.",
            "Employee autonomy at domestic firms is constrained by informal monitoring.",
            "Most differentiation is horizontal and creates jobs that share the same skill and status level."
          ],
          "ans": 3,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "D",
          "twin": "pe3-cars:87",
          "exp": "1. Find the hidden step: more differentiation (more separate divisions and levels) means more chances to rise, which assumes it adds rungs to a ladder.\n2. If most of it is horizontal (side by side, at the same level), it adds no rungs, and the step breaks.\n3. Filling openings from inside fits the promotion claim, and harder coordination fits the autonomy claim; both support it.\n4. Informal monitoring at domestic firms touches autonomy, but not the link to complexity (true but not responsive).\n**Rule to reuse:** Find the hidden step, then the finding that breaks it.",
          "id": "p_carsq3_5_q4"
        },
        {
          "q": "Applying the firm–employee autonomy discussion in the passage to a team–athlete situation, which of the following athletes is most likely to have the LEAST autonomy?",
          "choices": [
            "One whose coaches do not monitor off-season activities",
            "One whose team establishes formal rules of behavior",
            "One who receives a high annual salary",
            "One who plays in a small community"
          ],
          "ans": 1,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe3-cars:88",
          "exp": "1. The passage's cause of low autonomy: “formal rules and procedures that further diminish employee autonomy.”\n2. In the new setting, a team's formal rules of behavior play that role.\n3. Small community is the trap: it sounds confining, but in the passage small communities go with domestic firms, which have more autonomy.\n4. Unmonitored activities point to more autonomy (opposite), and a salary is pay, not control (out of scope).\n**Rule to reuse:** Translate the passage's cause into the new setting, then match.",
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
      "passage": "The cheetahs inhabit the short-grass plains of the Serengeti. Observed for months by field biologists from a wildlife institute in Tanzania, the mothers hunted in plain view, and they did something remarkable: they brought live prey back to their cubs. Time after time, a mother ran down a young gazelle, transported it alive to the waiting cubs, and released it in front of them, then watched as the cubs pursued it and fumbled. If the gazelle broke away, the mother sprinted after it, knocked it down, and set it before the cubs once more. The researchers said the patience with which mothers orchestrated these lessons, gradually transforming clumsy cubs into proficient hunters, made the cheetah one of the clearest examples of a wild mammal exhibiting teaching behavior.\n\n“In animal behavior research, we call an animal a teacher if it modifies its conduct when a naive individual is present, incurs a cost in doing so, and as a result accelerates that individual's learning beyond what it would otherwise achieve,” said the team's leader, whose account of the cheetah mothers has rekindled debate over what constitutes learning and teaching among animals.\n\nThe team maintains that its months of observation proved the mothers were teaching. A mother who killed a gazelle immediately could feed her family within minutes; releasing it alive for the cubs cost her energy, time, and sometimes the meal itself, when the prey escaped permanently. Killing the gazelle and letting the cubs watch would have been far more secure. The mothers persisted with the exercise, according to the team, presumably because a cub that only watches never learns on its own to subdue a twisting, kicking animal.\n\nAccording to the team, the mothers employed pedagogical techniques that accomplished human teachers have long favored. The lessons were graduated and adaptive, and their pace was determined by the cubs. The youngest cubs were given prey that was already dead; older cubs received small, injured prey; the oldest were left to pursue healthy animals. If the cubs were failing, the mother intervened again. If they were succeeding, she exercised restraint.\n\nScientists disagree, however, about whether the cubs are acquiring a skill or merely receiving information. The psychologist Helen Varga argues that the communication of information is commonplace among animals. She notes that vervet monkeys give distinct alarm calls for leopards, eagles, and snakes. Calling is dangerous, since it can attract the predator's attention to the caller. But it allows the rest of the troop to take the appropriate evasive action.\n\n“Is that teaching?” Varga asks. “The caller bears a cost. The others gain a benefit, along with knowledge of the predator's location that they would not otherwise have possessed. Signals like these are found throughout nature, yet nobody describes them as instruction, although information has obviously been transferred, because nothing suggests the caller has any conception of what another animal knows.”\n\nVarga insists that genuine teaching requires some awareness on the teacher's part that the pupil is ignorant. Whether the cheetah mothers actually perceive their cubs' inexperience, or are merely following an instinctive routine triggered by the cubs' increasing size and changing behavior, remains undetermined, and perhaps it always will.",
      "questions": [
        {
          "q": "Assume that the second paragraph's description of teaching behavior applied to human beings as well as to the animal world. By the criteria the research team adopts, which of the following scenarios would qualify as teaching behavior?",
          "choices": [
            "A toddler complains that the cold hurts his ears, and the teacher takes off her hat and shows the child how to put it on.",
            "A toddler says she is thirsty, and the teacher shows her how to open her water bottle.",
            "A child incorrectly counts a set of blocks, and the teacher corrects her by counting the blocks properly beside her.",
            "While a teacher points to classroom objects whose names are neuter nouns in German, a student of that language watches."
          ],
          "ans": 0,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe3-cars:90",
          "exp": "1. Test every part of the definition: behavior changed for a naive individual, “incurs a cost” (pays a price), and faster learning.\n2. The teacher gives up her own hat, so she is cold: that is the cost. She also shows the child how to wear it.\n3. The water bottle and the counting both help a learner, but the teacher pays no cost (missing a part).\n4. Pointing at objects pays no cost either, and nothing shows a change made for this student.\n**Rule to reuse:** Test every part of a definition; the cost part is usually the one missing.",
          "id": "p_carsq4_1_q1"
        },
        {
          "q": "If one assumes that the cheetahs are exhibiting teaching behavior, as the research team maintained, the type of prey a mother offers would likely be influenced by:",
          "choices": [
            "her sense of urgency.",
            "her capacity for hunting.",
            "her estimate of the experience her cubs need to learn something new.",
            "the relative success of other mothers performing the same task."
          ],
          "ans": 2,
          "cat": "CMP",
          "skill": "Foundations of Comprehension",
          "subj": "cars",
          "diff": "M",
          "twin": "pe3-cars:91",
          "exp": "1. Assume the team's view and follow it: the lessons are “graduated and adaptive,” with “their pace . . . determined by the cubs.”\n2. Dead prey for the youngest, injured prey for older cubs, healthy prey for the oldest: the prey tracks what the cubs can handle.\n3. Sense of urgency is the trap: a quick kill would feed the family sooner, but the type of prey follows the cubs.\n4. Her capacity for hunting and other mothers' success are never linked to the type of prey (out of scope).\n**Rule to reuse:** Assume the stated view, then follow its logic.",
          "id": "p_carsq4_1_q2"
        },
        {
          "q": "The passage allows a comparison between how fast a mother could kill a gazelle and how long she takes when paired with her cubs. This comparison is LEAST reliable as an index of how much:",
          "choices": [
            "restraint is exercised by the mother.",
            "help the cubs appear to need.",
            "effort the task being performed should take.",
            "effort is made to orient and instruct the cubs."
          ],
          "ans": 2,
          "cat": "RWT",
          "skill": "Reasoning Within the Text",
          "subj": "cars",
          "diff": "D",
          "twin": "pe3-cars:92",
          "exp": "1. The comparison measures the extra time a mother spends beyond a quick kill. Find what it does not measure.\n2. How much effort the task itself should take is not shown: the extra time comes from the lesson, not from the task.\n3. Restraint and teaching effort are what the extra time does show; the mother holds back from killing and guides the cubs.\n4. The help cubs need is tracked too, since she intervenes when they fail and shows restraint when they succeed.\n**Rule to reuse:** For LEAST reliable index, find what the evidence does not measure.",
          "id": "p_carsq4_1_q3"
        },
        {
          "q": "Varga's distinction between learning and information is likely to lend support to the educational ideas of which one of the following groups of people?",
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
          "q": "If threats to survival are regarded as catalysts for animal responses, it would be consistent with Varga's views in the passage to call those responses:",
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
          "exp": "1. Varga's own description: alarm calls happen although “nothing suggests the caller has any conception of what another animal knows,” so no thought about others is needed.\n2. A response without understanding, set off by danger, is automatic.\n3. Acquired is the trap: the troop gains knowledge, but the caller's response is not learned.\n4. Aggressive runs opposite: the troop flees. Unique runs opposite too: such signals “are found throughout nature.”\n**Rule to reuse:** Match the one-word choice to the speaker's own description.",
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
      "passage": "The exhibition Edith Calder: Iron and Ink demonstrated once again why so many people rank Calder among the preeminent American printmakers of the twentieth century. Although they keep accumulating fresh layers of historical significance, her etchings of the city, many of them drawn directly onto copper plates on the street corners of lower Manhattan in the 1930s and 1940s, retain all of their kinetic immediacy; the finest of her prints of pigeons and stray dogs offer dry, incisive commentaries on human vanity; her views of the elevated railway take up where John Sloan and Reginald Marsh left off and proceed in an unpredictable direction; and in recording public events of every variety, from parades to rent strikes to subway openings, Calder contributed substantially to the visual record of the city in those decades. With her fondness for tilted perspectives and congested margins, Calder made prints that at first impressed many viewers as careless in their composition. Today, however, we can recognize the subtlety and unexpectedness of her arrangements and the complex equilibrium she frequently establishes between incident and pattern.\n\nThe curator, Simon Pryce, organized the exhibition around a neglected aspect of Calder's output: her trial proofs. Calder pulled these provisional impressions from plates still in progress, beginning in the mid-1930s and continuing until the late 1940s, when she stopped drawing her plates outdoors. She never explained why she abandoned working in the street, but the weight of the copper and the difficulty of keeping a varnished plate clean amid the city's grime may have influenced her.\n\nPryce was particularly attracted to the proofs Calder pulled from her plates of the elevated trains at night, and he selected fourteen of them for the exhibition. In each, the illuminated windows of the cars race across a dark ground, often intersected by smudged, quasi-abstract girders. One startling, asymmetrical proof depicts a single window that seems to float free of its train into the blackness.\n\nThis modest selection left one eager to see more of the proofs. Yet it was the proofs that provoked some of the most contentious disputes among curators. Anne Pruett objected to exhibiting them in any form, because Calder had never approved them. The finished editions in the estate had been selected by Calder from among her proofs for printing in full, Pruett observed, but the trial proofs had been subjected to no such process. Pruett maintained that the estate's thousands of trial proofs and abandoned plates should be reserved for scholars alone, never reproduced or put on view.\n\nPryce replied that strict obedience to the profession's conventions would leave the estate's “best-kept secrets” buried permanently. He also observed that Calder bequeathed her plates, proofs, and sketchbooks to a library in Boston without restrictions, an indication, he said, that she expected them to be exhibited and reproduced. Had Calder wished the proofs to remain hidden, Pryce contended, she could easily have destroyed them. Indeed, others noted, some printmakers have attempted to control their reputations by canceling their plates and burning their trial impressions. Others emphasized how substantially posthumous discoveries have enriched our understanding of artists. One curator extended the argument further still: artists, she said, are seldom the most reliable judges of their own work, and she recalled Franz Kafka's request that his friend Max Brod destroy his manuscripts, and Brod's refusal to do so, to the enduring benefit of literature.",
      "questions": [
        {
          "q": "When the author applies the term kinetic immediacy to Calder's etchings (first paragraph), the reference is most likely to the etchings':",
          "choices": [
            "ability to capture the city's hustle and bustle.",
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
          "exp": "1. Read the phrase the term describes: etchings drawn “on the street corners of lower Manhattan” that still feel immediate. “Kinetic” means full of motion.\n2. So the term points to the rush and movement of the city.\n3. Historical details is the trap: the same sentence mentions history, but “Although” sets it against the term.\n4. Animal scenes and composition are separate items later in the sentence (true but not responsive).\n**Rule to reuse:** Read the phrase the term describes, not the clause it is contrasted with.",
          "id": "p_carsq4_2_q1"
        },
        {
          "q": "Acceptance of Anne Pruett's arguments against the presentation of Calder's trial proofs and abandoned plates (paragraph 4) would NOT have which of the following as a logical outcome?",
          "choices": [
            "Less of Calder's work would be seen by the general public.",
            "Critical opinion of Calder's abilities would be lacking in some areas.",
            "Calder's trial proofs would be forgotten by all but specialist scholars.",
            "Calder's recognition as one of the U.S.'s great printmakers would be lessened."
          ],
          "ans": 3,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe3-cars:96",
          "exp": "1. Pruett's rule: the proofs are “reserved for scholars alone, never reproduced or put on view.”\n2. That follows for less public viewing, gaps in critical opinion, and proofs known only to scholars.\n3. Lessened recognition does not follow: her fame rests on the finished etchings, which stay on view.\n4. Forgotten by all but scholars sounds extreme, but it is exactly what scholars-only means.\n**Rule to reuse:** For NOT questions, the answer is the one outcome that doesn't follow.",
          "id": "p_carsq4_2_q2"
        },
        {
          "q": "Someone who agreed with Pryce's defense of his choice to show the trial proofs would be most likely to also approve of:",
          "choices": [
            "exhibiting works that an artist had donated to a library for scholarly purposes only.",
            "examining the rest of Calder's trial proofs and selecting some for display.",
            "requiring artists who donate works to a library to state clearly their intentions for display and publication.",
            "organizing an exhibition that included all of Calder's work whether previously shown and published or not."
          ],
          "ans": 1,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "D",
          "twin": "pe3-cars:97",
          "exp": "1. Pryce's reasons: the bequest came “without restrictions,” and the hidden proofs are worth revealing. His limit: he “selected fourteen.”\n2. Looking through the rest and choosing some fits both his reasons and his limit.\n3. Showing all her work pushes his view too far; he chose a few.\n4. Overriding a scholars-only gift runs opposite to his point about an unrestricted bequest; requiring statements of intent is a new rule he never proposes (out of scope).\n**Rule to reuse:** An extension must fit the view's reasons and its limits.",
          "id": "p_carsq4_2_q3"
        },
        {
          "q": "When one curator cited Max Brod's refusal to destroy Franz Kafka's manuscripts (final sentence), the curator was most likely implying that:",
          "choices": [
            "the greater public and artistic good sometimes outweighs the individual rights of an artist.",
            "the destruction of an artist's work is never warranted.",
            "destroying a work of art once it has been created is almost a crime against humanity.",
            "great artists must be prevented from concealing their works, which they will always attempt to do."
          ],
          "ans": 0,
          "cat": "RWT",
          "skill": "Reasoning Within the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe3-cars:98",
          "exp": "1. The curator says artists are “seldom the most reliable judges of their own work,” then gives a case where ignoring Kafka's wish helped literature.\n2. So an artist's rights can sometimes give way to the larger good.\n3. “Never warranted” sounds like the moral, but “seldom” leaves room for exceptions (too extreme).\n4. A crime against humanity and “always attempt” are far stronger than the example supports (too extreme).\n**Rule to reuse:** Cut choices with “never” or “always” when the passage hedges.",
          "id": "p_carsq4_2_q4"
        },
        {
          "q": "In describing Calder's work with terms such as subtlety, unexpectedness, and complex, the author seems to be implying that:",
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
          "exp": "1. Read the words against what viewers first thought: her prints “at first impressed many viewers as careless.” Only today can we “recognize the subtlety.”\n2. Her skill was there but took time to see.\n3. Only experts is too extreme: “we” can see it now.\n4. Fame and doing too much are never discussed (out of scope).\n**Rule to reuse:** Read descriptive words against what viewers first thought.",
          "id": "p_carsq4_2_q5"
        },
        {
          "q": "If it were established with certainty that Calder did, as the author suggests, stop drawing her plates outdoors because of “the weight of the copper and the difficulty of keeping a varnished plate clean amid the city's grime” (paragraph 2), which of the following arguments would this information best support?",
          "choices": [
            "Calder would have liked to have her trial proofs printed in full once the technology made this feasible.",
            "Calder felt that drawing plates outdoors was stylistically inferior to working in the studio.",
            "The trial proofs should be viewed as finished products and not reproduced.",
            "Calder would have returned to drawing her plates outdoors once the technology improved."
          ],
          "ans": 3,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe3-cars:100",
          "exp": "1. The cause was practical: heavy copper and dirty varnish. Remove that cause, and the behavior should come back.\n2. Better technology (lighter, cleaner plates) would let her return to working outdoors.\n3. Printing the proofs in full mentions technology, but the problem was drawing outdoors, not printing (true but not responsive).\n4. Style and the proofs' status have nothing to do with a practical cause (out of scope).\n**Rule to reuse:** If a cause is removed, predict the behavior resumes.",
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
      "passage": "Consumers at one of the largest supermarket chains in the Netherlands will soon find the FairBloom label on every bunch of cut flowers in the store, the chain announced recently. It is also expanding its purchases of potted plants from FairBloom-certified farms. The announcement was timed to coincide with “Bloom Fair Week,” an annual promotion of FairBloom products.\n\nTo obtain FairBloom certification, a trader must give growers a price sufficient to cover sustainable cultivation and to provide a living income. FairBloom roses, for instance, carry a minimum price of 22 cents a stem, regardless of how far the auction price falls. Small growers must join cooperatives or comparable associations governed by democratic vote. Large farms and packing facilities can use the label provided they pay workers decent wages; satisfy health, safety, and environmental standards, including restrictions on pesticides; permit workers to form unions or other associations; supply protective clothing to anyone handling chemicals; and employ no children and no forced labor.\n\nFairBloom has its critics. Victor Lindahl, director of the Center for Trade Freedom in Brussels, dismisses the FairBloom campaign as “a well-meaning dead end.” He argues, not without justification, that flower prices declined not because of profiteering by multinational wholesalers but because enormous greenhouse operations proliferated in a few countries. Cheaper air freight and refrigerated shipping, meanwhile, opened European markets to distant growers.\n\nIf we want to assist small growers, in Lindahl's view, we should encourage them either to leave floriculture for more profitable occupations (here he is right to identify wealthy countries' tariffs and agricultural subsidies as obstacles that must be eliminated) or to move toward costlier, higher-value products, such as rare varieties sold directly to florists.\n\nBut FairBloom arguably accomplishes precisely what Lindahl prescribes: it moves growers toward a premium product that commands a better price. Free-market economists raise no objection when corporations openly exploit vanity to promote their merchandise. When brides pay $400 for a bouquet because a celebrated designer arranged it, no economist protests that the market has been distorted. Why complain, then, when consumers decide to pay $18 for a dozen roses they know were cultivated with minimal pesticides by workers who can now afford to educate their children?\n\nThe economists' response might be that anyone eager to educate growers' children should purchase a conventional dozen for $14 and donate the $4 difference to an aid agency that finances schooling in agricultural villages.\n\nFairBloom, however, has advantages of its own. Growers know they must deliver flowers that consumers want, valued both for freshness and for the manner of their cultivation. When the flowers sell well, growers can be proud of producing something in demand in faraway cities. From their standpoint, a premium earned for a FairBloom crop is preferable to a charitable gift that would arrive whatever they did and however inferior their flowers were.\n\nA consumer who pays a premium for the FairBloom label is hardly more “anti-market” than one who pays extra for a prestigious brand. The FairBloom purchase also reflects better ethical priorities. FairBloom is no government subsidy. Its success depends on consumer demand, not on political lobbying. Fortunately, that demand is increasing rapidly in the Netherlands and across much of Europe. With luck, consumers in the rest of the developed world will soon embrace the label just as enthusiastically.",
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
          "q": "All of the following are taken into account by FairBloom certification procedures, according to the passage, EXCEPT:",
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
          "exp": "1. Check each item. Social justice: a “living income” and unions. Environmental responsibility: “restrictions on pesticides.” Ethical behavior: “no children and no forced labor.”\n2. Market value is ruled out: the minimum price holds “regardless of how far the auction price falls.”\n3. Environmental responsibility is easy to miss, but the pesticide restrictions are listed.\n**Rule to reuse:** For EXCEPT, the answer is the one item the passage rules out or omits.",
          "id": "p_carsq4_3_q2"
        },
        {
          "q": "If Victor Lindahl's information is correct, how reasonable is his claim that FairBloom is a “dead end” (paragraph 3)?",
          "choices": [
            "Not very reasonable, because his information concerns other countries, not the Netherlands",
            "Not very reasonable, because it suggests that he misunderstands the purpose of FairBloom",
            "Very reasonable, because without the support of multinationals, FairBloom is ineffective",
            "Very reasonable, because his information deals specifically with flowers"
          ],
          "ans": 1,
          "cat": "RWT",
          "skill": "Reasoning Within the Text",
          "subj": "cars",
          "diff": "D",
          "twin": "pe3-cars:103",
          "exp": "1. Grant his facts: prices fell because of big greenhouse farms and cheap freight, not profiteering (greedy pricing) by multinationals.\n2. The label does not depend on blaming multinationals; it moves growers to “a premium product,” as Lindahl himself advises. His facts do not reach his conclusion.\n3. Being about flowers is true, but it does not make his conclusion follow (true but not responsive).\n4. Other countries is beside the point, since the label works across markets; multinationals' support is never said to be needed (out of scope).\n**Rule to reuse:** True evidence can still fail to reach a broad conclusion.",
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
          "exp": "1. Concession words show partial agreement: he argues “not without justification,” and “he is right to identify” the trade barriers.\n2. So the author finds some merit in his comments.\n3. Internally consistent is the trap: the author turns his own advice against his conclusion.\n4. Inhumane and justifiably biased are far harsher or odder than anything the author says (out of scope).\n**Rule to reuse:** Concession words like “some” and “correctly” signal partial agreement.",
          "id": "p_carsq4_3_q4"
        },
        {
          "q": "Suppose that the import and export of shoes faced no trade barriers anywhere in the world. Which of the following does information in the passage suggest would most likely be the case?",
          "choices": [
            "FairBloom shoes would develop.",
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
          "exp": "1. The obstacle the passage names: tariffs and subsidies are “obstacles that must be eliminated” before poor producers can move into “more profitable occupations.”\n2. Remove the barriers, and the work they block becomes profitable.\n3. Better technology appears in the passage (cheaper freight), but not as a result of free trade (true but not responsive).\n4. FairBloom labels and designer goods are never linked to trade barriers (out of scope).\n**Rule to reuse:** Remove the obstacle the passage names and predict its effect.",
          "id": "p_carsq4_3_q5"
        },
        {
          "q": "Which of the following assumptions, if true, most supports the author's position on FairBloom?",
          "choices": [
            "It is difficult to monitor growers' compliance with labor standards.",
            "People will hesitate to pay $18 for a dozen roses.",
            "Many non-FairBloom farms provide a decent wage to their workers.",
            "Aid agencies fail to deliver much of the money they receive to its intended recipients."
          ],
          "ans": 3,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe3-cars:106",
          "exp": "1. The main objection: buy conventional roses and “donate the $4 difference to an aid agency.”\n2. If aid money often fails to arrive, that objection falls, and the label looks better.\n3. Hard monitoring and hesitant shoppers both hurt the label (opposite).\n4. Fair-paying non-FairBloom farms neither help nor hurt the label (true but not responsive).\n**Rule to reuse:** To support an argument, knock down its main objection.",
          "id": "p_carsq4_3_q6"
        },
        {
          "q": "In the last paragraph, the author expresses a hope whose fulfillment depends on an increase in:",
          "choices": [
            "political lobbying.",
            "trade barriers.",
            "consumers' prioritization of ethics.",
            "consumers' disdain for high-status brands."
          ],
          "ans": 2,
          "cat": "CMP",
          "skill": "Foundations of Comprehension",
          "subj": "cars",
          "diff": "E",
          "twin": "pe3-cars:107",
          "exp": "1. The condition the author names: FairBloom's “success depends on consumer demand,” and the purchase “reflects better ethical priorities.”\n2. So the hope needs more consumers who put ethics first.\n3. Lobbying runs opposite: the label depends “not on political lobbying.” Trade barriers are what the author wants removed.\n4. Disdain (scorn) for high-status brands is the trap: the author compares the two but never needs consumers to scorn brands.\n**Rule to reuse:** Find the condition the author says success depends on.",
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
      "passage": "In The Endowed House of Learning, the historian Karim Haddad and the Latinist Margaret Ellery argue that “a substantial body of direct and circumstantial evidence demonstrates that the colleges of medieval Paris and Oxford were modeled on the madrasa of the Islamic world.” Haddad and Ellery draw both on the long Islamic tradition of establishing colleges of law through charitable endowments, or waqfs, and on the records of Latin founders such as Jocius of London and Walter de Merton. These sources, they claim, reveal that “the endowed madrasa, with its lodging, stipends, and permanent income for scholars, not only preceded the first Latin colleges but also furnished the pattern from which they were constructed.”\n\nMany scholars of Islam and many educators have enthusiastically embraced this argument, now designated the madrasa thesis. In one review of a world history curriculum, for example, a panel recommended teaching that Islamic institutions “such as the endowed college have influenced the development of universities in Europe and around the world.”\n\nMany historians, however, remain unconvinced by the madrasa thesis in general or by Haddad and Ellery's version of it in particular. Some observe that Jocius, in founding the College of the Eighteen in Paris in 1180, drew on the hospital of the Hôtel-Dieu, where his eighteen impoverished clerks were first lodged, as well as on the regulations of monastic communities. They also note that Latin Christians were already familiar with perpetual charitable foundations, which the Church had employed for centuries to support hospitals, almshouses, and monasteries.\n\nThe historian Lucy Brandt argues that the resemblance between the madrasa and the early colleges, however broad, is inexact: although the Paris colleges, like the madrasas, housed students on endowed income, the madrasa was organized around a salaried professor of law, whereas most early colleges employed no instructors at all and sent their residents to lectures elsewhere. Furthermore, Brandt writes, Haddad and Ellery depend on a single source, an unsigned letter attributed to a returning crusader, to support their account of the transmission of Islamic practice over several generations into the statutes of the first colleges.\n\nAccording to the historian Henri Garnier, Haddad and Ellery contend that the madrasa influenced the Latin colleges by two routes. One was through descriptions that travelers and crusaders conveyed directly to the founders; the other was through Islamic practices that Latin founders observed and adopted as models in designing their own institutions. In evaluating the second claim, Garnier says, one must differentiate three images of the madrasa: (a) the madrasa as it actually was in the eleventh and twelfth centuries; (b) the madrasa as Latin founders of the twelfth and thirteenth centuries understood it to be; and (c) the madrasa as proponents of the thesis have represented it. In Garnier's view, only the founders' image of the madrasa could have influenced the formation of the colleges.\n\nHad the founders known more about the madrasa, Garnier continues, they would probably have judged it unsuitable as a model for their own foundations: “The madrasa trained jurists in a sacred law under a master designated by the donor. The Latin founders intended to accommodate impoverished clerks who would study the liberal arts and theology in a university governed by its own masters. The two institutions served fundamentally different conceptions of learning.”",
      "questions": [
        {
          "q": "To which of the following criticisms is some historians' point regarding Jocius (paragraph 3) vulnerable?",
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
          "exp": "1. Their point: Jocius drew on the Hôtel-Dieu and monastic regulations, so he did not draw on the madrasa.\n2. But a founder can use several models at once. Assuming one source rules out another is assuming mutual exclusivity.\n3. Reversed cause is the trap: dates are involved, but nothing is flipped.\n4. No analogy or general principle is at work in their point (out of scope).\n**Rule to reuse:** “Used X” does not prove “didn't use Y.”",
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
          "exp": "1. Brandt admits a shared feature (both “housed students on endowed income”) but rejects influence because of one difference: instructors.\n2. If one difference sinks the claim, her standard is that the two be the same.\n3. More or less similar is the trap: they are similar, which is why her objection implies she wants an exact match.\n4. One feature in common and more features in common than not are both met here, yet she still rejects influence, so neither is her standard.\n**Rule to reuse:** If a small difference sinks the claim, the standard is identity.",
          "id": "p_carsq4_4_q2"
        },
        {
          "q": "Suppose that the founder of a proposed college, while pondering its statutes, described the regulations of the endowed schools of Muslim cities as “well worth the pains” of collecting and as an aid in creating a new institution. Whose views, as they are presented in the passage, does this support?",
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
          "exp": "1. Sort the voices: Haddad and Ellery argue for influence; Brandt and Garnier argue against; the author mostly reports.\n2. A founder studying the madrasa while planning his statutes is direct evidence of influence, so it supports Haddad and Ellery.\n3. Garnier is the trap: he cares about the founders' image of the madrasa, but he concludes they would have rejected it as a model.\n4. Brandt doubts the parallels, and the author takes no clear side (opposite or out of scope).\n**Rule to reuse:** Sort the voices first: who argues for, who against.",
          "id": "p_carsq4_4_q3"
        },
        {
          "q": "The principles common to the madrasa and the Latin colleges are present in the charitable institutions of almost all literate societies. How is this fact relevant to the information provided in the passage?",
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
          "exp": "1. If almost every literate society has these principles, Latin founders could have reached them without the madrasa.\n2. A feature everyone shares cannot show who borrowed from whom, so it challenges the thesis.\n3. Extending the thesis is the trap: wider reach sounds like support, but it undercuts the madrasa as the source.\n4. Brandt's objection is about inexact parallels, and Garnier's distinction is about images; the new fact touches neither (out of scope).\n**Rule to reuse:** A feature everyone has can't prove who borrowed from whom.",
          "id": "p_carsq4_4_q4"
        },
        {
          "q": "The point that Garnier makes about the three images of the madrasa (paragraph 5) is most analogous to:",
          "choices": [
            "the argument that missionaries often adopt quite readily the culture of the people they hope to convert.",
            "the claim that cartographers represent the coastline that they perceive, rather than an empirically verifiable coastline.",
            "the idea that translators cannot render the poetry of a language until they understand the values of those who speak it.",
            "the belief that the underlying rules of chess are consistent across historical periods and across cultures."
          ],
          "ans": 1,
          "cat": "RBT",
          "skill": "Reasoning Beyond the Text",
          "subj": "cars",
          "diff": "M",
          "twin": "pe3-cars:112",
          "exp": "1. Name the logic: what shaped the colleges was the madrasa as the founders “understood it to be,” not as it “actually was.” Perception, not reality.\n2. Cartographers (mapmakers) drawing the coast they perceive, not the one that can be empirically verified (measured), has the same logic.\n3. Translators and values sounds scholarly, but it is not about perception versus reality.\n4. Missionaries adopting a culture and chess rules staying constant are about borrowing and sameness, not perception (out of scope).\n**Rule to reuse:** Name the passage's logic in a few words, then find its twin.",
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
"passage":"The tall, hollow towers of dry-laid stone that stand along the windswept Halvar coast have for generations provoked speculation about the identity of their builders; for decades, travelers' accounts supplied the missing evidence with legends of giant mariners and submerged kingdoms. A romantic hypothesis, widely repeated, attributed them to a seafaring race that had since vanished. That hypothesis collapsed in the 1890s, when the geologist Mathilde Arnaud demonstrated that the towers had been erected by the ancestors of the coast's present inhabitants, and further that tower building had persisted in a few valleys until colonial missionaries landed.\n\nEven so, scholars were reluctant to postulate that the coastal peoples had originated the towers independently. The practice seemed to emerge on the coast abruptly and comparatively late, and diffusion from some older center looked like the most natural explanation. Some proposed that the idea had traveled south from the frozen straits, together with the net-impressed pottery characteristic of the coast; they conceded, though, that neither towers nor such pottery had been discovered anywhere in the intervening territory. Others had the custom arriving by sea from the southern archipelago.\n\nThe prevailing theory, however, looked inland, to the Quell delta in the west, and envisioned either the transmission of ideas or the migration of settlers. The height of the towers implied a large labor force with ample leisure time for construction. The carved soapstone lamps deposited inside them seemed to be the work of specialized artisans, exempt from the subsistence tasks of hunting and fishing. Such leisure and such specialization, it was held, could arise only among agricultural peoples, and so scholars concluded that the tower builders cultivated rye, chickpeas, and gourds, all crops first domesticated in the delta. From these elements a tidy diffusionist narrative emerged: delta colonists introduced their crops, their pottery, and their towers to the coast and governed the indigenous fishing peoples as an aristocracy.\n\nThe narrative began to unravel as dating techniques improved. The towers of the northern coast proved older than those nearer the delta, although a custom diffusing outward from the west should have left progressively younger sites, not older ones, the farther it traveled. Surveys along the eastern margin of the delta identified no ancestral tower-building population from whom the coastal builders could have learned. And when the settlements adjacent to the northern towers were excavated, their soil contained almost no trace of rye. Each of these findings, considered in isolation, might have been explained away; collectively they were difficult to dismiss.\n\nThe flagging delta hypothesis was temporarily revived by the site of Brask Hollow, at the coast's western extremity, where radiocarbon analysis of charcoal from the oldest tower yielded a date near 1400 BC, roughly eight centuries earlier than the northern towers. Situated a short distance from the principal pass out of the delta, Brask Hollow seemed a plausible point of entry for delta migrants, and initially it looked like exactly the corroboration the hypothesis required. Yet its pottery exhibited no sign of delta workmanship, and rye was conspicuously missing; gourds may well have been cultivated there, but they reveal little about ties to the delta, since gourds had already diffused along the entire coast by 2100 BC.",
"questions":[
{"q":"The author assumes that the diffusion of gourds along the Halvar coast:","choices":["occurred alongside the diffusion of pottery.","is evidence of their hardiness.","was not due to delta influence.","explains why rye was not discovered at Brask Hollow."],"ans":2,"cat":"CMP","skill":"Foundations of Comprehension","subj":"cars","diff":"M","twin":"pe4-cars:60","exp":"1. The author says gourds “reveal little about ties to the delta, since gourds had already diffused along the entire coast by 2100 BC.”\n2. That reasoning works only if the early diffusion (spread) itself did not come from the delta. That is the missing link: it was not due to delta influence.\n3. Alongside pottery is the opposite: Brask Hollow pottery “exhibited no sign of delta workmanship.” Hardiness is never discussed (out of scope). The missing rye is a separate fact the author never ties to gourds (out of scope).\n**Rule to reuse:** For “the author assumes,” find the reasoning and supply its missing link.","id":"p_carsq5_1_q1"},
{"q":"In paragraph 3, the scholars make several assumptions about the tower builders. Which of these assumptions does the passage NOT support with evidence or reasoning?","choices":["The tower builders had a large labor force.","The tower builders had ample leisure time.","The tower builders cultivated rye, chickpeas, and gourds.","The tower builders included specialized artisans."],"ans":2,"cat":"RWT","skill":"Reasoning Within the Text","subj":"cars","diff":"M","twin":"pe4-cars:61","exp":"1. The labor force and the leisure time rest on evidence: “The height of the towers implied” them.\n2. The artisans rest on evidence too: the lamps “seemed to be the work of specialized artisans.”\n3. The reasoning shows only that the builders farmed. Nothing shows they cultivated (grew) these three crops in particular, and later digs found “almost no trace of rye.”\n4. The other three are true but not the answer: each has a reason in the passage.\n**Rule to reuse:** For NOT supported, find the claim with no “implied” or “seemed” before it.","id":"p_carsq5_1_q2"},
{"q":"Which of the following aspects of the towers described in the passage best explains scholars' reluctance to postulate a strictly local origin?","choices":["Their apparently sudden appearance","Their relatively early appearance","Their size","Their purpose"],"ans":0,"cat":"RWT","skill":"Reasoning Within the Text","subj":"cars","diff":"E","twin":"pe4-cars:62","exp":"1. The claim: scholars “were reluctant to postulate” (put forward) a local origin.\n2. The next sentence gives the reason: the practice “seemed to emerge on the coast abruptly and comparatively late.”\n3. Early appearance is the opposite (“comparatively late”). Size is used for a different point, the labor force (not responsive). Purpose is never discussed (out of scope).\n**Rule to reuse:** For “best explains,” read the sentence right after the claim.","id":"p_carsq5_1_q3"},
{"q":"If net-impressed pottery were found in areas between the frozen straits and the Halvar coast, this would support the notion that tower building diffused from:","choices":["the southern archipelago.","the frozen straits.","the eastern mainland.","the Quell delta."],"ans":1,"cat":"RBT","skill":"Reasoning Beyond the Text","subj":"cars","diff":"E","twin":"pe4-cars:63","exp":"1. The northern theory tied towers to “net-impressed pottery” coming “south from the frozen straits.”\n2. Its admitted weakness: no such pottery “had been discovered anywhere in the intervening territory” (the land between).\n3. Pottery found in that territory fixes exactly that weakness.\n4. The archipelago and the delta are rival theories this find does not touch; the eastern mainland is never named (out of scope).\n**Rule to reuse:** New evidence helps the theory whose admitted weakness it fixes.","id":"p_carsq5_1_q4"},
{"q":"Which of the following findings would most weaken the delta hypothesis as presented in the passage?","choices":["Peoples with an abundance of leisure time do not produce fine-quality artifacts in greater abundance than others.","Pottery from the Quell delta is stylistically similar to pottery found beside the coastal towers.","There is evidence that emigration took place about 1400 BC from the Quell delta to the interior plains.","When a people abandons hunting and gathering for farming, its leisure time tends to decrease."],"ans":3,"cat":"RBT","skill":"Reasoning Beyond the Text","subj":"cars","diff":"D","twin":"pe4-cars:64","exp":"1. The chain: tall towers and fine lamps mean leisure time and specialists, which “could arise only among agricultural peoples” (farmers), so the builders grew delta crops.\n2. Every later step needs the link that farming creates leisure time. If farming cuts leisure time, the chain breaks.\n3. Leisure time without fine artifacts is too weak: tower height alone still implies leisure time, so the chain to farming survives. Similar pottery would help the theory (opposite). Migrants to the interior plains are out of scope.\n**Rule to reuse:** To weaken a chain, attack the link every later step needs.","id":"p_carsq5_1_q5"},
{"q":"The author describes the research of Mathilde Arnaud most likely because it:","choices":["discredits the hypothesis that the towers were built by a vanished race.","supports the hypothesis that people from the Quell delta influenced coastal tower building.","establishes when tower building occurred on the Halvar coast.","challenges the diffusion hypothesis put forth by scholars."],"ans":0,"cat":"RWT","skill":"Reasoning Within the Text","subj":"cars","diff":"E","twin":"pe4-cars:65","exp":"1. The verb attached to Arnaud: the vanished-race hypothesis “collapsed” when she “demonstrated” that local ancestors built the towers.\n2. So her work discredits the vanished-race hypothesis.\n3. The delta hypothesis comes later and is not hers (out of scope). She shows who built them and that building lasted until missionaries, not when it began (not responsive). The diffusion hypotheses come after her work, and she never addresses them (not responsive).\n**Rule to reuse:** For “describes X because,” find the verb the author attaches to X.","id":"p_carsq5_1_q6"}
]},
{"id":"p_carsq5_2","subj":"cars","type":"passage","topic":"CARS","cats":["RWT","CMP","RBT"],"title":"Dentists and the Countryside",
"passage":"Many residents of the rural United States have inadequate access to dental care. The problem originates in two features of the national system of dental provision: the large number of Americans who lack dental insurance, and the tendency of dental professionals to establish their practices in relatively affluent cities and suburbs.\n\nDental schools could alleviate the problem by admitting, preparing, and placing more graduates who prefer to work in rural communities. In the Journal of Dental Education, L. M. Brandt reports that students who originate in rural counties are more likely to enter general dentistry and to return to those counties; that residents trained in rural clinics tend to remain in rural practice; that general dentistry is the central discipline of rural dental care; and that dentists tend to establish offices near where they trained. This strategy exploits the mechanisms of the free market. New dentists gravitate to underserved counties by their own preference, not because they have been assigned there by a governmental delivery system, an alternative that may prove controversial, complex, and expensive. Although strategies of this kind are not readily amenable to controlled experiments, abundant evidence indicates that they succeed. Public dental schools in largely rural states, particularly those that define their mission as the preparation of general dentists, see large proportions of their graduates ultimately establish small-town practices. Research-intensive private institutions in metropolitan areas that show no commitment to general dentistry, by contrast, place virtually no graduates in rural communities.\n\nTargeted incentives offer another means of improving the distribution of dental professionals. The approach rests on the assumption that dentists, like other professionals, behave as rational economic actors. If the financial compensation for rural service is increased, the argument goes, more dentists should elect to provide it. New Zealand and Norway have achieved some success with this approach, offering several kinds of bonus payments to selected practitioners who serve remote districts.\n\nWhere neither educational interventions nor economic incentives alter the geographic distribution of dentists, the principal remaining recourse is the creation of programs that deliver care directly to underserved communities. Such programs are many; two of the most extensive are the public school sealant clinics and the state-administered mobile dental vans. These two public initiatives still constitute the preeminent safety net for dental care in rural America.\n\nFinally, teledentistry (the use of digital images and video communication to examine and advise patients remotely) has considerable potential for improving access in rural communities. At present the field is dynamic but comparatively unstructured, with public agencies and private firms conducting trials side by side. Some applications, such as the interpretation of dental X-rays by a distant specialist, have become routine, while others, such as orthodontic consultations by video, are offered in many places but without standard protocols for image transmission, follow-up, evaluation, or reimbursement.\n\nIf teledentistry is to serve rural populations effectively, three requirements must be satisfied: revising professional licensure regulations so that metropolitan dentists can extend their expertise to remote communities, even across state lines; developing a unified technological infrastructure that allows small-town practitioners to consult multiple distant specialists at a reasonable cost and without becoming dependent on any single vendor; and obligating insurers to provide reasonable reimbursement for care delivered at a distance.",
"questions":[
{"q":"What is the main topic of the passage?","choices":["Solutions to problems with the geographic distribution of dental professionals in the U.S.","Proposed revisions to the current urban and rural dental care systems in the U.S.","Dental health risks that fall disproportionately on the rural population of the U.S.","Inequities in dental care quality based on geographic region of the U.S."],"ans":0,"cat":"CMP","skill":"Foundations of Comprehension","subj":"cars","diff":"E","twin":"pe4-cars:66","exp":"1. Paragraph 1 names the problem: dentists settle in “relatively affluent cities and suburbs.”\n2. Every later paragraph offers a fix: schools, incentives, direct programs, teledentistry.\n3. Revising whole urban and rural systems is too broad. Health risks are out of scope. Quality is never compared; the passage is about access (out of scope).\n**Rule to reuse:** For main topic, pick the choice that covers every paragraph.","id":"p_carsq5_2_q1"},
{"q":"Based on the passage, which of the following factors affect a person's access to dental care?\n\nI. The person's level of education\nII. Whether the person has dental insurance\nIII. The proximity of dental professionals to the person","choices":["I only","II only","I and III only","II and III only"],"ans":3,"cat":"CMP","skill":"Foundations of Comprehension","subj":"cars","diff":"M","twin":"pe4-cars:67","exp":"1. Paragraph 1 names two roots: Americans “who lack dental insurance” (II) and dentists who settle in “relatively affluent cities and suburbs” (III).\n2. A patient’s education is never named (I is out of scope); the passage’s “students” are dental students.\n3. Keep II and III only.\n**Rule to reuse:** For Roman numerals, keep only what the passage actually names.","id":"p_carsq5_2_q2"},
{"q":"In relation to the passage as a whole, the reference to Brandt (paragraph 2) is best described in which of the following ways?","choices":["It questions the importance of a previously mentioned problem.","It supports a previously mentioned solution.","It enables critique of a scenario that the author introduces later.","It provides understanding of a paradox that emerges later in the passage."],"ans":1,"cat":"RWT","skill":"Reasoning Within the Text","subj":"cars","diff":"M","twin":"pe4-cars:68","exp":"1. Right before Brandt, the author proposes a solution: dental schools “could alleviate the problem by admitting, preparing, and placing” rural-minded graduates.\n2. Brandt’s findings show why that would work, so the reference supports it.\n3. Brandt never doubts the problem (opposite). No later scenario is critiqued with Brandt, and the passage names no paradox (out of scope).\n**Rule to reuse:** For a reference's role, read the claim right before it.","id":"p_carsq5_2_q3"},
{"q":"Acceptance of one or more of Brandt's claims, as described in the passage, is demonstrated by which of the following policy suggestions?","choices":["An increase in the total number of slots that urban dental schools make available","Classification of all general dentistry as primary care dentistry","Travel subsidies for urban dentists interested in providing dental care to rural Americans","Tuition subsidies for dental school applicants who come from rural areas"],"ans":3,"cat":"RBT","skill":"Reasoning Beyond the Text","subj":"cars","diff":"M","twin":"pe4-cars:69","exp":"1. Brandt claims students “who originate in rural counties” are likelier to “return to those counties.”\n2. Tuition subsidies (money toward tuition) for rural applicants only make sense if that claim is true.\n3. More urban slots ignores rural origin and rural training (out of scope). Relabeling general dentistry as primary care is not a Brandt claim (out of scope). Travel subsidies rely on pay, the incentive approach of paragraph 3, not on Brandt (not responsive).\n**Rule to reuse:** For “accepts the claim,” pick the policy that needs the claim to be true.","id":"p_carsq5_2_q4"},
{"q":"The passage does NOT provide evidence for which of the following statements?","choices":["“Although strategies of this kind are not readily amenable to controlled experiments, abundant evidence indicates that they succeed” (paragraph 2).","“[D]entists, like other professionals, behave as rational economic actors” (paragraph 3).","“These two public initiatives still constitute the preeminent safety net for dental care in rural America” (paragraph 4).","“At present the field is dynamic but comparatively unstructured” (paragraph 5)."],"ans":2,"cat":"RWT","skill":"Reasoning Within the Text","subj":"cars","diff":"D","twin":"pe4-cars:70","exp":"1. The training claim is followed by school results: rural public schools send “large proportions of their graduates” to small towns.\n2. The economic claim is followed by New Zealand and Norway having “some success.”\n3. The teledentistry claim is followed by examples: X-ray readings “have become routine,” video consultations are “without standard protocols.”\n4. The safety-net claim ends its paragraph with nothing after it. Nothing backs it.\n**Rule to reuse:** For NOT supported, find the claim nothing comes after.","id":"p_carsq5_2_q5"},
{"q":"With regard to the public school sealant clinics and the state-administered mobile dental vans, the passage suggests that the author most likely believes they may be:","choices":["preferable to the dental care options created through the free market.","underutilized in many rural areas.","controversial, complex, and expensive.","providing services that recipients are not necessarily entitled to."],"ans":2,"cat":"RWT","skill":"Reasoning Within the Text","subj":"cars","diff":"D","twin":"pe4-cars:71","exp":"1. The author’s general view: a “governmental delivery system” is one that “may prove controversial, complex, and expensive.”\n2. The clinics and the vans are “public initiatives” that deliver care directly, so that view applies to them.\n3. Preferable to the market is the opposite: the author favors a strategy that uses “the free market.” Underutilization (too little use) and entitlement are never discussed (out of scope).\n**Rule to reuse:** For “author believes,” link the case to the author's stated general view.","id":"p_carsq5_2_q6"}
]},
{"id":"p_carsq5_3","subj":"cars","type":"passage","topic":"CARS","cats":["RBT","RWT","CMP"],"title":"The Hill People of Ossar",
"passage":"Since 1872, when quarrymen in the Ossar hills accidentally opened a cave containing the skeletons of short, heavy-jawed individuals, the extinct population now called the Ossar folk has endured an unflattering reputation. Their massive skeletons and unsophisticated flint scrapers contributed to their characterization as the dull country cousins of prehistory. Although their cranial capacity equaled that of the farmers who subsequently settled the valleys below, they have frequently been portrayed as deficient in language, foresight, imagination, and the other cognitive abilities of their successors. According to this interpretation, the Ossar folk were destined for extinction once the farmers, with their decorated pottery and polished axes, arrived approximately 7,000 years ago. Recently, however, research has begun to portray the hill people more sympathetically.\n\nIn 1998, in a rock shelter on the eastern slopes, an Ossar skeleton was discovered buried with perforated shell beads, presumably strung as necklaces, and discs carved from antler. Some researchers have argued that the Ossar folk were imitating the more ostentatious adornments of the newly arrived farmers. The archaeologists responsible for the 1998 discovery proposed that the beads were acquired through trade. Still others have suggested that the hill people collected ornaments from settlements the farmers had abandoned. All of these interpretations are disputed, however, by the archaeologist Helena Varos. Her analysis of the beads and of the drills recovered from the shelter indicates techniques and raw materials quite unlike those attributed to the farmers.\n\nAnd if the Ossar folk manufactured their own ornaments, perhaps to signify kinship or rank, they must have comprehended symbolism. “We cannot determine whether the Ossar folk developed symbols independently or through contact with the farmers,” the prehistorian Marek Dolny says. “What we can say is that their use of symbols did not differ in kind from that of the farmers, which undermines the presumption of their intellectual inferiority.” Dolny and his collaborators would even invert the traditional hierarchy, advancing the provocative idea that the farmers may have learned certain crafts from the hill people.\n\nMany prehistorians have assumed that the Ossar folk were incapable of provisioning themselves and subsisted instead on what others left. Surveys of bones from hill caves suggest that they obtained most of their meat by scavenging the kills of bears and lynx, since most bones at Ossar sites come from skulls and hooves, which carry little flesh. Interpreting a heap of bones, though, is something like restoring a shattered mosaic, and some scholars argue that the surveys neglected the most revealing fragments, such as thigh and shin bones, many of which, say Ilse Marten and her colleagues, exhibit chop and slice marks indicative of systematic hunting.\n\nThe Ossar folk not only hunted frequently but also manufactured a diverse weaponry, the archaeologist Tomasz Reid argues. His examination of projectile points from thirty-seven Ossar sites documents both antler-tipped and flint-tipped darts, generating the hypothesis that each variety was intended for a different quarry.\n\nConsidered collectively, these studies confront scholars with additional mysteries. Evidence that the Ossar folk behaved much like the farmers is difficult to reconcile with their dissimilar skeletons, which suggests to some researchers that the two populations would have developed distinct ways of life. Many specialists now agree that anatomical differences alone cannot account for the fate of the Ossar folk. But if the behavior of the two peoples was so similar, why did the hill people disappear?",
"questions":[
{"q":"Which of the following, if true, would most strengthen Varos’s hypothesis (paragraph 2) regarding the ornaments found at Ossar sites?","choices":["They predate the farmers' settlements.","There are more ornaments made of shell than antler.","They look identical to ornaments found at the farmers' settlements.","They are typically found at sites believed to have served as Ossar burial grounds."],"ans":0,"cat":"RBT","skill":"Reasoning Beyond the Text","subj":"cars","diff":"M","twin":"pe4-cars:72","exp":"1. Varos holds that the Ossar folk made the ornaments themselves; rivals say they copied, traded for, or collected the farmers’ ornaments.\n2. If the ornaments predate (are older than) the farmers’ settlements, copying, trade and collecting all become impossible.\n3. Shell versus antler counts are not responsive. Identical to farmers’ ornaments is the opposite: it helps the rivals. Burial sites do not show who made them (not responsive).\n**Rule to reuse:** To strengthen, pick the fact that makes rival views impossible.","id":"p_carsq5_3_q1"},
{"q":"Which of the following is necessarily required by Dolny's argument about the Ossar folk and symbolism (paragraph 3)?","choices":["Proof that the Ossar folk used ornaments as symbols","Proof that the Ossar folk invented ornaments to wear as symbols","Proof that the Ossar folk copied ornament designs from the farmers","Proof that the Ossar folk traded with the farmers to obtain ornaments"],"ans":0,"cat":"RWT","skill":"Reasoning Within the Text","subj":"cars","diff":"M","twin":"pe4-cars:73","exp":"1. Dolny’s point: their “use of symbols did not differ in kind from that of the farmers.”\n2. That point cannot stand unless they really used ornaments as symbols.\n3. Dolny says “We cannot determine” whether they developed symbols “independently or through contact,” so invention, copying and trade are all left open. Each is more than the argument needs (too extreme).\n**Rule to reuse:** For “necessarily requires,” pick only what the argument cannot lose.","id":"p_carsq5_3_q2"},
{"q":"Which of the following, if true, would most weaken Reid’s hypothesis regarding antler-tipped and flint-tipped darts (paragraph 5)?","choices":["Flint-tipped darts are more durable than antler-tipped darts.","At every site containing both types of darts, the remains of only one kind of prey animal are found.","Every Ossar site contains a variety of crafting tools in addition to hunting tools.","Both antler-tipped and flint-tipped darts are found at the farmers' settlements."],"ans":1,"cat":"RBT","skill":"Reasoning Beyond the Text","subj":"cars","diff":"M","twin":"pe4-cars:74","exp":"1. Reid’s link: “each variety was intended for a different quarry” (hunted animal).\n2. If both types turn up where only one prey animal lived, the link fails right where it should hold.\n3. Durability could explain two types without touching prey (not responsive). Crafting tools are out of scope. Darts at the farmers’ settlements say nothing about Ossar prey (out of scope).\n**Rule to reuse:** To weaken, show the hypothesis's link fails where it should hold.","id":"p_carsq5_3_q3"},
{"q":"The main point of the passage is best conveyed by which of the following statements?","choices":["The Ossar folk did not actually disappear.","The Ossar folk invented ornaments and hunting.","The emerging view depicts the Ossar folk as having a capacity for creative, flexible behavior.","Most researchers credit the Ossar folk with being well-adapted people who survived the harsh climate of the hills."],"ans":2,"cat":"CMP","skill":"Foundations of Comprehension","subj":"cars","diff":"E","twin":"pe4-cars:75","exp":"1. Paragraph 1 turns: “Recently, however, research has begun to portray the hill people more sympathetically.”\n2. The rest shows ornaments, symbols, hunting and varied weapons: creative, flexible behavior.\n3. The last line asks “why did the hill people disappear?” (opposite of not disappearing). Inventing ornaments and hunting is too extreme. Surviving the climate is never discussed (out of scope).\n**Rule to reuse:** For main point, find the “however” turn in paragraph 1.","id":"p_carsq5_3_q4"},
{"q":"Which term best describes the attitude that the author takes toward the research on the Ossar folk?","choices":["Intrigue","Disbelief","Confusion","Approval"],"ans":0,"cat":"RWT","skill":"Reasoning Within the Text","subj":"cars","diff":"M","twin":"pe4-cars:76","exp":"1. The last lines: the studies “confront scholars with additional mysteries,” ending on an open question.\n2. Curious interest in mysteries is intrigue.\n3. The author reports the new findings without doubting them (disbelief is the opposite). The author lays out the puzzle clearly, not in a muddle (confusion is out of scope). The author never praises the Ossar folk or the studies (approval is too strong).\n**Rule to reuse:** For attitude, read the last lines and match their tone.","id":"p_carsq5_3_q5"}
]},
{"id":"p_carsq5_4","subj":"cars","type":"passage","topic":"CARS","cats":["CMP","RBT","RWT"],"title":"The Playwright as Lamp",
"passage":"One act or five, a play is more than a well-lubricated evening's diversion. It is also more than the transparent window onto real rooms that the stage naturalists promised their audiences. For a good playwright is not really a window; a good playwright is a lamp. One window frames the street much as any other does, an impassive pane of glass, but a lamp may be anything from the bare bulb in a church hall to the majestic rig that floods a national theater with radiance. Ultimately, a play is only as good as the person who created it. It shows only what its author has the capacity to illuminate, and it projects its author's shadows across the stage.\n\nIt ought to unsettle me, and it does, to discuss my own plays, since both the plays and my commentary on them may betray obscurities or blind spots of which I have never been conscious. That sounds as though I dreaded exposure, as though my plays were disguised diaries or allegories with a secret key, and as though any character who seems to speak for me must really be me, surreptitiously smuggling my opinions and resentments onto the stage in costume.\n\nWhich is, needless to say, exasperating nonsense. No play, not even one constructed from its author's childhood, can be interpreted in so naive and literal a manner, though my correspondence from theatergoers demonstrates that people interpret plays that way constantly. Playwrights are much slyer than the credulous spectator imagines. We are all practiced mimics and quick-change artists; we can assume bodies and voices that belong to someone else. Each of us requires at least a modicum of the gift for inhabiting a stranger. Ibsen had that gift in the highest degree; he could speak with complete conviction as Hedda Gabler or Peer Gynt, as a disgraced banker or an obstinate doctor. Chekhov, too, had it in the highest degree. You could no more reconstruct Chekhov's life or temperament from his plays than you could deduce Ibsen's from his. Other playwrights, though, possess, or exercise, that gift barely at all. The plays of Eugene O'Neill and Tennessee Williams, for two, are haunted by a recurring figure who resembles a double of the man who wrote him.\n\nThe disparity between those poles of “detachment” and “self-revelation” is real but not decisive. Some playwrights want to exhibit themselves, some to camouflage themselves, some to vanish altogether. Some who seem to exhibit themselves are distorting their own image for private purposes. Order can be imposed on the chaos of a life in many ways; but because good playwrights write from what matters most to them, they are certain to appear on stage somewhere, as actors or onlookers or advocates.\n\nIf every play is in some sense autobiographical, it is no less true that every memoir is a species of play. Not long ago I was invited to compose a concise account of my life for a theater encyclopedia, and the assignment left me uneasy for three reasons. The first was the struggle to compress my treasured life into a few thousand words; the second was a persistent suspicion that I had already written all of it; and the third was the perpetual temptation, on every page, to invent and embellish. I was dancing in iron boots, encumbered by facts, whereas when I had transformed some of the same events into plays I could treat them irreverently, though out of allegiance to a more general honesty I still felt compelled to render them faithfully. And I cannot tell which version is truer.",
"questions":[
{"q":"Which of the following comparisons would be consistent with the author's expressed opinions about playwrights?","choices":["Ibsen was a much better playwright than Williams.","Chekhov’s plays are much more personal than Williams’s plays.","Williams’s plays have a wide variety of characters.","Williams’s plays are more clearly personal than Chekhov’s plays."],"ans":3,"cat":"RBT","skill":"Reasoning Beyond the Text","subj":"cars","diff":"M","twin":"pe4-cars:77","exp":"1. Chekhov had the gift of “inhabiting a stranger” in “the highest degree”; you could not “reconstruct Chekhov's life” from his plays.\n2. Williams’s plays are “haunted by a recurring figure who resembles a double” of him.\n3. So Williams’s plays are more clearly personal than Chekhov’s.\n4. The author never ranks quality (out of scope). Chekhov more personal is the opposite. A wide variety of characters is the opposite of one “recurring figure.”\n**Rule to reuse:** For “consistent with,” stay inside the author's own comparison; don't add rankings.","id":"p_carsq5_4_q1"},
{"q":"Which of the following statements best summarizes the view of drama that the first paragraph attributes to the stage naturalists?","choices":["Drama should reveal the author's inner feelings.","Drama should reorder life's events in a pleasing manner.","Drama should illustrate life's important ideas.","Drama should strive to duplicate life's events."],"ans":3,"cat":"CMP","skill":"Foundations of Comprehension","subj":"cars","diff":"M","twin":"pe4-cars:78","exp":"1. The naturalists promised “the transparent window onto real rooms.”\n2. A window simply shows what is there, so their view is that drama should duplicate (copy) life.\n3. Revealing the author’s feelings is the author’s own “lamp” view, not theirs (author’s view, not the reported one). Pleasing reorder and important ideas are never tied to the naturalists (out of scope).\n**Rule to reuse:** Separate the reported view from the author's reply before answering.","id":"p_carsq5_4_q2"},
{"q":"Based on the passage, the author feels that his audiences are generally:","choices":["very understanding when his work contains mistakes.","unconcerned with how they are being manipulated by him.","confused by the order that he imposes on chaos.","quick to assume that his plays record his own experiences."],"ans":3,"cat":"CMP","skill":"Foundations of Comprehension","subj":"cars","diff":"M","twin":"pe4-cars:79","exp":"1. Lines about the audience: “correspondence from theatergoers demonstrates that people interpret plays that way constantly,” meaning as the author speaking in costume.\n2. So they are quick to assume he writes from his own life.\n3. Understanding his mistakes is never mentioned (out of scope). The “credulous” (too trusting) spectator is not described as unconcerned (out of scope). Confusion about how he imposes order is never tied to audiences (out of scope).\n**Rule to reuse:** For “author feels about X,” find each line that names X.","id":"p_carsq5_4_q3"},
{"q":"What is the main point of the first paragraph?","choices":["A playwright must be faithful to real life to be successful.","A play reveals its creator's strengths and weaknesses.","A playwright is like a window that perfectly reproduces real life.","A playwright's shadows are what make a play fascinating."],"ans":1,"cat":"CMP","skill":"Foundations of Comprehension","subj":"cars","diff":"E","twin":"pe4-cars:80","exp":"1. The closing claim: a play “shows only what its author has the capacity to illuminate, and it projects its author's shadows.”\n2. Light and shadow are the creator’s strengths and weaknesses.\n3. Faithful to real life and the perfect window are the naturalist view the author rejects (reported view). Shadows making a play fascinating is the opposite: shadows are flaws.\n**Rule to reuse:** For a paragraph's point, read its closing claim, not the view it rejects.","id":"p_carsq5_4_q4"},
{"q":"The fourth paragraph is best summarized by which of the following statements?","choices":["There are many ways that playwrights reveal themselves in their plays.","It makes a big difference if a playwright's work is self-revealing and not detached.","Most playwrights' lives are chaotic, and they create order through writing.","Many playwrights want their lives to be visible in their plays."],"ans":0,"cat":"RWT","skill":"Reasoning Within the Text","subj":"cars","diff":"M","twin":"pe4-cars:81","exp":"1. The paragraph lists playwrights who “exhibit,” “camouflage,” or “vanish,” or distort their image, yet all are “on stage somewhere.”\n2. That whole list is many ways of revealing themselves.\n3. A big difference is the opposite: the gap is “real but not decisive.” Most lives being chaotic is too extreme. Wanting to be visible covers only one item in the list (too narrow).\n**Rule to reuse:** For a summary, pick the choice that covers every item in the list.","id":"p_carsq5_4_q5"}
]},
{"id":"p_carsq5_5","subj":"cars","type":"passage","topic":"CARS","cats":["RBT","RWT","CMP"],"title":"The Franchise Ballet",
"passage":"For more than a century, most of the story ballets that have endured in the repertory have been adaptations of one kind or another. Their choreographers assumed, however, that these works were original creations of the dance stage and were not dependent on the audience's acquaintance with the source, be it a fairy tale, a novel, or a legend; choreographers routinely altered their sources almost beyond recognition. Such ballets usually received new titles, to signal their autonomy.\n\n“Franchise ballets,” by contrast, are dance versions of enormously profitable, much-loved animated films. They are aimed at families who already know and adore the films. To entice those families, the ballets retain the films' titles and reproduce their plots scene by scene. Dancers may even be costumed to evoke the source: the principals in the touring Ocean Princess, for instance, wore wigs and gowns copied stroke for stroke from the cartoon. For the most part, such ballets lack the inventiveness that once made story ballet the crown of the classical stage. They are innocuous diversions at best, stupefying ordeals at worst.\n\nWhy, then, have franchise ballets come to dominate the programs of the large national companies, which command the most prestigious stages and the most substantial budgets in the country? One reason is that company directors regard them as safer investments than more innovative, less predictable work. A franchise title arrives with its audience already established. In 1972, the season Winter Lanterns entered the repertory, the best seat at a major company cost $9 (about $65 in contemporary currency). Today the equivalent seat sells for roughly $180.\n\nA second reason is that choreographers can no longer depend on a common language of movement. The ballets of the classical “golden age” were all constructed from one vocabulary, an amalgam of court dance, pantomime, and virtuosic leaps and turns that audiences everywhere learned to read as easily as print. When modern dance supplanted that vocabulary in the middle of the twentieth century, story ballet was slow to respond, and now that modern dance has itself relinquished its ephemeral hold on the public, no idiom of movement remains that is universally understood. It is therefore harder still for choreographers to appeal to the general public, which increases the probability that they will resort to the franchise ballet by necessity.\n\nFor these two reasons, the ascendancy of the franchise ballet marks a grave setback for the art. Such works crowd out their competitors precisely because they are safe, and so choreographers find it harder to work at the large companies without conforming to their restrictive formulas.\n\nWhat can be done to enable original ballets to flourish on the major stages? Nothing. Even revivals of classic ballets now typically require a dancer famous from television to be financially viable. The cost of mounting anything else is prohibitive. Boards that once underwrote a risky premiere now ask first whether the title will sell.\n\nThe franchise ballet, then, is as much a symptom of the disease as its cause, and the disease will probably outlast us. Although dance in America remains vital, that vitality now resides in small troupes and regional festivals far from the national stages. The traditional story ballet, with its grandeur and exuberant invention, has vanished, supplanted for now—and perhaps for many years—by a diluted, parasitical imitation of the real thing.",
"questions":[
{"q":"Why does the author most likely mention Ocean Princess (paragraph 2)?","choices":["To make a point about the titles of franchise ballets","To illustrate the closeness of adaptations to sources in franchise ballets","To indicate that costuming is the most important element of a successful adaptation","To provide an example of a ballet that was based on an animated film"],"ans":1,"cat":"RWT","skill":"Reasoning Within the Text","subj":"cars","diff":"M","twin":"pe4-cars:82","exp":"1. The claim before “for instance”: dancers are costumed “to evoke the source.”\n2. Ocean Princess shows that copying: gowns “copied stroke for stroke from the cartoon.” It illustrates how close the adaptations stay to their sources.\n3. Titles are a separate point made earlier (not responsive). Costuming as the most important element is too extreme. Based on an animated film is true but not responsive: the example is about copying.\n**Rule to reuse:** For “why mention X,” read the claim right before “for instance.”","id":"p_carsq5_5_q1"},
{"q":"The specific mention by name of Winter Lanterns (paragraph 3) is:","choices":["ironic.","incidental.","dismissive.","significant."],"ans":1,"cat":"RWT","skill":"Reasoning Within the Text","subj":"cars","diff":"E","twin":"pe4-cars:83","exp":"1. Winter Lanterns only dates the year: “the season Winter Lanterns entered the repertory.”\n2. The point is the ticket price, $9 then and $180 now. Swap in any other ballet and nothing changes, so the name is incidental.\n3. No irony or scorn is attached to it (out of scope). It carries no weight in the argument (significant is the opposite).\n**Rule to reuse:** Swap the detail in your head; if nothing changes, it is incidental.","id":"p_carsq5_5_q2"},
{"q":"The current situation at the large national ballet companies, as the passage describes it, is most like which of the following?","choices":["Pop singers are more successful when they incorporate acrobatics into their performances.","Gallery owners prefer paintings that are positive or inspiring in some way.","Most magicians establish themselves in small, little-known venues before they appear in larger, more prestigious ones.","Radio programmers put only one innovative song into an evening's broadcast of otherwise familiar hits."],"ans":3,"cat":"RBT","skill":"Reasoning Beyond the Text","subj":"cars","diff":"M","twin":"pe4-cars:84","exp":"1. The pattern: safe, familiar works “crowd out their competitors precisely because they are safe”; new work struggles to get in.\n2. A broadcast full of familiar hits with one innovative (new) song matches that pattern.\n3. Adding acrobatics is about showmanship, not safe familiar fare (out of scope). Inspiring paintings is about mood (out of scope). Small venues first is a career path (out of scope).\n**Rule to reuse:** For “most like,” state the pattern in plain words, then match it.","id":"p_carsq5_5_q3"},
{"q":"The author’s attitude toward franchise ballets is one of:","choices":["enthusiastic endorsement.","grudging admiration.","contingent disappointment.","strong disapproval."],"ans":3,"cat":"CMP","skill":"Foundations of Comprehension","subj":"cars","diff":"E","twin":"pe4-cars:85","exp":"1. The author’s own words: “stupefying ordeals at worst,” “a grave setback for the art,” “a diluted, parasitical imitation.”\n2. Those words are strong and negative: strong disapproval.\n3. Endorsement is the opposite. Admiration is never shown (opposite). Contingent (depends on something) disappointment is too weak: the author says “Nothing” can be done, with no condition.\n**Rule to reuse:** For attitude, gather the author's own loaded words and match their strength.","id":"p_carsq5_5_q4"},
{"q":"The plot of The Firebird, a ballet adaptation of several Russian folk tales, is drastically different from that of any of the tales. What is the relevance of this to the passage?","choices":["It supports a claim about franchise ballets.","It challenges a claim about story ballets and adaptations.","It challenges a claim about the titles of franchise ballets.","It supports a claim about story ballets that are not franchise ballets."],"ans":3,"cat":"RBT","skill":"Reasoning Beyond the Text","subj":"cars","diff":"M","twin":"pe4-cars:86","exp":"1. Sort the case: The Firebird is a folk-tale story ballet, not a version of an animated film, so it is not a franchise ballet.\n2. Paragraph 1 says such choreographers “routinely altered their sources almost beyond recognition.” A plot drastically different from its tales supports that.\n3. Franchise ballets reproduce plots “scene by scene,” so it fits no franchise claim (wrong group). It agrees with the adaptation claim, so “challenges” is the opposite. Franchise titles are not responsive.\n**Rule to reuse:** Sort the new case into the right group before judging support.","id":"p_carsq5_5_q5"},
{"q":"Some dance critics disdain the popularity of the “golden age” ballets and reserve the designation “high art” for less accessible dance. The passage author would most likely regard this view in which of the following ways?","choices":["The passage equation of franchise and golden age ballets suggests that the author would agree with the critics.","The passage discussion of golden age ballets suggests that, to the author, these critics would seem unnecessarily dismissive.","The passage discussion of the “common language of movement” of the non-franchise ballet suggests that the author and these critics would be aligned.","The passage position on the cost of contemporary ballet productions suggests that the critics' views would be rejected by the author."],"ans":1,"cat":"RBT","skill":"Reasoning Beyond the Text","subj":"cars","diff":"D","twin":"pe4-cars:87","exp":"1. The author praises the golden age: a vocabulary audiences “learned to read as easily as print,” and “grandeur and exuberant invention.”\n2. So the author would find critics who disdain (look down on) that popularity unnecessarily dismissive. Verdict and reason both fit.\n3. The passage never equates the two kinds of ballet (opposite). The common language is praised, so being aligned with the critics is the opposite. Cost is the wrong reason: it is about safe programming, not the critics’ taste (not responsive).\n**Rule to reuse:** Check both the verdict and the reason in each choice.","id":"p_carsq5_5_q6"},
{"q":"The author views the franchise ballet as:","choices":["innovative.","ambiguous.","derivative.","ambitious."],"ans":2,"cat":"CMP","skill":"Foundations of Comprehension","subj":"cars","diff":"E","twin":"pe4-cars:88","exp":"1. The sharpest phrase: “a diluted, parasitical imitation of the real thing.”\n2. Parasitical means living off something else, so this translates to derivative (copied from a source).\n3. Innovative and ambitious are the opposite: such ballets “lack the inventiveness” of the old ones. Ambiguous is out of scope: the author’s view is clear.\n**Rule to reuse:** For a one-word view, translate the author's sharpest phrase.","id":"p_carsq5_5_q7"}
]}
],
"standalones":[]},
{"id":"cars_half_6","title":"CARS Quiz 6","timeMin":41,"order":["p_carsq6_1","p_carsq6_2","p_carsq6_3","p_carsq6_4"],
"passages":[
{"id":"p_carsq6_1","subj":"cars","type":"passage","topic":"CARS","cats":["RBT","CMP"],"title":"Film, Feeling and Reason",
"passage":"In the early decades of cinema, the reformers who campaigned for strict film censorship held that the insidious influence of the movies justified withholding most films from the public. Their case depended on a conviction that emotion is irrational: it undermines the sovereignty of reason over the individual viewer and, by extension, over the nation. Underlying the case was the presupposition that reason and emotion are adversaries. Because films address the emotions, the reformers concluded, a gripping melodrama or an exhilarating chase addresses irrational inclinations and so erodes our capacity to master ourselves through reason.\n\nContemporary psychology and philosophy of mind repudiate this presupposition. The prevailing view holds that reason is intrinsic to the emotions and cannot be separated from them. Yet to be confident that emotion is no irrational force, we need a precise conception of what it is. One plausible suggestion equates an emotion with a physiological condition. Hormonal fluctuations occur as one grows embarrassed—blood vessels in the face dilate, and warmth spreads across the cheeks and neck. When one is ashamed, the gaze drops, the shoulders contract, and one may stammer. One may also notice a prickling of the skin, a sinking in the stomach, an impulse to hide. Everyday language implicitly recognizes these sensations when it speaks of emotions as things we “feel.”\n\nYet emotions are more than bodily sensations. Imagine that the physiological changes you underwent the last time you were embarrassed are chemically induced by an injection. You are then left by yourself, in precisely the physical condition you were in years ago, when you stumbled on the stage at a school recital. Are you embarrassed? No, you are merely flushed and uncomfortable—unless someone or something offers you grounds for embarrassment. The recital does not come to mind. The injection has induced only the outward symptoms of emotion.\n\nThe example demonstrates that emotion has at least two components: physiological events that can be recorded and a belief about some person or circumstance, real or imagined. Furthermore, there is reason to think that even intense emotions are rational in a sense—that is, they are directed by thought, and they can be educated. We alleviate a child's shame over a spilled drink by demonstrating that nobody at the table minded. Similarly, if we discover that laughter we overheard was not directed at us, our embarrassment generally subsides.\n\nEmotions carry standards of appropriateness that can be evaluated; they are by nature sensitive to reason and evidence. Since thought can penetrate our emotional responses, film does not necessarily undermine reason by engaging the emotions. In fact, because the reactive component of emotion is activated so rapidly, it may assist the reflective component by concentrating our attention on what is significant to us.\n\nEmotion is an integral part of our evolutionary inheritance. This does not make emotions impervious to culture. It means that natural selection can account for the universality of human emotions. We have emotions because, like binocular vision, the capacity for speech, and a prolonged childhood, they have contributed to the endurance of our species.\n\nThe emotions that films elicit do not subvert reason, because reason—recollection, association, judgment—is an inseparable element of those responses and indeed a determining one. Still, although the reformers were mistaken in supposing that every moving picture threatens reason, some emotion-producing films—those that cultivate defective beliefs—are affronts to reason. The only genuine danger of film to society, then, lies not in its arousal of the passions but in its capacity to instill false beliefs. The reformers' indiscriminate case against the movies must be rejected.",
"questions":[
{"q":"Suppose that a child persists in feeling ashamed despite assurances by adults that the shame is unreasonable. Which of the following reasons for this shame would undermine the passage author's argument?","choices":["The shame is instinctual and beyond the child's control.","The child assumes that the adults did not see what happened.","The child believes that the adults are untrustworthy.","The shame is a displaced expression of separation anxiety."],"ans":0,"cat":"RBT","skill":"Reasoning Beyond the Text","subj":"cars","diff":"M","twin":"pe4-cars:89","exp":"1. The author’s argument: emotion needs “a belief about some person or circumstance,” so emotions are “directed by thought” and “can be educated.”\n2. A shame that is instinctual (inborn) and beyond control has no belief behind it, so no reason could reach it. That undermines the argument.\n3. Thinking the adults did not see, or are untrustworthy, are beliefs the child holds, so the shame still rests on a belief (fits the argument, not against it). A displaced anxiety is still about something (not responsive).\n**Rule to reuse:** To undermine, pick the case with no belief behind the emotion.","id":"p_carsq6_1_q1"},
{"q":"The author's assertions imply that a person would be justified in feeling concern about the undesirable social effects of a:","choices":["war film that induces grief and horror.","fantasy film that promotes belief in witches.","political film that incites anger at the authorities.","romantic film that arouses sensual desires."],"ans":1,"cat":"RBT","skill":"Reasoning Beyond the Text","subj":"cars","diff":"M","twin":"pe4-cars:90","exp":"1. The author’s “not X but Y”: the danger lies “not in its arousal of the passions but in its capacity to instill false beliefs.”\n2. A film that promotes belief in witches instills (plants) a false belief, so concern is justified.\n3. Grief and horror, anger, and desire are passions only; the author says arousing passions is not the danger (opposite).\n**Rule to reuse:** Use the author's “not X but Y” to sort the choices.","id":"p_carsq6_1_q2"},
{"q":"According to a series of psychological studies, films arouse emotion only in viewers who consider the characters and situations realistic. If this finding is accurate, what is its relevance for the author's conclusions?","choices":["It affirms them, because it implies an irrationality that serves human survival.","It affirms them, because it implies a reasoned engagement with the film.","It violates them, because it implies an emotional response without logical justification.","It violates them, because it implies that film as an art form opposes reason."],"ans":1,"cat":"RBT","skill":"Reasoning Beyond the Text","subj":"cars","diff":"D","twin":"pe4-cars:91","exp":"1. Direction first: if emotion depends on judging a film realistic, thought is shaping the emotion. That fits the author’s claim that reason is “an inseparable element” of these responses, so it affirms.\n2. Reason second: a judgment of realism is a reasoned engagement with the film.\n3. An irrationality has the right direction but the wrong reason. The two “violates” choices have the wrong direction (opposite).\n**Rule to reuse:** For relevance, pick the direction first, then check the reason.","id":"p_carsq6_1_q3"},
{"q":"In a hypothetical study, a chemical suppresses the physiological aspects of emotion but no others, and the participants then encounter a situation that they would normally find embarrassing. Based on the passage, the author would presumably expect them to experience:","choices":["an abnormally intense embarrassment at the situation.","an apparently normal response to the situation.","indifference and inattention to the situation.","a calm negative assessment of the situation."],"ans":3,"cat":"RBT","skill":"Reasoning Beyond the Text","subj":"cars","diff":"D","twin":"pe4-cars:92","exp":"1. The author’s model: emotion has two components, “physiological events” (body changes) and “a belief about some person or circumstance.”\n2. Remove only the bodily part and the belief is left, without the blushing: a calm negative assessment of the situation.\n3. Intense embarrassment and a normal response both need the bodily part that was removed (opposite). Indifference is too extreme: the belief, and the attention, remain.\n**Rule to reuse:** For predictions, run the author's model with the change.","id":"p_carsq6_1_q4"},
{"q":"As the passage author represents the reformers' opinion, emotion stands in a relationship to reason that is most like that of:","choices":["brick to wall.","mold to bread.","spring to river.","ice to water."],"ans":1,"cat":"RBT","skill":"Reasoning Beyond the Text","subj":"cars","diff":"M","twin":"pe4-cars:93","exp":"1. Name the relation: for the reformers, emotion “erodes our capacity to master ourselves through reason.” Emotion harms reason.\n2. Mold spoils bread: harms.\n3. Brick to wall is a part that builds a whole, closer to the author’s view that reason and emotion work together (author’s view, not the reformers’). Spring to river is a source that helps. Ice to water is one thing becoming another (not responsive).\n**Rule to reuse:** For analogies, name the relation first: harms, helps, or becomes.","id":"p_carsq6_1_q5"},
{"q":"The argument that emotions and bodily sensations are not equivalent contains the implicit idea that emotion:","choices":["concerns a specific object or situation.","is genuine only if chemically induced.","involves clear physiological changes.","is active during the creation of films."],"ans":0,"cat":"CMP","skill":"Foundations of Comprehension","subj":"cars","diff":"M","twin":"pe4-cars:94","exp":"1. The injection case leaves you “merely flushed and uncomfortable” because “the recital does not come to mind.”\n2. What the example adds: emotion needs “someone or something” it is about, a specific object or situation.\n3. Genuine only if chemically induced is the opposite: the injection gives “only the outward symptoms.” Physiological (bodily) changes are what the example rules out as enough (true but not responsive). Creating films is out of scope.\n**Rule to reuse:** For “implicit,” ask what the example adds beyond what it rules out.","id":"p_carsq6_1_q6"},
{"q":"The passage argument implies that socially responsible film:","choices":["does not generate negative attitudes and feelings.","uses people's feelings to stimulate their thought.","evokes people's culture-specific emotions.","purges people of unhealthy emotions."],"ans":1,"cat":"CMP","skill":"Foundations of Comprehension","subj":"cars","diff":"M","twin":"pe4-cars:95","exp":"1. The author’s positive claim: the reactive (feeling) component of emotion “may assist the reflective component by concentrating our attention on what is significant to us.”\n2. So good film uses feelings to stimulate thought.\n3. Avoiding negative feelings is not required: arousing passions is not the danger (opposite). Culture does shape emotion, but the author never ties it to good film (out of scope). Purging emotions is never discussed (out of scope).\n**Rule to reuse:** For “implies good X,” build from the author's positive claim.","id":"p_carsq6_1_q7"}
]},
{"id":"p_carsq6_2","subj":"cars","type":"passage","topic":"CARS","cats":["CMP","RBT","RWT"],"title":"Three Steps to the Top",
"passage":"In 1958, the industrial sociologist Harold Brenner described a meeting between a junior clerk and a visiting director at a company picnic, where the two discovered that the clerk's uncle had once roomed with the director at college. Brenner then conducted an experiment that elevated this coincidence into a principle: any employee of a large firm, he argued, could reach any other—perhaps anyone in the entire industry—through no more than two intermediaries, a figure that came to be known as “three steps to the top.”\n\nIn the decades that followed, Brenner's claim came unmoored from its data and drifted into the territory of the imagination. The business intelligentsia embraced the phrase, and it has appeared in training films and in airport bestsellers. But the startling claim rests on scanty evidence. “Three steps to the top” may, in truth, be simply mistaken—the corporate equivalent of a ghost story.\n\nIn his experiment, Brenner asked “starters” at branch plants in small towns to deliver a sealed memo to a target executive at company headquarters in a distant city. A starter could hand the memo only to a coworker known by first name. That coworker then passed it to someone presumed to be closer to the target, and so on down the line. Remarkably, Brenner announced that on average only two intermediaries, or three steps, stood between a starter and the executive.\n\nBrenner's own files tell a different story: few of his memos ever arrived. In his first, unpublished trial, only five of eighty memos—about 6 percent—reached the target. Even in the trials he published, fewer than one in four arrived. Few later attempts to replicate the work across separate sites have been made, and in those, too, most memos stalled, above all where chains had to cross the boundaries of rank and division.\n\nPerhaps employees simply could not be bothered to pass the memos on. Such was Brenner's explanation. Yet the memo hardly resembled a chain letter; it came in a heavy envelope embossed with the company seal and marked “Priority—Office of the President.” Had the employees known a way to reach the targets, they would almost surely have used it.\n\nSome evidence suggests that Brenner may be right despite his own results. Lena Okoro and her colleagues have constructed a mathematical model that demonstrates how a small organizational world could arise. A few random connectors in a network—unusually sociable secretaries, say, or union stewards with acquaintances in many departments—can drastically shorten the path between any two members.\n\nIt is just as plausible that Brenner was wrong. But if the top is not so near after all, why does the idea win belief so readily? One answer is that it reassures employees that those in authority are within reach. And the chance encounters people have at work buttress their faith that diligence is noticed and rewarded.\n\nThere is, besides, a discrepancy between the small-world experience as most workers understand it and what mathematicians study. The probability of encountering someone who knows one's boss is not the probability of a link between two employees chosen at random. Over a long career, the probability of meeting a former colleague is high, especially for managers who circulate through the same meetings and conferences.\n\nAnd when a truly improbable link appears, the firm does feel small, whatever the numbers say.",
"questions":[
{"q":"The key distinction that the passage draws between Okoro's mathematical model of small worlds and the small-world experience as most workers understand it is that the model:","choices":["limits the number of possible targets.","relies on the cooperation of participants.","cannot take sociable people into account.","selects targets randomly."],"ans":3,"cat":"CMP","skill":"Foundations of Comprehension","subj":"cars","diff":"M","twin":"pe4-cars:96","exp":"1. The sentence that names both sides: the probability of meeting someone who knows one’s boss “is not the probability of a link between two employees chosen at random.”\n2. So the model picks its targets randomly.\n3. Limited targets is never said (out of scope). Cooperation belongs to Brenner’s memo experiment, not the model (not responsive). The model uses “unusually sociable” people as its connectors (opposite).\n**Rule to reuse:** For “key distinction,” go to the sentence that names both sides.","id":"p_carsq6_2_q1"},
{"q":"It can be reasonably inferred from the passage that Brenner's theory was accepted by the business intelligentsia because it:","choices":["was adopted by training films and bestsellers.","appealed to their imaginations.","could be modeled mathematically.","ignored rank and division boundaries."],"ans":1,"cat":"RWT","skill":"Reasoning Within the Text","subj":"cars","diff":"M","twin":"pe4-cars:97","exp":"1. The metaphor around the event: the claim “drifted into the territory of the imagination,” and then the intelligentsia (the educated thinkers) “embraced the phrase.”\n2. So it appealed to their imaginations.\n3. Films and bestsellers came after the embrace, so they are a result, not the cause (wrong order). The model is a later, separate point (not responsive). Rank and division boundaries are where memos failed, not why the intelligentsia liked the idea (out of scope).\n**Rule to reuse:** For “because,” read the metaphor the author wraps around the event.","id":"p_carsq6_2_q2"},
{"q":"Suppose that a researcher applied the same methodology as Brenner's small-world experiment to a study of rumor transmission among coworkers. Which of the following actions would this methodology include?","choices":["Making sure starters and targets are located at the same site","Ignoring cases in which the rumor is not repeated by a starter","Offering a financial incentive for completed rumor transmissions","Submitting the data to mathematicians for analysis"],"ans":1,"cat":"RBT","skill":"Reasoning Beyond the Text","subj":"cars","diff":"D","twin":"pe4-cars:98","exp":"1. Brenner’s “three steps” came only from memos that arrived; most memos “stalled,” and he blamed people who “could not be bothered.”\n2. Copying that method, flaw included, means ignoring chains where a starter does not repeat the rumor.\n3. Same site is the opposite: starters were at branch plants, targets at headquarters. A financial incentive is never mentioned (out of scope). Mathematicians belong to Okoro’s work, not Brenner’s (not responsive).\n**Rule to reuse:** For “same methodology,” copy what the original did, flaws included.","id":"p_carsq6_2_q3"},
{"q":"If Okoro's mathematical model, as the passage describes it, were applied to research on the transmission of a new slang word, the most reasonable assumption would be that:","choices":["the word could achieve widespread distribution through a small number of individuals.","all individuals who use the word would contribute equally to its distribution.","a society with many isolated subcultures is more likely to experience widespread transmission of the word.","the word is highly unlikely to be transmitted among individuals who do not know each other."],"ans":0,"cat":"RBT","skill":"Reasoning Beyond the Text","subj":"cars","diff":"M","twin":"pe4-cars:99","exp":"1. The model’s mechanism: “a few random connectors” can “drastically shorten the path between any two members.”\n2. Carried over unchanged: a few well-connected individuals could spread the word widely.\n3. Equal contribution is the opposite: a few connectors matter most. Isolated subcultures is the opposite: links between groups do the work. Transmission between strangers being unlikely is the opposite: the model shows short paths between any two members.\n**Rule to reuse:** For “apply the model,” carry its mechanism over unchanged.","id":"p_carsq6_2_q4"},
{"q":"Implicit in the author’s discussion of Brenner’s memos (paragraph 5) is the belief that:","choices":["a task that appears official will secure fuller cooperation from the people involved in it.","the design of the memos confused the participants.","experiments of this kind do not work well with anything more complicated than a simple chain letter.","going from branch plants to headquarters works best with a “memo-passing” design."],"ans":0,"cat":"CMP","skill":"Foundations of Comprehension","subj":"cars","diff":"M","twin":"pe4-cars:100","exp":"1. The author answers Brenner’s excuse by noting the memo bore “the company seal” and was marked “Priority,” then says employees “would almost surely have used” a path if they had one.\n2. That reply works only if people cooperate more with something official.\n3. Confusing design is never suggested (out of scope). A complicated format failing is the opposite of the author’s point. Branch-to-headquarters design is not discussed as better or worse (out of scope).\n**Rule to reuse:** For “implicit,” ask what the author must believe for the reply to work.","id":"p_carsq6_2_q5"}
]},
{"id":"p_carsq6_3","subj":"cars","type":"passage","topic":"CARS","cats":["RBT","CMP","RWT"],"title":"A Philosopher at the Banquet",
"passage":"The preeminent occasion of the Buenos Aires social season of 1910 was a visit from the seventy-year-old French philosopher Émile Varenne. Nowhere did Varenne command a larger following than in Argentina, where his books were celebrated as formidable defenses of unfettered capitalism. Competition was decreed by nature; its consequence was progress; and legislation that restrained individual ambition offended the natural order. Thanks to Varenne, the cattle barons of the pampas knew that nature was on their side.\n\nVarenne detested addressing crowds, and he no longer needed fees, since his books enjoyed enormous popularity. A chronic sufferer from indigestion and insomnia who had experienced a complete breakdown in 1871, he had crossed the Atlantic to tranquilize what he called his “ruined nerves,” and he declined every invitation to what he termed “worldly commotion.” But the pressure from Argentina's most distinguished Varennists was irresistible, and he consented to attend a banquet at the city's most prestigious hotel.\n\nMinisters, ranchers, bankers, and professors attended in large numbers. The foreign minister called Varenne the most profound thinker who had ever lived. A general proclaimed that the civil wars of the previous century would never have erupted had the provinces read Varenne. And the rector of the university hailed him as “the supreme intelligence of the modern world.”\n\nInstead of receiving these compliments graciously, Varenne informed his admirers that they had profoundly misinterpreted him. He disapproved of the culture of Argentine commerce, though he admired its material accomplishments. Work, he told them, had become for Argentines a pathological compulsion that threatened both body and mind. He urged them to “preach the gospel of repose.” Having administered that blow to the country's favorite virtue, Varenne sailed home to France.\n\nVarenne had been renowned as a theorist of adaptation long before the botanist Louis Pradel published his Theory of Variation, but while Pradel refused to extend the idea to ethics, society, or politics, Varenne saw adaptation everywhere. He is often called a social Pradelian, but it is more accurate to call Pradel a botanical Varennist. Readers indifferent to the orchids of Madagascar were passionately concerned with whether the state should house the poor or whether seizing additional colonies in Africa was justifiable.\n\nVarenne maintained that public institutions, however well intentioned, could do almost nothing to accelerate adaptation and so improve the world. Governments were under no obligation, and had no right, to require schooling or the inspection of meat, exclude children from the packinghouses, pave and drain the streets, or alleviate poverty. Private generosity might improve the character of the giver, but state assistance, while encouraging irresponsibility in its recipients, embittered the taxpayers who financed it. “Protect people from the consequences of their own stupidity,” he wrote, “and you will soon have a nation of the stupid.”\n\nWatching Varenne derive specific legislation from his theory of adaptation, however, is like trying to choose a pair of shoes from a theory of gravitation. The theory may be sound, but it says nothing about the fit.\n\nVarenne's Memoirs lingered over his delicate digestion and the lessons he believed it had taught him, among them several scientific justifications for holidays. But cheerfulness was never natural to him, and he prescribed repose not as a spontaneous impulse but as a prudent regimen with a theoretical foundation.",
"questions":[
{"q":"Passage context implies that Varenne's strong following in Argentina during the early twentieth century was attributable, in part, to the country's:\n\nI. relatively substantial number of affluent residents.\nII. relatively strong sense of social responsibility.\nIII. relatively strong grounding in Pradel's theories.","choices":["I only","III only","I and II only","II and III only"],"ans":0,"cat":"RWT","skill":"Reasoning Within the Text","subj":"cars","diff":"D","twin":"pe4-cars:101","exp":"1. Cut what the passage contradicts first. III: Varenne was known “long before” Pradel, and Pradel is called “a botanical Varennist,” a follower, so Pradel cannot explain Varenne’s appeal. II: Varenne’s fans prized books against state relief, the opposite of social responsibility.\n2. Keep I: his books defended “unfettered capitalism,” and “the cattle barons of the pampas knew that nature was on their side.” Affluent (wealthy) ranchers and bankers filled his audience.\n3. Only I is left.\n**Rule to reuse:** For Roman numerals, cut any numeral the passage contradicts first.","id":"p_carsq6_3_q1"},
{"q":"Varenne's behavior could be interpreted as paradoxical because of his:","choices":["obvious affluence, despite an explicit disdain for wealth.","fervent belief in capitalism, despite adaptationist evidence against its merits.","apparent sense of inferiority, despite the glowing praise of his followers.","voluntary public appearance, despite an aversion to worldly commotion."],"ans":3,"cat":"CMP","skill":"Foundations of Comprehension","subj":"cars","diff":"E","twin":"pe4-cars:102","exp":"1. Fact one: he “declined every invitation to what he termed ‘worldly commotion.’”\n2. Fact two: he “consented to attend a banquet at the city's most prestigious hotel.” These pull opposite ways: a paradox.\n3. He never disdains (looks down on) wealth (out of scope). His theory supports capitalism (opposite). He scolds his admirers rather than feeling inferior (opposite).\n**Rule to reuse:** For a paradox, find two facts from the passage that pull opposite ways.","id":"p_carsq6_3_q2"},
{"q":"The passage suggests that the “favorite virtue” Varenne had assaulted during his banquet speech was Argentine residents' tendency:","choices":["to give large amounts of money to charities.","to devote large amounts of time to the pursuit of a livelihood.","to believe that wealth results from competition rather than hard work.","to be ostentatious in displaying their wealth."],"ans":1,"cat":"CMP","skill":"Foundations of Comprehension","subj":"cars","diff":"E","twin":"pe4-cars:103","exp":"1. The two sentences before the phrase: work had become “a pathological compulsion” (a sick need), and he urged them to “preach the gospel of repose.”\n2. So the virtue he struck was devoting large amounts of time to pursuing a livelihood (earning a living).\n3. Charity is discussed later and not in the speech (out of scope). Competition versus hard work is never contrasted (out of scope). Ostentatious (showy) display is never mentioned (out of scope).\n**Rule to reuse:** For a quoted phrase, read the two sentences before it.","id":"p_carsq6_3_q3"},
{"q":"The passage fails to provide any information about how Varenne would likely respond to which of the following questions?","choices":["If Varenne's audience believed him to be a staunch advocate of Argentine commercial culture, did they fully grasp his ideas?","If the government doesn't pave and drain the streets, who should do it?","Why shouldn't the affluent people of a country help those who are less affluent?","Why shouldn't people who want to be wealthy work tirelessly until they reach that goal?"],"ans":1,"cat":"RWT","skill":"Reasoning Within the Text","subj":"cars","diff":"M","twin":"pe4-cars:104","exp":"1. Audience: answered; he said “they had profoundly misinterpreted him.”\n2. Affluent helping the less affluent: answered; private generosity “might improve the character of the giver,” while state assistance breeds irresponsibility.\n3. Working tirelessly: answered; work as “a pathological compulsion that threatened both body and mind.”\n4. Who should pave the streets: he only says government has no obligation; no line says who should. Nothing answers it.\n**Rule to reuse:** For “fails to provide,” cross off every question a line answers.","id":"p_carsq6_3_q4"},
{"q":"Passage context suggests that when Varenne came to Argentina in 1910, he probably planned to:","choices":["write a book about his experiences.","introduce modifications to his theory.","spend much of his time alone.","leave again within a short time."],"ans":2,"cat":"RBT","skill":"Reasoning Beyond the Text","subj":"cars","diff":"M","twin":"pe4-cars:105","exp":"1. Stated purpose: he came to “tranquilize” (calm) his “ruined nerves.”\n2. Behavior: he “declined every invitation” and “detested addressing crowds.” Together these point to spending much of his time alone.\n3. A book about the trip is never mentioned (out of scope). He defends his theory and does not modify it (out of scope). He does sail home after the banquet, but nothing says a short stay was his plan (not responsive).\n**Rule to reuse:** For a likely plan, combine the stated purpose with the behavior.","id":"p_carsq6_3_q5"},
{"q":"According to Varenne, which outcome can a wealthy person expect from giving money to the poor?","choices":["A heightened sense of virtue","A heightened sense of social responsibility","A reduced sense of social responsibility","A reduced sense of guilt"],"ans":0,"cat":"RBT","skill":"Reasoning Beyond the Text","subj":"cars","diff":"E","twin":"pe4-cars:106","exp":"1. Varenne’s exact line: “Private generosity might improve the character of the giver.”\n2. Translate one word: improved character means a heightened sense of virtue.\n3. Social responsibility, up or down, is never tied to the giver (out of scope). Guilt is never mentioned (out of scope).\n**Rule to reuse:** For “according to X,” use X's exact line and translate one word.","id":"p_carsq6_3_q6"},
{"q":"Suppose that Varenne originally coined the expression “the rule of the adapted” and that Pradel later adopted it. Is this fact relevant to any of the passage's ideas?","choices":["No; because the passage does not mention the expression, the fact has no relevance.","Yes; it weakens the claim that Pradel restricted his theories to the botanical domain.","Yes; it supports the characterization of Pradel as a “botanical Varennist.”","Yes; it supports the university rector's praise of Varenne's “supreme intelligence.”"],"ans":2,"cat":"RBT","skill":"Reasoning Beyond the Text","subj":"cars","diff":"D","twin":"pe4-cars:107","exp":"1. The claim about the same thing: it is “more accurate to call Pradel a botanical Varennist,” meaning Pradel borrowed from Varenne.\n2. Pradel taking Varenne’s phrase supports that.\n3. The new fact bears on a passage idea, so “no relevance” is wrong. Borrowing a phrase does not mean Pradel left botany (not responsive). One coined phrase does not prove “supreme intelligence” (too extreme).\n**Rule to reuse:** For relevance, match the new fact to the claim about the same thing.","id":"p_carsq6_3_q7"}
]},
{"id":"p_carsq6_4","subj":"cars","type":"passage","topic":"CARS","cats":["RBT","RWT","CMP"],"title":"The Timid Critics of New Music",
"passage":"Where are the preeminent composers of America and Western Europe today? By and large, the new concert music of our time is not very good, and what is good is surely not great. Accomplished composers abound—no one disputes that—but their compositions divert us for an evening or tantalize the ear for a quarter of an hour.\n\nAcross the past century, and particularly since the 1960s, we have been enduring one of the depletions that intermittently drain a culture's inventive capacities. Such depletions resemble long winters, except that they arrive far less often and relinquish their grip far more slowly. One followed, some historians say, the great polyphonists of the late sixteenth century, and another the passing of Handel and Bach. Not every period can generate masterworks, and perhaps the decades around 1900, having yielded so many magnificent symphonies and operas, earned music a century's repose.\n\nWhatever the long history of our depletion, though, its immediate cause is plainly the universal, unquestioning reverence that critics now accord new music. What most distinguishes recent discourse about concert music from all that preceded it is its habitual reluctance to identify the deficiencies of the works our composers produce. In one recent Sunday arts section of a major national newspaper, a section that probably covers concert music more comprehensively than any other general publication, all eight reviews of premieres were favorable, though the approval was of the tepid, equivocal, evasive sort. It is difficult to imagine the same paper's critics of novels, films, plays, or even restaurants succumbing to such meekness. Yet this timidity is the norm in music criticism today. Critics have quietly redefined themselves as companions of the creative process, whose function is to encourage composers and tactfully recommend refinements. Pronouncing judgment on new works, they feel, is not their responsibility.\n\nThis mindset becomes intelligible once we consider how regularly critics have misjudged the best music of their generation. Recall the scorn heaped on Carmen, on Tchaikovsky's Violin Concerto, and on The Rite of Spring, which most contemporary reviewers denounced with exuberant contempt. Surveying the past, one can discern two archetypes of the music critic: Eduard Hanslick, the severe guardian of established forms, and Robert Schumann, the magnanimous champion of new talent. Since the Schumanns have proved right far more often than the Hanslicks, every critic now aspires to be a Schumann. Never again, critics vow, will they be humiliated as their predecessors were when Stravinsky first convulsed the concert hall. Better that a thousand mediocrities be proclaimed the next Stravinsky than that the next Stravinsky be greeted with derision or silence!\n\nThis attitude has infected the listening public, or at any rate the few million who seek out new concert music. Who can say what is good music and what is bad? they ask. Didn't Carmen fail at its premiere? Like the critics, they are fiercely determined not to join the philistine crowd who think a toddler at a piano could compose a modern sonata. No, today's lovers of new music belong, emphatically, to the enlightened circle that understands. Consequently, the more ardent their interest in music, the less they trust their own capacity to evaluate it with discernment. And so the deterioration of concert music continues, with no floor beneath it.",
"questions":[
{"q":"When the author states, “This mindset becomes intelligible once we consider how regularly critics have misjudged the best music of their generation” (paragraph 4), what idea about music critics is being conveyed?","choices":["They are indifferent to the goals of particular composers today.","They are too impressed by creativity to appreciate good music.","They are afraid to commit themselves to definite opinions.","They are unaware of the standards usually applied to music."],"ans":2,"cat":"RWT","skill":"Reasoning Within the Text","subj":"cars","diff":"M","twin":"pe4-cars:108","exp":"1. “This mindset” points back to the behavior it explains: reviews of “the tepid, equivocal, evasive sort” (lukewarm and noncommittal), and judgment that is “not their responsibility.”\n2. Past critics were wrong, so today’s critics are afraid to commit to definite opinions.\n3. Critics “encourage composers,” so indifference is the opposite. Being too impressed by creativity is a different charge than the passage makes (out of scope). Unaware of standards is never said; they know them but will not apply them (out of scope).\n**Rule to reuse:** For “what idea,” link the statement to the behavior it explains.","id":"p_carsq6_4_q1"},
{"q":"If it were demonstrated that the concert music now being produced interests most Americans, how would the passage argument be affected?","choices":["Its analogy between music and winters would be false.","Its wish for real critical debate would be encouraged.","Its discouraging conclusion would not be justified.","Its disparaging remarks would apply to more people."],"ans":3,"cat":"RBT","skill":"Reasoning Beyond the Text","subj":"cars","diff":"D","twin":"pe4-cars:109","exp":"1. Whom the claim covers: the attitude spread to “the few million who seek out new concert music,” and the more ardent (eager) their interest, “the less they trust their own capacity.”\n2. If most Americans are interested, the same disparaging (belittling) remarks now cover far more people.\n3. The winter analogy is about how depletions behave, not who listens (not responsive). More interest does not mean more debate (out of scope). More interested listeners would not lift the gloom; they would spread it (opposite).\n**Rule to reuse:** Ask first whom a claim covers; new numbers often just widen it.","id":"p_carsq6_4_q2"},
{"q":"Suppose that some critics have always expressed strong opinions about what makes a composition good or bad. This supposition implies that the passage author has probably:","choices":["correctly assessed the gullibility of the American public.","misunderstood the comments made in the newspaper reviews.","overestimated the influence of criticism on composers.","underestimated the merits of recent concert music."],"ans":2,"cat":"RBT","skill":"Reasoning Beyond the Text","subj":"cars","diff":"D","twin":"pe4-cars:110","exp":"1. The author’s cause claim: the “immediate cause” of the depletion (creative slump) is “plainly” critics’ unquestioning reverence.\n2. If bold critics have always existed, earlier depletions came with bold critics too. Then timid critics may not drive the depletion, so the author overrated criticism’s influence on composers.\n3. The public’s gullibility (being easily fooled) is not what the supposition tests (out of scope). The eight reviews would still read the same (out of scope). The quality of recent music is not touched (out of scope).\n**Rule to reuse:** When new facts hit a cause claim, the author overrated that cause.","id":"p_carsq6_4_q3"},
{"q":"If the smartphone industry operated under conditions analogous to those described in the passage, which result would be most predictable?","choices":["Manufacturers would try to hide whatever problems were associated with a model.","Consumers would compare the models by relying on personal experience.","Consumer advocates would report the defects of unreliable models.","Smartphone ratings would emphasize the advantages of each model."],"ans":3,"cat":"RBT","skill":"Reasoning Beyond the Text","subj":"cars","diff":"M","twin":"pe4-cars:111","exp":"1. Map the roles: critics judge, composers make, listeners buy. In the passage the judges praise everything; “all eight reviews” were favorable.\n2. For smartphones the judges are the raters, so ratings would emphasize each model’s advantages.\n3. Hiding problems puts the makers in the critics’ role (wrong role). Consumers relying on their own experience is the opposite: listeners “trust their own capacity” less. Advocates reporting defects is the opposite of timid judging.\n**Rule to reuse:** For analogies, map the roles first: who judges, who makes, who buys.","id":"p_carsq6_4_q4"},
{"q":"The passage implies that relative to music critics, film critics are:","choices":["more forthright.","more respected.","less pretentious.","less qualified."],"ans":0,"cat":"CMP","skill":"Foundations of Comprehension","subj":"cars","diff":"E","twin":"pe4-cars:112","exp":"1. The trait criticized: music critics’ “meekness” and “timidity.”\n2. It is “difficult to imagine” the paper’s film critics “succumbing to such meekness.” Flip the trait: film critics are more forthright (direct).\n3. Respect, pretension and qualifications are never compared (out of scope).\n**Rule to reuse:** For an implied comparison, flip the trait the author criticizes.","id":"p_carsq6_4_q5"}
]}
],
"standalones":[]}
];
