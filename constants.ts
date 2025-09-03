
import { Freelancer, Project, User, Proposal, Notification, Service, CreditRequest, Transaction, VerificationRequest, Milestone, ProjectFile, Dispute, Message, Conversation, ServiceOrder, PlatformSettings, FlaggedContent, Suggestion, IssueReport, SupportTicket, Review, PortfolioItem, SkillCertification } from './types';

export const REVIEWS: Review[] = [
    { id: 1, clientName: 'أحمد محمود', clientAvatarUrl: 'https://picsum.photos/seed/client1/100/100', rating: 5, comment: 'عمل ممتاز وسريع، أنصح بالتعامل معه.' },
    { id: 2, clientName: 'فاطمة علي', clientAvatarUrl: 'https://picsum.photos/seed/client2/100/100', rating: 4.5, comment: 'مبدع في التصميم ومتعاون جداً.' },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
    { id: 1, title: 'تصميم هوية بصرية لشركة ناشئة', description: 'تم تصميم هوية بصرية كاملة تشمل الشعار والألوان والخطوط.', skills: ['Branding', 'Figma', 'Illustrator'], images: ['https://picsum.photos/seed/p1-1/600/400', 'https://picsum.photos/seed/p1-2/600/400'] },
    { id: 2, title: 'تطوير واجهة متجر إلكتروني', description: 'تطوير واجهة أمامية متجاوبة باستخدام React.', skills: ['React', 'TypeScript', 'TailwindCSS'], images: ['https://picsum.photos/seed/p2-1/600/400'] },
];

export const AVAILABLE_CERTIFICATIONS: SkillCertification[] = [
    { id: 1, skillName: 'React Expert', badgeUrl: 'https://cdn.worldvectorlogo.com/logos/react-2.svg', provider: 'Munjiz Skill Assessments' },
    { id: 2, skillName: 'SEO Specialist', badgeUrl: 'https://cdn.worldvectorlogo.com/logos/google-analytics-4.svg', provider: 'Munjiz Skill Assessments' },
    { id: 3, skillName: 'UI/UX Design Master', badgeUrl: 'https://cdn.worldvectorlogo.com/logos/figma-1.svg', provider: 'Munjiz Skill Assessments' },
];

export const USERS: User[] = [
  { id: 1, name: 'مروان أحمد', email: 'marwan@example.com', password: 'password123', type: 'freelancer', avatarUrl: 'https://picsum.photos/seed/user1/200/200', status: 'active', createdAt: '2023-01-15', walletBalance: 1500, reservedBalance: 250, verificationStatus: 'approved', isPhoneVerified: true, isPaymentActive: true },
  { id: 2, name: 'علي حسن', email: 'ali@example.com', password: 'password123', type: 'client', avatarUrl: 'https://picsum.photos/seed/user2/200/200', status: 'active', createdAt: '2023-02-20', walletBalance: 5000, reservedBalance: 0 },
  { id: 3, name: 'فاطمة الزهراء', email: 'fatima@example.com', password: 'password123', type: 'freelancer', avatarUrl: 'https://picsum.photos/seed/user3/200/200', status: 'active', createdAt: '2023-03-10', walletBalance: 3200, reservedBalance: 800, verificationStatus: 'pending' },
  { id: 4, name: 'خالد عبد الله', email: 'khaled@example.com', password: 'password123', type: 'client', avatarUrl: 'https://picsum.photos/seed/user4/200/200', status: 'active', createdAt: '2023-04-05', walletBalance: 1200, reservedBalance: 0 },
  { id: 5, name: 'Admin User', email: 'admin@munjiz.com', password: 'MunjizAdmin_2024!', type: 'admin', avatarUrl: 'https://picsum.photos/seed/admin/200/200', status: 'active', createdAt: '2023-01-01' },
];

export const FREELANCERS: Freelancer[] = [
  { ...(USERS[0] as User), title: 'مطور واجهات أمامية وخبير React', rating: 4.9, reviewsCount: 25, skills: ['React', 'TypeScript', 'Next.js', 'Figma'], hourlyRate: 25, country: 'مصر', bio: 'مطور متخصص في بناء واجهات مستخدم سريعة وجذابة. لدي خبرة واسعة في تحويل التصاميم إلى أكواد حية.', portfolio: PORTFOLIO_ITEMS, reviews: REVIEWS, mainSpecialty: 'تطوير وبرمجة', specialty: 'تطوير واجهات أمامية', certifications: [AVAILABLE_CERTIFICATIONS[0]] },
  { ...(USERS[2] as User), title: 'مصممة جرافيك وهوية بصرية', rating: 4.8, reviewsCount: 18, skills: ['Branding', 'Illustrator', 'Photoshop'], hourlyRate: 30, country: 'السعودية', bio: 'أعمل بشغف لإنشاء هويات بصرية فريدة وعلامات تجارية لا تُنسى.', portfolio: [], reviews: [], mainSpecialty: 'تصميم وجرافيك', specialty: 'تصميم شعارات' },
];

