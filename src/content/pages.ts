import type { ContentSection, PublicLink } from '@/api/public/types'

type StaticSection = ContentSection & { id?: string; photos?: string[] }

export interface StaticPage {
  title: string
  subtitle?: string
  bannerPhoto?: string
  bannerLogo?: string
  intro?: string
  sections?: StaticSection[]
  links?: (PublicLink & { image?: string })[]
}

const link = (label: string, url: string, image?: string) => ({ label, url, image })
const section = (heading: string, ...paragraphs: string[]): ContentSection => ({
  heading,
  paragraphs,
})
// The HTML here is authored with the site, primarily for inline links and embeds.
const rich = (heading: string, html: string): ContentSection => ({ heading, html, paragraphs: [] })

export const departments = [
  { id: 'chair', label: 'Chair', email: 'chair@bulsca.co.uk' },
  { id: 'secretary', label: 'Secretary', email: 'secretary@bulsca.co.uk' },
  { id: 'treasurer', label: 'Treasurer', email: 'treasurer@bulsca.co.uk' },
  { id: 'development', label: 'Development Officer', email: 'clubdevelopment@bulsca.co.uk' },
  { id: 'recruitment', label: 'Recruitment Officer', email: 'clubrecruitment@bulsca.co.uk' },
  { id: 'data', label: 'Data Manager', email: 'data@bulsca.co.uk' },
  { id: 'championships', label: 'Championships Coordinator', email: 'championships@bulsca.co.uk' },
  { id: 'social', label: 'Communication Officer', email: 'social@bulsca.co.uk' },
  { id: 'welfare', label: 'Welfare Officer', email: 'welfare@bulsca.co.uk' },
  { id: 'league', label: 'League Team', email: 'league@bulsca.co.uk' },
  { id: 'judges', label: 'Judges Panel', email: 'bulscajudgespanel@bulsca.co.uk' },
]

const welfareMark = '/storage/photos/welfare2.svg'

