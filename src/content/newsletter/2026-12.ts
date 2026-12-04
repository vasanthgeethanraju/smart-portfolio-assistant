import type { NewsletterIssue } from "./types";

export const december2026: NewsletterIssue = {
  slug: "2026-12",
  number: "01",
  status: "published",
  publishedOn: "2026-12-03",
  edition: "December 2026",
  brand: "AI in the Real World",
  title: "No Driver, No Recruiter, No Scout? No problem, says AI",
  subtitle: "From Robotaxis to Résumés to the Next Messi",
  author: "Vasanth Geethan Raju",
  researchPeriod: "November 3 – December 3, 2026",
  coursework: "AIML-500 · Assignment 6.3 · Commercial Applications of AI",
  introduction: `I live in San Francisco, I'm currently looking for a job, and I'm a huge football fan. Somehow, AI has managed to find its way into all three areas of my life.

I have the Zoox app but still haven't managed to get a ride. Meanwhile, AI has already found a job as a recruiter and is now helping football clubs scout their next superstar.

In this edition, we'll explore three recent commercial AI developments across transportation, recruitment, and sports, examining how they are transforming business operations, decision-making, and our everyday lives.`,
  articles: [
    {
      id: "transportation",
      industry: "Transportation",
      title: "Dude, Where's My Robotaxi?",
      company: "Zoox",
      metadata: [{ label: "Latest Update", value: "December 1, 2026" }],
      image: {
        src: "/newsletter/2026-12/transportation.jpg",
        alt: "A Zoox robotaxi traveling along a street in Las Vegas",
        caption: "Zoox in Las Vegas; contextual photograph.",
        credit: "Victor Svistunov / Unsplash",
        sourceUrl: "https://unsplash.com/photos/autonomous-vehicle-driving-on-a-city-street-WHVn6Qid6Hs",
        license: "Unsplash License",
        licenseUrl: "https://unsplash.com/license",
      },
      whatsNew: `Amazon-backed Zoox expanded its autonomous ride-hailing service to nearly all of San Francisco, including neighborhoods such as the Sunset, Richmond, Haight, and Bernal Heights. The expansion also introduced longer operating hours, from 7 AM to 2 AM daily. However, rides remain limited to selected participants in the Zoox Explorers program (Self Drive News, 2026; Swan, 2026).

Although this expansion is not the release of a new AI model, it represents an expansion of an existing commercial AI application into a larger urban service area, allowing Zoox to evaluate its technology under more diverse real-world conditions.

Unlike traditional taxis, Zoox vehicles are designed specifically for autonomous transportation, with a passenger-focused cabin rather than a traditional driver's seat (Zoox, n.d.).`,
      business: `Autonomous vehicles use AI to interpret their surroundings, recognize road users, anticipate movements, and make driving decisions without a human driver.

For Zoox, expanding its service area creates opportunities to reach more customers and collect feedback before scaling its commercial operations. The company can use trip demand, passenger feedback, and vehicle performance data to inform decisions about fleet allocation, operating hours, and future expansion.

For example, increased evening demand in the Sunset could help Zoox determine where additional vehicles are needed.

As the technology matures, Zoox could expand its service to additional cities and offer more personalized passenger experiences.

The technology could eventually reduce dependence on human drivers, but vehicle maintenance, safety, traffic congestion, and competition from established companies such as Waymo, Uber, and Lyft remain significant challenges.`,
      myTake: `I've seen Zoox vehicles around San Francisco, and they look pretty unusual! What caught my attention was the idea of enjoying a ride with friends in a vehicle that feels more like a little party car than a traditional taxi.

I downloaded the app a while ago, but I'm still waiting for approval to take my first ride.

Personally, I trust autonomous vehicles and believe they could positively transform urban transportation. However, I've also noticed how autonomous vehicles can sometimes contribute to traffic congestion on SF's busy streets.

I'm particularly interested in seeing how Zoox differentiates itself from Waymo and attracts customers who already use Uber and Lyft.`,
    },
    {
      id: "recruitment",
      industry: "Recruitment and Human Resources",
      featureLabel: "Recruitment",
      title: "AI Got a Job Before I Did.",
      company: "Joveo",
      metadata: [
        { label: "Product", value: "Tandem AI Recruiting Agent" },
        { label: "Release Date", value: "November 17, 2026" },
      ],
      image: {
        src: "/newsletter/2026-12/recruitment.jpg",
        alt: "Hands typing on a laptop beside a desktop monitor",
        caption: "Contextual workplace photograph; not the Tandem interface.",
        credit: "Glenn Carstens-Peters / Wikimedia Commons",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:Person_using_macbook.jpg",
        license: "CC0 1.0",
        licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      },
      whatsNew: `Joveo launched Tandem, an AI recruiting agent that allows hiring teams to describe their recruitment needs using everyday language. The platform can then create job descriptions, discover candidates, conduct initial screening and interviews, and coordinate interview appointments.

Interestingly, Joveo states that Tandem provides applicants with progress updates and leaves rejection and final hiring decisions to humans (Nawapet, 2026).`,
      business: `Recruiters traditionally spend considerable time reviewing applications, contacting candidates, conducting initial interviews, and coordinating schedules. Tandem brings these activities into a single AI-assisted workflow.

For example, a technology company looking for a full-stack engineer could specify its technical requirements, allow Tandem to identify suitable candidates, and review the resulting candidate scorecards.

This could reduce administrative work, shorten recruitment timelines, and allow recruiters to spend more time building relationships with qualified candidates.

In the future, AI recruiting agents could help smaller companies manage recruitment at scale without significantly expanding their HR teams.

However, AI systems can reflect biases in their training data or the criteria provided by employers. Companies should regularly evaluate screening accuracy, fairness, and candidate experience rather than relying entirely on automated scores.`,
      myTake: `As someone currently searching for a software engineering job, I sometimes wonder whether my résumé reaches a human at all.

I've experienced automated assessments immediately after applying, instant rejections, and recruiters ghosting me. To be fair, that last one is usually human behavior!

I also use AI almost every day to improve my résumé, discover opportunities, and prepare applications.

While I understand the benefits of AI-assisted screening, I still prefer speaking with a human recruiter. A recruitment conversation is not just about answering standard questions. It is also an opportunity to understand the company, its culture, and the people I might work with.

AI can assist with recruitment, but humans should always have the final say.`,
    },
    {
      id: "sports",
      industry: "Sports and Football Analytics",
      featureLabel: "Football",
      tabLabel: "Kognia",
      title: "Can AI Find the Next Messi?",
      company: "Kognia Sports Intelligence",
      metadata: [
        { label: "Product", value: "Advanced Player Search" },
        { label: "Release Date", value: "November 25, 2026" },
      ],
      image: {
        src: "/newsletter/2026-12/messi-psg-2017.jpg",
        alt: "Rear view of Lionel Messi in Barcelona's number 10 jersey with a football during the Barcelona–PSG match in March 2017",
        caption: "Barça 6 - PSG 1; Dimecres 8 de març de 2017.",
        credit: "Hugo Pérez Marsol / Wikimedia Commons",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:Bar%C3%A7a_6_-_PSG_1;_Dimecres_8_de_mar%C3%A7_de_2017_-_33299590596.jpg",
        originalSourceUrl: "https://www.flickr.com/photos/hugoperezmarsol/33299590596/",
        modifications: "Resized and cropped for display.",
        objectPosition: "25% 50%",
        license: "CC BY 2.0",
        licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
      },
      whatsNew: `Kognia introduced Advanced Player Search, a recruitment feature that allows football clubs to identify players based on tactical requirements and prioritize the performance metrics that matter most to their playing philosophy.

Kognia uses computer vision, an AI technology that analyzes video footage, and deep learning to identify player movements, positioning, and tactical behaviors (Kognia Sports Intelligence, n.d.). Its November update also connects performance statistics with match footage, allowing analysts to examine the context behind the numbers (Kognia Sports Intelligence, 2026).`,
      business: `Football scouting traditionally involves watching matches, reviewing statistics, and evaluating whether players fit a team's tactical system. AI can help scouts narrow their search before conducting detailed evaluations.

For example, a possession-based football club could prioritize midfielders who create passing options, maintain possession, and move effectively without the ball rather than focusing only on goals and assists.

This could reduce scouting workload, help clubs discover overlooked talent, and support better decisions when investing millions in player transfers. Smaller clubs could also benefit if these tools make advanced scouting more affordable.

In the future, combining tactical analysis with longitudinal player performance data could help clubs make more informed decisions about player development and recruitment.

However, AI analysis depends on the quality and coverage of available footage and data. Statistics cannot fully capture creativity, leadership, motivation, or the personal circumstances influencing a player's performance.`,
      myTake: `My football journey started with FIFA 2004, and by FIFA 2006, I had fallen in love with FC Barcelona and Lionel Messi. Yes, a video game started it all!

As a Barcelona fan, I think of players such as Philippe Coutinho and Antoine Griezmann as examples of talented footballers whose individual abilities did not always translate into the expected tactical fit at Barcelona.

I believe AI can identify patterns that human scouts might overlook. However, coaches and sporting directors should always make the final decision because football involves much more than measurable statistics.

As for finding the next Messi? AI can certainly try, but good luck with that. There is only one Messi!`,
    },
  ],
  comparison: {
    title: "Three Industries. One Common Transformation.",
    caption: "Illustrative comparison. Potential impacts, not measured performance results.",
    rows: [
      {
        industry: "Transportation",
        before: "Human-driven ride",
        withAI: "Autonomous ride",
        impact: "Fleet efficiency and service coverage",
      },
      {
        industry: "Recruitment",
        before: "Manual screening",
        withAI: "AI-assisted screening",
        impact: "Recruitment efficiency and candidate evaluation",
      },
      {
        industry: "Football",
        before: "Traditional scouting",
        withAI: "AI-assisted tactical analysis",
        impact: "Player discovery and transfer decisions",
      },
    ],
  },
  conclusion: `These three developments demonstrate how AI is changing businesses in very different industries. Zoox is expanding autonomous transportation, Joveo is automating recruitment workflows, and Kognia is supporting football scouting and player evaluation.

Despite their differences, all three applications share a common goal: using technology to improve efficiency and decision-making.

The challenge is ensuring that these systems remain reliable, fair, and accountable as businesses expand their use of AI. Technology can support better decisions, but human judgment remains essential.

For now, I'll continue waiting for my Zoox ride, applying for jobs, and watching Messi.

See you in the next edition!`,
  references: [
    {
      id: "kognia-update",
      citation: "Kognia Sports Intelligence. (2026, November 25). Kognia platform updates: November 2026.",
      url: "https://www.kogniasports.com/post/kognia-platform-updates-november-2026",
    },
    {
      id: "kognia-data",
      citation: "Kognia Sports Intelligence. (n.d.). Tactical data for football clubs.",
      url: "https://www.kogniasports.com/kognia-data",
    },
    {
      id: "joveo",
      citation: "Nawapet, N. (2026, November 17). Joveo launches Tandem, the AI recruiting agent that turns prompts into hires. Joveo.",
      url: "https://www.joveo.com/press/joveo-launches-tandem-the-ai-recruiting-agent-that-turns-prompts-into-hires/",
    },
    {
      id: "self-drive-news",
      citation: "Self Drive News. (2026, December 1). Zoox expands San Francisco robotaxi service across most of the city.",
      url: "https://selfdrivenews.com/zoox-san-francisco-robotaxi-service-expansion/",
    },
    {
      id: "chronicle",
      citation: "Swan, R. (2026, December 2). Zoox is expanding throughout San Francisco. Here's where the robotaxis can take you. San Francisco Chronicle.",
      url: "https://www.sfchronicle.com/sf/article/zoox-san-francisco-expansion-robotaxis-22560812.php",
    },
    {
      id: "zoox",
      citation: "Zoox. (n.d.). Experience Zoox in San Francisco.",
      url: "https://zoox.com/san-francisco",
    },
  ],
  aiDisclosure: `I used ChatGPT to identify recent commercial AI developments, assist with research, organize the newsletter, and improve the grammar and flow of my original personal insights.

I used OpenAI Codex to assist with implementing the interactive newsletter webpage, responsive design, and PDF print layout within my existing professional portfolio website.

The personal experiences and opinions expressed in this newsletter are my own. I reviewed the content, references, and final presentation before submission.`,
};