export const PROPOSALS: Proposal[] = [
    { id: 1, freelancerId: 1, projectId: 1, bidAmount: 4500, duration: '14 يوم', coverLetter: 'لدي خبرة ممتازة في بناء المتاجر الإلكترونية ويمكنني تنفيذ المطلوب باحترافية عالية.', status: 'pending' },
    { id: 2, freelancerId: 3, projectId: 1, bidAmount: 5000, duration: '10 أيام', coverLetter: 'أنا مصممة ويمكنني مساعدتك في تصميم المتجر ليبدو جذاباً قبل البدء في البرمجة.', status: 'pending' },
    { id: 3, freelancerId: 1, projectId: 2, bidAmount: 800, duration: '3 أيام', coverLetter: 'يمكنني تصميم الشعار والهوية البصرية بشكل إبداعي وحديث.', status: 'accepted' },
];

export const PROJECTS: Project[] = [
  // FIX: Added missing properties 'duration' and 'category' to match the Project type.
  { id: 1, title: 'مطلوب مطور لإنشاء متجر إلكتروني', description: 'أبحث عن مطور محترف لإنشاء متجر إلكتروني متكامل لبيع المنتجات. يجب أن يكون المتجر متجاوبًا مع جميع الشاشات ويدعم الدفع الإلكتروني.', budgetFrom: 4000, budgetTo: 6000, skills: ['React', 'Node.js', 'E-commerce'], proposals: [PROPOSALS[0], PROPOSALS[1]], status: 'open', createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), clientId: 2, client: { id: 2, name: 'علي حسن', country: 'السعودية', projectsPosted: 5 }, duration: '15 يوم', category: 'تطوير وبرمجة' },
  // FIX: Added missing properties 'duration' and 'category' to match the Project type.
  { id: 2, title: 'تصميم شعار وهوية بصرية لتطبيق جوال', description: 'أحتاج إلى تصميم شعار مبتكر وهوية بصرية كاملة لتطبيق جديد في مجال اللياقة البدنية.', budgetFrom: 600, budgetTo: 1000, skills: ['Branding', 'Logo Design', 'Illustrator'], proposals: [PROPOSALS[2]], status: 'in-progress', createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(), clientId: 4, client: { id: 4, name: 'خالد عبد الله', country: 'الإمارات', projectsPosted: 2 }, acceptedFreelancerId: 1, duration: '7 أيام', category: 'تصميم وجرافيك' },
];

export const SERVICES: Service[] = [];
export const NOTIFICATIONS: Notification[] = [];
export const CREDIT_REQUESTS: CreditRequest[] = [];
export const TRANSACTIONS: Transaction[] = [];

export const VERIFICATION_REQUESTS: VerificationRequest[] = [
  {
    id: 1,
    userId: 3,
    userName: 'فاطمة الزهراء',
    userAvatarUrl: 'https://picsum.photos/seed/user3/200/200',
    documents: {
      front: 'https://picsum.photos/seed/doc1/600/400',
      back: 'https://picsum.photos/seed/doc2/600/400',
    },
    status: 'pending',
  }
];

export const MILESTONES: Milestone[] = [];
export const PROJECT_FILES: ProjectFile[] = [];
export const DISPUTES: Dispute[] = [];
export const CONVERSATIONS: Conversation[] = [];
export const MESSAGES: Message[] = [];
export const SERVICE_ORDERS: ServiceOrder[] = [];
export const PLATFORM_SETTINGS: PlatformSettings = { commissionRate: 0.30, categories: ['تصميم وجرافيك', 'تطوير وبرمجة', 'كتابة وترجمة', 'تسويق رقمي'], skills: ['React', 'Figma', 'Branding'] };
export const FLAGGED_CONTENT: FlaggedContent[] = [];
export const SUGGESTIONS: Suggestion[] = [];
export const ISSUE_REPORTS: IssueReport[] = [];
export const SUPPORT_TICKETS: SupportTicket[] = [];