export const pages: Record<string, StaticPage> = {
  about: {
    title: 'About',
    subtitle: 'A tale as old as time...',
    sections: [
      rich(
        'BULSCA',
        `<p>The British Universities Life Saving Clubs' Association (BULSCA) acts as the governing body for, and oversees competitive lifesaving between, university clubs. Our competitions test lifesaving athletes on their prioritisation, rescue skills, fitness, first aid knowledge and ability to adapt and show initiative in an emergency. Swimming speed and endurance, while helpful, do not necessarily make a good lifesaver!</p>
        <p>Lifesaving competition happens locally – between clubs, and amongst RLSS UK Branches, regionally, inter-university (the BULSCA League competitions), up to nationally (the RLSS UK National Lifesaving Championships / RLSS UK National Speed Championships) and internationally (the <a href="http://www.ilsf.org/content/lifesaving-world-championships-rescue-series" rel="noopener noreferrer">Lifesaving World Championships – Rescue Series</a>). Events occur in swimming pools, in lakes or still water sites, or on beaches at the sea!</p>
        <p>Through the use of Simulated Emergency Response Competitions (SERCs), sometimes called initiatives, competitors are tested to treat or rescue as many casualties, as effectively as they can, within the allotted time. Marks are awarded for speed of treatment/rescue, quality of treatment/rescue, casualty care, aftercare, as well as ensuring emergency assistance is en route.</p>
        <p>Competitors demonstrate their fitness and lifesaving skill through a line (rope) throw relay, swim and tow relay, and other speed events dictated by the <a href="http://www.rlss.org.uk/" rel="noopener noreferrer">RLSS UK</a> or <a href="http://www.ilsf.org/content/competitive-lifesaving" rel="noopener noreferrer">International Life Saving Federation</a> rulebooks.</p>
        <p>As an organisation, BULSCA is well-placed to form a link between its members and lifesaving organisations, promoting student interests and accessing support from the <a href="http://www.rlss.org.uk/" rel="noopener noreferrer">Royal Life Saving Society UK</a>, <a href="http://www.slsgb.org.uk/" rel="noopener noreferrer">Surf Life Saving GB</a> and the <a href="http://rnli.org/" rel="noopener noreferrer">Royal National Lifeboat Institution</a>.</p>`,
      ),
      {
        ...section(
          'In the beginning',
          'Competitive lifesaving between clubs at universities across Britain began as a small collaboration between rival clubs over fifteen years ago and quickly expanded as more clubs became involved.',
          'The formation of BULSCA in 2002 was in response to this growing popularity of lifesaving sport at universities; with the university lifesaving league being established in the 2002/03 season to provide a connection between the various competitions hosted by the universities over a season.',
          'A detailed rule manual was drawn up to bring consistency between competitions in this first season. It wasn’t too long after, that BULSCA was formalised with the publication of the first BULSCA constitution, in 2004.',
          'It is now not uncommon to see 20 to 30 teams at a majority of the competitions. In addition to the BULSCA league, and in an effort to achieve British Universities and College Sport (BUCS, formerly British Universities Sports Association BUSA) recognition in the 2006/07 season, BULSCA introduced the Student Nationals, a full weekend of competition combining both speed events and traditional events.',
          'The biggest change in BULSCA happened in 2007, with the formation of a full BULSCA committee. Previously, there had been a BULSCA Chairperson who dealt with the day to day running of BULSCA, with the individual Club Captains making up the rest of a general committee. However, as BULSCA grew in size and ambition it became necessary to form the full committee, made up of a mixture of current BULSCA members and BULSCA “old boys”. The Club Captains still make up a general committee, to whom the BULSCA committee answers.',
        ),
        photos: ['/storage/photos/History1.jpg'],
      },
      {
        ...rich(
          '',
          `<p>Today the BULSCA calendar is extensive with some clubs taking part in around eight BULSCA league competitions a year, as well as RLSS Branch and National competitions, international competitions, and training events.</p>
        <p>BULSCA has previously provided volunteers for events such as the London Triathlon, the Blenheim Triathlon, the RLSS’s ‘Save a Baby’s Life’ and ‘Get Safe 4 Summer‘ campaigns, along with many more local small-scale events.</p>
        <p>Although BULSCA predominantly exists to run the league and Championships, BULSCA are making efforts to run courses which will aid our members through their time in lifesaving, and to encourage participation in Lifesaving and Lifesaving Sport.</p>
        <p><strong>If you would like to know more about BULSCA or want to get involved yourself, whether as a university student, a coach, or an official; please contact the current committee.</strong></p>`,
        ),
        photos: ['/storage/photos/History3.jpg'],
      },
    ],
  },
  freshers: {
    title: 'Freshers',
    subtitle: 'Welcome to university lifesaving!',
    bannerPhoto: '/storage/photos/freshers/fresher_banner.jpeg',
    sections: [
      rich(
        'Welcome',
        `<p class="text-sm">Jump to: <a href="#clubs">Clubs</a>, <a href="#gallery">Gallery</a>, <a href="#faq">FAQ</a></p>
        <p>to the British Universities Lifesaving Clubs Association (BULSCA) Freshers' page! We are the national governing body for university lifesaving clubs in the UK. We are here to help you find your nearest university lifesaving club, and to provide you with all the information you need to get involved in lifesaving at university.</p>`,
      ),
      {
        ...rich(
          'Lifesaving?',
          `<p>Lifesaving is a sport that combines swimming, lifesaving and first aid. It is a fun and sociable sport that provides a great way to keep fit and make new friends. Lifesaving is a great way to develop your swimming, first aid skills, and to learn how to save lives. as well as a great way to get involved in university life and to try something new. <br> Check out the video below from the Royal Life Saving Society UK to find out more about lifesaving.</p>
        <iframe class="aspect-video w-full border-0" src="https://www.youtube-nocookie.com/embed/5Jz1vySXorw?si=RaieqnAttSfZUdNE" title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share;" allowfullscreen="" loading="lazy"></iframe>`,
        ),
        id: 'lifesaving',
      },
      {
        heading: 'Gallery',
        paragraphs: [],
        id: 'gallery',
        photos: [
          '/storage/photos/freshers/freshers (1).jpeg',
          '/storage/photos/freshers/freshers (2).jpeg',
          '/storage/photos/freshers/freshers (3).jpeg',
          '/storage/photos/freshers/freshers (4).jpeg',
          '/storage/photos/freshers/freshers (5).jpeg',
          '/storage/photos/freshers/freshers (6).jpeg',
          '/storage/photos/freshers/freshers (7).jpeg',
          '/storage/photos/freshers/freshers (8).jpeg',
        ],
      },
      {
        ...rich(
          'FAQ',
          `<details name="freshers-faq">
          <summary>Do I need to be able to swim?</summary>
          <p>Sort of. On the first aid side you don't need to be able to swim at all. However, on the swimming side we recommend that you can swim at least one length (25m) of a pool without stopping.</p>
        </details>
        <details name="freshers-faq">
          <summary>Is this the same as Lifeguarding?</summary>
          <p>Lifesaving crosses with Lifeguarding in many ways, however its also different in that we regularly train, compete and hold socials within individual clubs and across competitions. It an excellent way to maintain your lifeguarding skills or become one, with clubs running NPLQ's all year round.</p>
        </details>
        <details name="freshers-faq">
          <summary>There isn't a club at my university?</summary>
          <p>We're sorry to hear that, but if you get in touch with our Club Development manager they can help you to find a local club, or organise the process of setting up a club with your univesity and local RLSS branch. You can contact them using <a href="/contact-form?department=development">our contact form</a></p>
        </details>
        <details name="freshers-faq">
          <summary>I have a disability / long term health condition, is lifesaving accessible to me?</summary>
          <p>Yes, we strive to make lifesaving inclusive to all and can implement reasonable adjustments to ensure your access. Please check out the <a href="/welfare">welfare page</a> of the website and if you have any questions reach out to our friendly welfare officer using <a href="/contact-form?department=welfare">our contact form</a></p>
        </details>`,
        ),
        id: 'faq',
      },
    ],
  },
  involved: {
    title: 'Get Involved',
    subtitle: "You don't just have to compete!",
    links: [
      link('Clubs', '/get-involved/clubs', '/storage/photos/DSC_0410.jpg'),
      link('Create a Club', '/get-involved/clubs/create', '/storage/photos/DSC_0348.jpg'),
    ],
    sections: [
      section(
        'Me?',
        'BULSCA runs purely through student clubs and volunteers.',
        "If you are interested in volunteering your time, you don't have to be on the committee - you can help out by coming along to competitions and judging, officiating, timekeeping, acting as a casualties or one of many other roles that are required to run a competition! If you are interested in changing the face of BULSCA by joining the committee, then get in contact with us! With the many roles available on the committee, you'll certainly find a role that suits.",
        "If you are interested in entering a team into a competition, whether as a university or a local club, then get in contact with the competition organiser or with the committee. Once you've been to one competition, we're sure you'll be hooked.",
      ),
    ],
  },
  'create-club': {
    title: 'Create a Club',
    subtitle: 'Looking to form a club at your Uni?',
    sections: [
      rich(
        'Getting started',
        `<p>If you are a current university student looking to set up a new lifesaving club, then contact the Recruitment Officer using <a href="/contact-form?department=recruitment">our contact form</a>.</p>`,
      ),
    ],
  },
  competitions: {
    title: 'Competitions',
    subtitle: 'At the heart of BULSCA',
    links: [
      link('Current League', '/competitions/league', '/storage/photos/IMG_4946.JPG'),
      link('Championships', '/competitions/championships', '/storage/photos/DSC_0016.jpg'),
      link('Previous Leagues', '/competitions/previous-leagues'),
    ],
    sections: [
      section(
        'What makes a BULSCA Competition?',
        'BULSCA league competitions are all about enjoying the experience of competing, putting the skills you learn into practice and making new friends! Competitions provide the perfect opportunity for lifesavers to demonstrate their skills as a team and to see how they respond under pressure. Each league competition consists of two elements - SERCs and Speeds. Competitions are followed by food, results and a social - a great opportunity to make new friends, share knowledge, and celebrate successes!',
      ),
      {
        ...rich(
          'SERCs Simulated Emergency Response Competitions',
          `<p>SERCs are the ultimate test of lifesavers’ skills, teamwork, and knowledge. <br> They carry greater weighting in the overall competition scoring than the speed events.</p>
        <p>In a set time, between two and three minutes, a team of four must assess the situation and then respond by rescuing and treating any number of casualties. A good team will prioritise the different casualties, treating those with the greatest need first.</p>
        <p>The scope of the incident depends largely on the writer’s imagination; in the past, incidents have ranged from the conventional drowning in a pool, or choking in a restaurant, to the more extreme such as a plane crash, a climbing accident or a ship sinking.</p>`,
        ),
        photos: ['/storage/photos/DSC_1201.jpg'],
      },
      {
        ...rich(
          'Speeds',
          `<p>League competitions also consist of team speed relays. Speed events test the fitness of a lifesaver and their ability to use their skills quickly.</p>
        <p>Events include a Line Throw Relay, a Swim and Tow relay, and one additional speed event of the hosting club’s choice from the list below. Full details for each event can be found in the BULSCA Competition Manual.</p>
        <p>All BULSCA league competitions consist of a 4x12m Line throw and a 4x100m Swim &amp; Tow Relay. <br>The competition organiser can then choose one other event to count towards the league:</p>`,
        ),
        bullets: ['a 4x50m Obstacle Relay', 'a 4x25m Manikin Carry Relay', 'a 4x50m Medley Relay.'],
        photos: ['/storage/photos/DSC_0335.jpg'],
      },
    ],
  },
  welfare: {
    title: 'Welfare',
    bannerLogo: welfareMark,
    sections: [
      {
        ...rich(
          'Welcome',
          `<p>to the Welfare Section of the BULSCA website where we have information, resources and contact information.</p>
        <p>The BULSCA committee appoints a welfare and inclusion officer who is responsible for competition access, welfare and inclusion. The Welfare Officer can be contacted using <a href="/contact-form?department=welfare">our contact form</a> and you can meet them and the rest of the committee <a href="/get-involved/committee">here</a>.</p>`,
        ),
        id: 'welcome',
      },
      rich(
        '',
        `<p>We want university lifesaving to be a welcoming place for all and have a <strong>zero-tolerance</strong> policy for bullying, discrimination and harassment. Our approach to Diversity and Inclusion is outlined in our policy <a href="/resources/view/c1f8e739-5c93-4d5a-9341-f5a27632c12b">here</a>. However, welfare and inclusion are part of the culture of BULSCA. This means being considerate in the way we treat, communicate and involve one another in all our encounters.</p>
        <p>If you have any questions or concerns, or simply want to discuss any matter related to welfare or inclusion, please get in touch with the welfare officer using the contact form above.</p>`,
      ),
    ],
    links: [
      link('Support and Reporting', '/welfare/support-and-reporting'),
      link('Inclusion and Accessibility', '/welfare/inclusion-and-accessibility'),
    ],
  },
  support: {
    title: 'Support and Reporting',
    bannerLogo: welfareMark,
    sections: [
      {
        ...rich(
          'Mental health and wellbeing',
          `<p>Struggling with your mental health can be incredibly difficult and isolating but there is help available. Please remember to reach out to someone you trust.</p>
        <p>If you feel you need to speak to someone about your wellbeing or mental health these resources can be accessed immediately:</p>
        <p><strong><u>Samaritans</u> can be contacted anytime for free on 116 123 or by emailing <a href="mailto:jo@samaritans.org">jo@samaritans.org</a>, <u>Shout Textline</u> can be contacted via text: Text ‘SHOUT’ to 85258 24/7.</strong></p>
        <p>For urgent medical help, call 111. In an emergency, call 999.</p>`,
        ),
        photos: ['/storage/photos/welfare1.png'],
      },
      rich(
        '',
        `<p>Trying to find the right support can be overwhelming, especially in times of difficulty. Please remember to reach out to someone you trust. If you aren’t sure who to speak to please <a href="/contact-form?department=welfare">contact the Welfare Officer</a> for further guidance. Reaching out to someone is a difficult but often a great first step.</p>`,
      ),
      rich(
        'Mental Health and Wellbeing',
        `<ul>
          <li><a href="https://www.studentminds.org.uk/" rel="noopener noreferrer">https://www.studentminds.org.uk/</a></li>
          <li><a href="https://www.youngminds.org.uk/" rel="noopener noreferrer">https://www.youngminds.org.uk/</a></li>
          <li><a href="https://www.themix.org.uk/" rel="noopener noreferrer">https://www.themix.org.uk/</a></li>
          <li><a href="https://www.mind.org.uk/" rel="noopener noreferrer">https://www.mind.org.uk/</a></li>
        </ul>`,
      ),
      rich(
        'Sexual Assault and Harassment',
        `<ul>
          <li><a href="https://rapecrisis.org.uk/" rel="noopener noreferrer">https://rapecrisis.org.uk/</a></li>
          <li><a href="https://www.victimsupport.org.uk/" rel="noopener noreferrer">https://www.victimsupport.org.uk/</a></li>
        </ul>`,
      ),
      rich(
        'Support for Minority Groups',
        `<ul>
          <li><a href="https://switchboard.lgbt/" rel="noopener noreferrer">https://switchboard.lgbt/</a></li>
          <li><a href="https://www.blackmindsmatteruk.com/" rel="noopener noreferrer">https://www.blackmindsmatteruk.com/</a></li>
          <li><a href="https://www.scope.org.uk/" rel="noopener noreferrer">https://www.scope.org.uk/</a></li>
          <li><a href="https://mermaidsuk.org.uk/" rel="noopener noreferrer">https://mermaidsuk.org.uk/</a></li>
        </ul>`,
      ),
      rich(
        'University Support',
        `<p>Each of your respective universities has their own well-being services; if you are struggling to find these, they are linked below:</p>
        <ul class="grid grid-cols-2 gap-x-4 md:grid-cols-3">
          <li><a href="https://intranet.birmingham.ac.uk/student/your-wellbeing/index.aspx">Birmingham</a></li>
          <li><a href="https://warwick.ac.uk/services/wss/">Warwick</a></li>
          <li><a href="http://www.bristol.ac.uk/students/support/wellbeing/request-support/services/">Bristol</a></li>
          <li><a href="https://www.nottingham.ac.uk/studentservices/services/support-and-wellbeing-service.aspx">Nottingham</a></li>
          <li><a href="https://www.ox.ac.uk/students/welfare">Oxford</a></li>
          <li><a href="https://www.swansea.ac.uk/student-support-services/">Swansea</a></li>
          <li><a href="https://www.plymouth.ac.uk/student-life/services/student-services/counselling">Plymouth</a></li>
          <li><a href="https://www.southampton.ac.uk/edusupport/mental_health_and_wellbeing/index.page">Southampton</a></li>
          <li><a href="https://www.lboro.ac.uk/services/cds/wellbeing/mental-health/">Loughborough</a></li>
          <li><a href="https://www.sheffield.ac.uk/departments/student-support-services#overview">Sheffield</a></li>
          <li><a href="https://www.durham.ac.uk/colleges-and-student-experience/student-support-and-wellbeing/">Durham</a></li>
        </ul>`,
      ),
      {
        ...rich(
          'Reporting Welfare Concerns',
          `<p>We all have a <strong>responsibility</strong> to look out for each other. If something does not seem right please do raise it as a concern. This is the best way to ensure our community and its members are safe and supported. There are two ways in which you can raise a concern or report a welfare issue:</p>
        <p>The first is to contact the Welfare Officer using <a href="/contact-form?department=welfare">our contact form</a>. This way is by nature not confidential but you can provide as many or as few details as you would like to. This will be followed up and dealt with in line with both our policies and your wishes.</p>
        <p>Alternatively, suppose you would simply like to draw the Welfare Officer’s attention to an issue or incident without providing any personal details. In that case, you can do so using the reporting form below:</p>
        <iframe class="h-[40rem] w-full max-w-3xl border-0" src="https://docs.google.com/forms/d/e/1FAIpQLScDnXdmT9k1Xfa95ufxWe0AYQi1rdAw6nPOE2MUiQpsizXheA/viewform" loading="lazy" title="Welfare reporting form"></iframe>
        <p>Please be aware that the use of the welfare reporting form does not initiate disciplinary action. It provides the opportunity for further support and signposting and the opportunity to raise an issue you feel exists within the organisation without providing specific details.</p>`,
        ),
        id: 'report-now',
      },
    ],
  },
  inclusion: {
    title: 'Inclusion and Accessibility',
    bannerLogo: welfareMark,
    sections: [
      {
        ...rich(
          'Inclusion and Accessibility',
          `<p>In line with the BULSCA inclusion policy, we have a duty to make reasonable adjustments for participants with a disability or long-term health condition (as defined under the 2010 Equality Act).</p>
        <p>Adjustments are assessed against the extent to which they remove a barrier to accessing the sport and do not exist to provide a competitive advantage. Decisions on adjustments are made in conjunction with the participant, the welfare officer and the judging panel to ensure they are effective.</p>
        <p>The adjustment process is outlined in the document below. If you have any further questions or access requests please <a href="/contact-form?department=welfare">contact the welfare officer</a>.</p>`,
        ),
        photos: ['/storage/photos/welfare3.png'],
      },
      {
        heading: 'Example Adjustments',
        paragraphs: [],
        bullets: [
          'Outer lane allocation for easy access out/in the water',
          'Visual cues for starting races',
          'Large print available for the printed SERC brief',
          'Provisions for quieter spaces away from poolside',
        ],
      },
      rich(
        'Resources',
        `<ul>
        <li><a href="/resources/view/c1f8e739-5c93-4d5a-9341-f5a27632c12b">Diversity and Inclusions Policy</a> <small>Click to download</small></li>
        <li><a href="/resources/view/b6b827f2-42b6-4ed4-a11e-1e67441e987b">Adjustment Guidance</a> <small>Click to download</small></li>
      </ul>`,
      ),
    ],
  },
  contact: {
    title: 'Contact',
    sections: [
      section(
        'Contact',
        "If you've got a question or enquiry then someone at BULSCA will be happy to help. Have a quick glance at the options below and send of your questions. If you're unsure where to send it then the Chair is alway the best bet!",
      ),
      rich(
        'Chair',
        `<p>The Chair is responsible for overseeing the organisation of BULSCA and is the point of contact for external organisations such as the RLSS UK and SLS GB. The Chair can be contacted <a href="/contact-form?department=chair">here</a></p>`,
      ),
      rich(
        'Secretary',
        `<p>The Secretary is responsible for maintaining and updating the list of minutes for BULSCA GM, AGM and committee meetings. They are also the point of contact if a complaint is made to BULSCA. The Secretary can be contacted <a href="/contact-form?department=secretary">here</a></p>`,
      ),
      rich(
        'Treasurer',
        `<p>The Treasurer is responsible for overseeing the financial management of BULSCA and is the point of contact for claim forms and sponsorship inquiries. The Treasurer can be contacted <a href="/contact-form?department=treasurer">here</a></p>`,
      ),
      rich(
        'Development Officer',
        `<p>The Development Officer is integral in assisting new and existing clubs to develop their members. The Development Officer is also responsible for organising Judges courses and development workshops for all clubs throughout the year. The Development Officer can be contacted <a href="/contact-form?department=development">here</a></p>`,
      ),
      rich(
        'Recruitment Officer',
        `<p>The Recruitment Officer is the point of contact for anyone who is interested in setting up a new University Lifesaving Club. They are available for help and support in all areas both with club start up and in the early stages of their development. The Recruitment Officer can be contacted <a href="/contact-form?department=recruitment">here</a></p>`,
      ),
      rich(
        'Data Manager',
        `<p>The Data Manager is responsible for updating the website (this cool site you're looking at now!) and associated pages with regards to rules and regulations relating to BULSCA competitions. The Data Manager also maintains the scoring and results of competitions run as part of the annual BULSCA League. The Data Manager can be contacted <a href="/contact-form?department=data">here</a></p>`,
      ),
      rich(
        'Championships Coordinator',
        `<p>The Championships Coordinator is responsible for organising the annual BULSCA Student Championships. The Championships Coordinator can be contacted <a href="/contact-form?department=championships">here</a></p>`,
      ),
      rich(
        'Communication Officer (Social Media)',
        `<p>The Communication Officer is responsible for managing the content of the website. They are also responsible for distributing information to the members of BULSCA regarding competitions, events, volunteering opportunities or other such matters. The Communication Officer can be contacted <a href="/contact-form?department=social">here</a></p>`,
      ),
      rich(
        'Welfare Officer',
        `<p>The Welfare Officer is appointed each year by the BULSCA Committee and is responsible for handling any concerns regarding young people or vulnerable adults within BULSCA. The Welfare Officer can be contacted <a href="/contact-form?department=welfare">here</a></p>`,
      ),
      rich(
        'League',
        `<p>The league email forwards to the Chair, Secretary and Data Manager and is for league related matters. The League email can be contacted <a href="/contact-form?department=league">here</a></p>`,
      ),
      rich(
        'Judges Panel',
        `<p>The Judges Panel is responsible for moderating SERCs and competition details among other duties. The Judges Panel can be contacted <a href="/contact-form?department=judges">here</a></p>`,
      ),
      section(
        'no-reply',
        "You wont get much out of no-reply. They've been seen only a few times. Some say that they occasionally have tea with the Bob's.",
      ),
    ],
  },
  deletion: {
    title: 'Data Deletion',
    sections: [
      rich(
        'Data Deletion Instructions',
        `<p>If you have a BULSCA login and would like your account or associated data removed, please contact us using the form below.</p>
        <p><a href="/contact-form?department=data">Request Data Deletion</a></p>
        <p>We will process your request and confirm once your data has been deleted from our systems.</p>`,
      ),
    ],
  },
  forms: {
    title: 'Forms',
    subtitle: 'Beep boop...',
    links: [
      link(
        'Club Support Fund Application',
        'https://docs.google.com/forms/d/e/1FAIpQLSfJzTHAYDHY9tJ7vENXKWBeqGSP0Qg9CBjxF-CWAhUnx1uTJA/viewform',
      ),
    ],
  },
  privacy: {
    title: 'Privacy information',
    intro: 'Find information about internal accounts and contact BULSCA with data enquiries.',
    sections: [
      section(
        'Internal accounts',
        'The existing internal-login notice describes credentials being used for authentication and access control for volunteers and committee members. Contact the Data Manager for the applicable privacy information for your use of BULSCA services.',
      ),
      section(
        'Further information',
        'A complete updated public-site privacy notice was not present in the source material available for this migration. Please contact the Data Manager for current details.',
      ),
    ],
    links: [
      link('Contact the Data Manager', '/contact-form?department=data'),
      link('Request data deletion', '/data-deletion'),
    ],
  },
  cookies: {
    title: 'Cookie information',
    intro:
      'Current cookie-policy content is not available in the legacy source provided for this migration.',
    sections: [
      section(
        'Ask for current policy details',
        'Contact the Data Manager for current information about cookies and related services. This page does not invent or replace BULSCA policy.',
      ),
    ],
    links: [
      link('Contact the Data Manager', '/contact-form?department=data'),
      link('Privacy information', '/privacy-policy'),
    ],
  },
  terms: {
    title: 'Terms of service',
    intro:
      'Current terms-of-service content is not available in the legacy source provided for this migration.',
    sections: [
      section(
        'Further information',
        'Contact BULSCA for the terms that apply to the service you are using.',
      ),
    ],
    links: [link('Contact BULSCA', '/contact'), link('Privacy information', '/privacy-policy')],
  },
}

