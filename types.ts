
export interface PortfolioItem {
  id: number;
  title: string;
  description: string;
  skills: string[];
  images: string[];
  videoUrl?: string;
}

export interface Review {
  id: number;
  clientName: string;
  clientAvatarUrl: string;
  rating: number;
  comment: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  type: 'freelancer' | 'client' | 'admin';
  avatarUrl?: string;
  status: 'active' | 'warned' | 'banned';
  createdAt: string;
  walletBalance?: number;
  reservedBalance?: number;
  isPaymentActive?: boolean;
  isPhoneVerified?: boolean;
  verificationStatus?: 'none' | 'pending' | 'approved' | 'rejected';
  identityDocuments?: {
    front: string;
    back: string;
  };
  dateOfBirth?: string;
  address?: string;
  bannedReason?: string;
}

export interface ServicePackage {
  name: 'أساسية' | 'متوسطة' | 'متقدمة';
  details: string;
  price: number;
  deliveryTime: number; // in days
}

export interface Service {
  id: number;
  freelancerId: number;
  title: string;
  details: string;
  category: string;
  images: string[];
  packages: ServicePackage[];
  tags: string[];
  location?: string;
  paymentMethod?: string;
  status: 'pending' | 'approved' | 'rejected';
  rejectionReason: string | null;
  salesCount?: number;
  purchaseHistory?: { clientId: number; date: string }[];
}

export interface SkillCertification {
  id: number;
  skillName: string;
  badgeUrl: string;
  provider: string;
}

export interface Freelancer extends User {
  title: string;
  rating: number;
  reviewsCount: number;
  skills: string[];
  hourlyRate: number;
  country: string;
  bio: string;
  portfolio: PortfolioItem[];
  reviews: Review[];
  mainSpecialty?: string;
  specialty?: string;
  certifications?: SkillCertification[];
}

export interface Proposal {
  id: number;
  freelancerId: number;
  projectId: number;
  bidAmount: number;
  duration: string;
  coverLetter: string;
  status: 'pending' | 'accepted' | 'rejected';
}

export interface Project {
  id: number;
  title: string;
  description: string;
  budgetFrom: number;
  budgetTo: number;
  skills: string[];
  proposals: Proposal[];
  status: 'open' | 'in-progress' | 'delivered' | 'completed' | 'in-dispute';
  createdAt: string;
  clientId: number;
  client: {
    id: number;
    name: string;
    country: string;
    projectsPosted: number;
  };
  duration: string;
  category: string;
  acceptedFreelancerId?: number;
  conversationId?: number;
  review?: { rating: number; comment: string };
}

export interface Notification {
    id: number;
    userId: number;
    type: string;
    actor: string;
    actorAvatarUrl: string;
    message: string;
    timestamp: string;
    read: boolean;
    context?: string;
}

export interface CreditRequest {
    id: number;
    userId: number;
    userName: string;
    amount: number;
    status: 'pending' | 'approved' | 'rejected';
    walletNumber: string;
    fullName: string;
    requestType: 'deposit' | 'withdraw';
    transactionCode: string;
}

export interface Transaction {
    id: number;
    userId: number;
    type: string;
    description: string;
    amount: number;
    date: string;
    transactionCode: string;
}

export interface VerificationRequest {
    id: number;
    userId: number;
    userName: string;
    userAvatarUrl: string;
    documents: {
        front: string;
        back: string;
    };
    status: 'pending' | 'approved' | 'rejected';
    rejectionReason?: string;
}

export interface Milestone {
    id: number;
    projectId: number;
    description: string;
    amount: number;
    status: 'pending' | 'funded' | 'submitted' | 'released';
    dueDate: string;
}

export interface ProjectFile {
    id: number;
    projectId?: number;
    orderId?: number;
    name: string;
    url: string;
    uploadedBy: string;
    timestamp: string;
}

export interface Dispute {
    id: number;
    projectId: number;
    raisedBy: number;
    reason: string;
    status: 'open' | 'resolved';
    createdAt: string;
    conversationId?: number;
    resolution?: 'client' | 'freelancer';
}

export interface Message {
    id: number;
    conversationId: number;
    senderId: number;
    text: string;
    timestamp: string;
    read: boolean;
    file?: { name: string; url: string };
}

export interface Conversation {
    id: number;
    participantIds: number[];
    lastMessage: Message | null;
    unreadCounts: { [userId: number]: number };
    projectId?: number;
    serviceOrderId?: number;
}

export interface ServiceOrder {
    id: number;
    serviceId: number;
    clientId: number;
    freelancerId: number;
    package: ServicePackage;
    requirements: string;
    status: 'pending-acceptance' | 'in-progress' | 'delivered' | 'completed' | 'cancelled' | 'in-dispute';
    createdAt: string;
    files: ProjectFile[];
    conversationId: number;
    review?: Review;
}

export interface PlatformSettings {
    commissionRate: number;
    categories: string[];
    skills: string[];
}

export interface FlaggedContent {
    id: number;
    type: 'project' | 'service' | 'user' | 'message';
    content: string;
    reason: string;
    reporterId: number;
    status: 'pending' | 'reviewed';
}

export interface Suggestion {
    id: number;
    userId: number | null;
    userName: string;
    suggestion: string;
    createdAt: string;
}

export interface IssueReport {
    id: number;
    userId: number | null;
    userName: string;
    issue: string;
    createdAt: string;
}

export interface SupportTicket {
    id: number;
    userId: number | null;
    userName: string;
    details: string;
    createdAt: string;
    status: 'open' | 'in-progress' | 'closed';
}
