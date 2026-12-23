export const filters = [
  'All',
  'Cloud & DevOps',
  'Applications',
  'WordPress',
  'Real estate',
  'Healthcare',
  'Business',
  'Professional services',
] as const
export type Filter = (typeof filters)[number]
export type Project = {
  id: string
  title: string
  category: string
  filters: Filter[]
  type: string
  summary: string
  stack: string[]
  details: [string, string][]
  url?: string
  repo?: string
  alt?: string
  featured?: boolean
}

export const projects: Project[] = [
  {
    id: 'aws',
    title: 'AWS three-tier deployment',
    category: 'Cloud infrastructure',
    type: 'Training project · PaperLive Learning · 2026',
    filters: ['Cloud & DevOps'],
    featured: true,
    summary:
      'I deployed an AWS environment that distributes traffic across EC2 instances, keeps the database separate and exposes resource metrics in CloudWatch.',
    stack: [
      'AWS',
      'EC2',
      'RDS',
      'VPC',
      'Auto Scaling',
      'ALB',
      'CloudWatch',
      'IAM',
      'Lambda',
      'SQS',
      'SNS',
    ],
    details: [
      [
        'The challenge',
        'An application running on one server depends on that machine for every request. My training brief was to separate the traffic, application and database layers so each could be managed independently.',
      ],
      [
        'How a request moves through the system',
        'I created public and private subnets in a VPC. An Application Load Balancer forwards traffic to EC2 instances in an Auto Scaling group. The application uses Amazon RDS for its database, keeping data separate from the instances that serve requests.',
      ],
      [
        'Access and monitoring',
        'I assigned IAM roles to control what AWS resources could access. I used security groups to limit connections to resources and network ACLs to control subnet traffic. I monitored resource metrics in CloudWatch.',
      ],
      [
        'Background processing',
        'I used SQS to queue work, Lambda to run code in response to events and SNS to publish notifications. Queuing a task lets background processing run independently of the web request.',
      ],
      [
        'Outcome',
        'The lab gave me a deployment with separate places to investigate a failure. For an unreachable application, I can start with load balancer target health, then check instance metrics, access rules and the path to RDS.',
      ],
    ],
  },
  {
    id: 'azure',
    title: 'Azure DevOps CI/CD pipeline',
    category: 'Release automation',
    type: 'Training project · PaperLive Learning · 2026',
    filters: ['Cloud & DevOps'],
    featured: true,
    summary:
      'I built a pipeline that runs builds and tests from Azure Repos, then deploys to Azure App Service with approval checks between environments.',
    stack: ['Azure DevOps', 'YAML', 'App Service', 'Azure Repos'],
    details: [
      [
        'The challenge',
        'A manual release relies on someone remembering which steps to run and when to ask for sign-off. I wanted the release sequence to be visible and repeatable.',
      ],
      [
        'How I built it',
        'I stored the code in Azure Repos and defined build, test and deployment stages in YAML. Separating these stages makes the run history useful when something fails. A build error and a failed test point to different next steps.',
      ],
      [
        'Who controls a release',
        'I configured Dev, Test and Production environments and added approval gates. The pipeline can wait for a reviewer before proceeding to a protected environment. Azure App Service was the deployment target.',
      ],
      [
        'Outcome',
        'A release follows the same sequence each time. A reviewer can see what ran, where a failure occurred and whether the next deployment is waiting for approval. This was a training pipeline with a production stage.',
      ],
    ],
  },
  {
    id: 'ridebasket',
    title: 'RideBasket',
    category: 'API integration',
    type: 'Freelance team project · RivalKart Logistics Pvt. Ltd. · In development',
    filters: ['Applications'],
    featured: true,
    summary:
      'I connected the customer app and admin panel to one ride service. Rider status changes now persist when an administrator refreshes the page.',
    stack: ['Kotlin', 'Jetpack Compose', 'React', 'TypeScript', 'REST APIs'],
    details: [
      [
        'The challenge',
        'A booking depends on the customer app and admin panel reading the same service data. A status change can look right on screen even when the server has not saved it.',
      ],
      [
        'What I built',
        'I used Kotlin and Jetpack Compose for map selection, pickup and destination entry, vehicle choice and ride confirmation. I built the React and TypeScript admin interface for riders, drivers, vehicles, pricing and rides.',
      ],
      [
        'How I checked the integration',
        'I connected both clients to Django REST APIs and handled session-based authentication. For a rider status update, I checked the change again after refreshing the list. That check distinguishes an on-screen update from one that the service actually saved.',
      ],
      [
        'Team responsibilities',
        'I work on the Android customer app and React admin panel. My teammate built the backend and driver app. We coordinate on API behaviour and troubleshoot build and communication issues.',
      ],
      [
        'Outcome',
        'An administrator can update a rider’s status and see the same value on reload. The customer booking flow and admin panel are still in development.',
      ],
    ],
  },
  {
    id: 'property',
    title: 'Real estate theme & plugin',
    category: 'Real estate',
    type: 'Custom WordPress project · Demo',
    filters: ['WordPress', 'Real estate'],
    featured: true,
    url: 'https://realestatetheme.infinityfreeapp.com/home/',
    repo: 'https://github.com/JAYANTOCHOUDHURY/Wordpress-RealEstate-Custom-Theme-Plugin',
    alt: 'JoyWSI homepage with waterfront properties and a price and property type filter.',
    summary:
      'I built reusable property records and search filters so agents can update a listing once and display it across the site.',
    stack: ['WordPress', 'PHP', 'JavaScript', 'Elementor'],
    details: [
      [
        'The challenge',
        'A property can appear in search results, a gallery and its own detail page. Editing each view by hand makes it easy for prices and descriptions to drift apart.',
      ],
      [
        'My implementation',
        'I created custom post types for properties and agents and used shortcodes to render the same records in different layouts. I connected enquiries to agents and surfaced the details in the WordPress dashboard.',
      ],
      [
        'Reusable tools',
        'I wrote two Elementor widgets in a custom plugin, a mortgage calculator and a property gallery. Keeping them in the plugin makes the same behaviour available on multiple pages.',
      ],
      [
        'What I’d check after deployment',
        'After a migration, I’d compare one listing across search, gallery and detail views. If only one view showed the old price, I’d check its cache and shortcode before changing the database.',
      ],
      [
        'Outcome',
        'Editors can change the underlying listing and reuse it across pages. Visitors can filter by price, type or keyword, estimate a payment and contact an agent. The source is available on GitHub.',
      ],
    ],
  },
  {
    id: 'medisafe',
    title: 'MediSafe Solutions',
    category: 'Healthcare',
    type: 'WordPress website',
    filters: ['WordPress', 'Healthcare', 'Business'],
    featured: true,
    url: 'https://medisafesolutions.in/',
    alt: 'Blue medical device catalogue homepage with product and enquiry links.',
    summary:
      'I organised a medical equipment catalogue around clinical specialties, giving hospital buyers a shorter route to relevant products and enquiries.',
    stack: ['WordPress', 'WooCommerce', 'Elementor', 'Kadence'],
    details: [
      [
        'The challenge',
        'Hospital buyers need to find instruments for a specific specialty in a catalogue that also includes supplies and furniture.',
      ],
      [
        'My implementation',
        'I worked on WooCommerce catalogue presentation and filtering. The site groups equipment by use and connects each category to product information, an enquiry option and a downloadable product profile.',
      ],
      [
        'What I’d check after deployment',
        'I’d filter the catalogue by specialty, open a product and download its profile. A working product page with a missing download would lead me to check the file path and media transfer.',
      ],
      [
        'Outcome',
        'A buyer can start with a clinical need, narrow the selection and send a specific request. The category structure also gives the business a consistent place to list new products.',
      ],
    ],
  },
  {
    id: 'aimhatch',
    title: 'AimHatch Consulting',
    category: 'Education & training',
    type: 'WordPress website',
    filters: ['WordPress', 'Business'],
    featured: true,
    url: 'https://aimhatch.com/',
    alt: 'Teal AimHatch course homepage with training imagery and a Join Now button.',
    summary:
      'I connected public course pages to a learning system where students can follow lessons, take quizzes and track their progress.',
    stack: ['WordPress', 'Elementor', 'Masteriyo LMS'],
    details: [
      [
        'The challenge',
        'Prospective students need to compare programmes. Enrolled students need to return to their course, see what they have completed and find the next lesson.',
      ],
      [
        'My implementation',
        'I built responsive course and enrolment pages in Elementor and configured Masteriyo LMS for structured lessons, multimedia materials, quizzes, dashboards and completion certificates.',
      ],
      [
        'What I’d check after deployment',
        'With a test student account, I’d complete a lesson and sign in again. If the dashboard lost the saved progress, I’d compare the lesson update response with the progress returned on the next login.',
      ],
      [
        'Outcome',
        'The public pages help visitors choose a programme. After enrolment, students have a single place to follow their progress and complete assessments, while staff can organise content by course.',
      ],
    ],
  },
  {
    id: 'dcb',
    title: 'DCB Estates',
    category: 'Real estate',
    type: 'WordPress website',
    filters: ['WordPress', 'Real estate'],
    featured: true,
    url: 'https://dcbestates.com/',
    alt: 'DCB Estates homepage with an apartment complex hero, carousel and gold enquiry button.',
    summary:
      'I linked residential and commercial property galleries to enquiry forms and WhatsApp so visitors can ask about a project while viewing it.',
    stack: ['WordPress', 'Astra', 'Elementor', 'Yoast SEO'],
    details: [
      [
        'The challenge',
        'Large property photographs help buyers compare options, but someone interested in a particular development also needs a clear way to ask for details.',
      ],
      [
        'My implementation',
        'I grouped residential, commercial and leasing services, built project pages and connected enquiry forms through Popup Maker and WhatsApp. I configured page titles, internal links and the XML sitemap.',
      ],
      [
        'What I’d check after deployment',
        'I’d open a listing on a phone, check the gallery and follow its enquiry link. If the photos loaded but the form stayed closed, I’d look for missing popup scripts or browser errors.',
      ],
      [
        'Outcome',
        'Visitors can move from a property photograph to service details and then contact the agency. The team can maintain individual project pages without reorganising the entire catalogue.',
      ],
    ],
  },
  {
    id: 'abhishek',
    title: 'Advocate Abhishek',
    category: 'Professional services',
    type: 'WordPress website',
    filters: ['WordPress', 'Professional services'],
    featured: true,
    url: 'https://advocateabhishek.co.in/',
    alt: 'Dark green legal practice homepage with a lawyer portrait and consultation button.',
    summary:
      'I structured a legal practice website around common client needs, with consultation and call options close to the service descriptions.',
    stack: ['WordPress', 'Elementor', 'Hello Elementor'],
    details: [
      [
        'The challenge',
        'A first-time visitor may know the problem they need help with but be unfamiliar with the practice’s legal terminology.',
      ],
      [
        'My implementation',
        'I worked on a responsive Elementor layout that separates civil, criminal, family and property matters. Short explanations lead into detailed service pages, with a consultation action and direct phone link.',
      ],
      [
        'What I’d check after deployment',
        'I’d check that the public phone number matches the call link on each service page. After a domain change, I’d also follow the consultation links to catch redirects back to the old host.',
      ],
      [
        'Outcome',
        'Visitors can identify a relevant service before calling, or go straight to the consultation option when they already know what they need.',
      ],
    ],
  },
  {
    id: 'kitchen',
    title: 'OK Kitchen',
    category: 'Food & e-commerce',
    type: 'WordPress website',
    filters: ['WordPress', 'Business'],
    featured: true,
    url: 'https://oksss.in/',
    alt: 'OK Kitchen food ordering homepage with meal photography and catering categories.',
    summary:
      'I worked on an ordering flow that separates individual meals from bulk and catering requests, with quantities and cart controls for online orders.',
    stack: ['WordPress', 'WooCommerce', 'Elementor', 'Astra'],
    details: [
      [
        'The challenge',
        'Ordering lunch and arranging catering involve different decisions. Customers need to see quickly which option takes them to a meal order and which takes them to a service enquiry.',
      ],
      [
        'My implementation',
        'I worked on the WooCommerce flow from menu selection and quantity changes to the cart and checkout. The homepage also gives bulk packing and catering their own entry points.',
      ],
      [
        'What I’d check after deployment',
        'On a test store, I’d change an item quantity, open another page and return to the cart. If it reset, I’d check whether the session survived and whether the host was caching the cart page.',
      ],
      [
        'Outcome',
        'Customers can put together a meal order, check quantities in the cart and continue to checkout. Larger enquiries can start with the relevant service instead.',
      ],
    ],
  },
  {
    id: 'cosmic',
    title: 'Cosmic Secrets Astrology',
    category: 'Professional services',
    type: 'WordPress website',
    filters: ['WordPress', 'Professional services'],
    url: 'https://cosmicsecretsastrology.com/',
    alt: 'Purple and gold astrology homepage with client reviews, a video player and consultation options.',
    summary:
      'I brought services, client reviews and consultation choices together so visitors can check the details before booking an appointment.',
    stack: ['WordPress', 'Kadence', 'Elementor', 'Yoast SEO'],
    details: [
      [
        'The challenge',
        'Visitors often want to understand a service, read feedback and check whether online appointments are available before making an enquiry.',
      ],
      [
        'My implementation',
        'I built responsive service layouts, integrated Google Reviews and connected the consultation actions. I configured Yoast SEO, an XML sitemap, Google Analytics and Search Console.',
      ],
      [
        'What I’d check after deployment',
        'I’d verify that the booking options load on a phone and that review widgets do not delay the consultation links. If a widget failed, I’d check its network request separately from the page response.',
      ],
      [
        'Outcome',
        'Visitors can compare services and choose an online or in-person consultation. The site owner can also review search visibility and visitor activity through the connected tools.',
      ],
    ],
  },
  {
    id: 'clouds',
    title: 'Cloudsartist21',
    category: 'Film production',
    type: 'Creative studio website',
    filters: ['Business', 'Professional services'],
    url: 'https://cloudsartist21.com/',
    alt: 'Cinematic full-screen showreel with minimal navigation for Cloudsartist21.',
    summary:
      'A showreel introduces the studio’s work, then visitors can explore individual films or photography and start a project enquiry.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    details: [
      [
        'The challenge',
        'A film studio needs to show its visual style quickly while keeping navigation and playback controls easy to find over moving footage.',
      ],
      [
        'The site experience',
        'The homepage opens with a full-screen reel and a sound toggle. Dedicated routes separate finished films, photography and behind-the-scenes material. The enquiry action remains available in the navigation.',
      ],
      [
        'What I’d check after deployment',
        'I’d test playback on a slower connection and check that navigation remains usable while the reel loads. If the video stalled, I’d inspect the size and timing of the media requests.',
      ],
      [
        'Outcome',
        'A prospective client can watch a sample, choose the type of work they need and reach the studio with a more specific brief.',
      ],
    ],
  },
  {
    id: 'agarwal',
    title: 'The Agarwal Properties',
    category: 'Real estate',
    type: 'WordPress website',
    filters: ['WordPress', 'Real estate'],
    url: 'https://theagarwalproperties.com/',
    alt: 'The Agarwal Properties homepage with aerial footage and black and gold navigation.',
    summary:
      'A commercial property site helps businesses compare offices, warehouses and industrial space by location and arrange a viewing.',
    stack: ['WordPress', 'Elementor', 'OceanWP'],
    details: [
      [
        'The challenge',
        'Businesses looking for office space and businesses looking for warehouses need different property information. Location is another early decision.',
      ],
      [
        'The site experience',
        'The homepage organises properties by use and highlights Delhi, Ghaziabad and Noida. Project pages, contact details and appointment links connect the browsing experience to the agency.',
      ],
      [
        'What I’d check after deployment',
        'I’d follow links for different cities and property types after a move. If a listing returned a 404 while the homepage worked, I’d start with its published URL and WordPress permalink settings.',
      ],
      [
        'Outcome',
        'A visitor can identify a property type and service area before requesting a viewing, giving the agent a clearer starting point for the conversation.',
      ],
    ],
  },
  {
    id: 'had',
    title: 'HAD Surgicare',
    category: 'Healthcare',
    type: 'WordPress website',
    filters: ['WordPress', 'Healthcare'],
    url: 'https://hadsurgicare.com/',
    alt: 'Surgical care homepage showing a doctor beside a consultation request form.',
    summary:
      'I placed a short consultation request beside the surgical services overview, with phone and WhatsApp as additional contact options.',
    stack: ['WordPress', 'Kadence', 'Elementor'],
    details: [
      [
        'The challenge',
        'Someone browsing on a phone may want to find a department, understand how a consultation works or speak with the care team straight away.',
      ],
      [
        'My implementation',
        'I organised service information into departments, explained the online and in-person options and built a responsive page with the enquiry form near the introduction.',
      ],
      [
        'What I’d check after deployment',
        'I’d use fictional details in a test environment and check both the form response and the receiving inbox. A confirmation on screen alone cannot establish that the request reached the team.',
      ],
      [
        'Outcome',
        'Visitors can request a consultation from the homepage or read about a department first. Contact options remain accessible on a smaller screen.',
      ],
    ],
  },
  {
    id: 'ans',
    title: 'ANS Exterior',
    category: 'Design & construction',
    type: 'WordPress website',
    filters: ['WordPress', 'Business'],
    url: 'https://ansexterior.com/',
    alt: 'Aqua ANS Exterior homepage with a facade project photograph.',
    summary:
      'I paired exterior fabrication services with project photography so customers can compare finishes before contacting the contractor.',
    stack: ['WordPress', 'Kadence', 'Elementor'],
    details: [
      [
        'The challenge',
        'Technical descriptions of cladding and facade materials can be difficult to interpret without examples of the finished work.',
      ],
      [
        'My implementation',
        'I created service sections and project galleries with short descriptions and large photographs. I used Code Snippets for layout adjustments and adapted the sections for mobile browsing.',
      ],
      [
        'What I’d check after deployment',
        'I’d open several galleries on a small screen and check image requests. If full-size photos loaded but thumbnails were missing, I’d inspect the generated image files and paths on the new host.',
      ],
      [
        'Outcome',
        'Customers can connect a named service to a completed example and use that reference when they contact the contractor.',
      ],
    ],
  },
  {
    id: 'herbs',
    title: 'Piles Herbs',
    category: 'Healthcare',
    type: 'WordPress website',
    filters: ['WordPress', 'Healthcare'],
    url: 'https://pilesherbs.com/',
    alt: 'Green herbal product website with a product introduction and enquiry actions.',
    summary:
      'I grouped product details, customer feedback and contact options so visitors can review information before making an enquiry.',
    stack: ['WordPress', 'Kadence', 'Elementor'],
    details: [
      [
        'The challenge',
        'Promotions, product descriptions and customer comments compete for attention on a small screen. Visitors need a clear route to product information.',
      ],
      [
        'My implementation',
        'I used Elementor to separate the product introduction, detail pages and testimonials. I placed phone and WhatsApp actions near the product information.',
      ],
      [
        'What I’d check after deployment',
        'I’d compare the product description and contact links on mobile and desktop after a content update. If visitors still saw the previous version, I’d check the published page and the cached response.',
      ],
      [
        'Outcome',
        'Visitors can find a product, read its description and contact the business with a question from the same browsing session.',
      ],
    ],
  },
  {
    id: 'dr',
    title: 'The DR Construction',
    category: 'Design & construction',
    type: 'Business website',
    filters: ['Business', 'Professional services'],
    url: 'https://thedrconstruction.in/',
    alt: 'The DR Construction and Interior homepage with a modern house and quote navigation.',
    summary:
      'A construction and interiors portfolio connects service descriptions to completed projects and a quote request.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    details: [
      [
        'The challenge',
        'A visitor planning a new building needs different information from someone looking to renovate an existing interior.',
      ],
      [
        'The site experience',
        'The homepage separates construction and interiors, pairs service summaries with photographs and links to a project gallery. A quote action in the navigation gives visitors a direct route to the business.',
      ],
      [
        'What I’d check after deployment',
        'I’d open a gallery directly and reload it, then follow the quote link. If a direct visit failed while homepage navigation worked, I’d check how the host maps page addresses to the application.',
      ],
      [
        'Outcome',
        'A prospective client can look at work similar to their own project and use those examples to explain the scope of a quote request.',
      ],
    ],
  },
]