export const championshipLinks = [
  link(
    'Champs 2026 Info',
    '/competitions/championships/2026',
    '/storage/photos/champs/2026/champs-logo.JPG',
  ),
  link(
    'Champs 2026 Entries',
    '/competitions/championships/2026#entries',
    '/storage/photos/champs/2026/champs-logo-2.JPG',
  ),
]

export const championshipSections: ContentSection[] = [
  section(
    'The Championships',
    'The BULSCA Student Championships is the highlight of the year, where clubs come together and compete in a two day competition.',
    'On the first day, the competition takes the same form as the RLSS National Speed Championships. Clubs form teams consisting of up to twelve members, who take part in various individual and relay events.',
    'The second day, takes the form of a normal league competition with the exception of the speed events. The clubs from the first day split into three teams of four, who compete in all team events.',
    'The overall Championships result is formed from the results of the first and second day combined.',
  ),
  section(
    'Saturday',
    'When everyone comes crawling back to show off just how good at swimming they truely are!',
  ),
  {
    heading: 'Individual Events',
    paragraphs: [],
    bullets: [
      '200m Obstacles',
      '12.5m Line Throw',
      '50m Manikin Carry',
      '100m Rescue Medley',
      '100m Manikin Carry with Fins',
      '100m Manikin Tow with Fins',
      '200m Super Lifesaver',
    ],
  },
  {
    heading: 'Relay Events',
    paragraphs: [],
    bullets: [
      '4 x 50m Obstacles Relay',
      '4 x 10m Line Throw Relay',
      '4 x 25m Manikin Tow Relay',
      '4 x 50m Medley',
      '4 x 50m Pool Lifesaver Relay',
    ],
  },
  section('Sunday', 'A bit more traditional...'),
  {
    heading: 'Individual Events',
    paragraphs: [],
    bullets: ['Dry SERC', 'Wet SERC', 'RNLI SERC', '4x 12m Line Throw', '4x 50m Swim & 50m Tow'],
  },
]
