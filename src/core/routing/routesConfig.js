import { lazy } from "react";
import AssignedTasksStatusBased from "../../features/tasks/pages/AssignedTasksStatusBased";
import BulkGeneratedCoupons from "../../features/admin/pages/BulkGeneratedCoupons";
import StudyAbroadFailedEmails from "../../features/study-abroad/pages/StudyAbroadFailedEmails";
import StudySevenDaysApplications from "../../features/study-abroad/pages/StudySevenDaysApplications";

// Task Management
const TaskCreation = lazy(
  () => import("../../features/tasks/pages/TaskCreation"),
);
const TaskManagementByDate = lazy(
  () => import("../../features/tasks/pages/TaskManagementByDate"),
);
const AdminTasks = lazy(() => import("../../features/tasks/pages/AdminTasks"));
const AdminInstructions = lazy(
  () => import("../../features/tasks/pages/AdminInstructions"),
);
const RadhaInstructionView = lazy(
  () => import("../../features/tasks/pages/RadhaInstructionView"),
);
const PlanOfTheDay = lazy(
  () => import("../../features/tasks/pages/PlanOfTheDay"),
);
const PlanOfTheDayVideos = lazy(
  () => import("../../features/tasks/pages/PlanOfTheDayVideos"),
);
const EndOfTheDay = lazy(
  () => import("../../features/tasks/pages/EndOfTheDay"),
);
const UserTaskDetailsPage = lazy(
  () => import("../../features/tasks/pages/UserTaskDetailsPage"),
);
const LeaveManagement = lazy(
  () => import("../../features/tasks/pages/TodayLeaves"),
);
const TeamAttendanceReport = lazy(
  () => import("../../features/tasks/pages/TeamAttendanceReport"),
);
const EmployeeRegisteredUsers = lazy(
  () => import("../../features/tasks/pages/EmployeeRegisteredUsers"),
);
const Dashboard = lazy(() => import("../../features/tasks/pages/Dashboard"));
const TodayPlans = lazy(
  () => import("../../features/tasks/pages/EmployeeDailyPlans"),
);
const AllEmployeesDailyPlans = lazy(
  () => import("../../features/tasks/pages/AllEmployeesDailyPlans"),
);
const CorporateData = lazy(
  () => import("../../features/tasks/pages/CorporateData"),
);
const RadhaSirCorporateImages = lazy(
  () => import("../../features/tasks/pages/RadhaSirCorporateImages"),
);
const EmployeeInfoDetails = lazy(
  () => import("../../features/tasks/pages/EmployeeInfoDetails"),
);
const EmployeeTasksStatusBased = lazy(
  () => import("../../features/tasks/pages/EmployeeTasksStatusBased"),
);
const AllEmployeesAssignScorecard = lazy(
  () => import("../../features/tasks/pages/AllEmployeesAssignScorecard"),
);

// Study Abroad Admin
const StudyAbroadCitySummury = lazy(
  () => import("../../features/study-abroad/pages/StudyAbroadCitySummury"),
);
const StudentApplications = lazy(
  () => import("../../features/study-abroad/pages/StudentApplications"),
);
const StudentRegistrations = lazy(
  () => import("../../features/study-abroad/pages/StudentRegistrations"),
);
const AllStudents = lazy(
  () => import("../../features/study-abroad/pages/AllStudents"),
);
const StudyAbroadCityDetails = lazy(
  () => import("../../features/study-abroad/pages/StudyAbroadCityDetails"),
);
const StudyAbroadResponses = lazy(
  () => import("../../features/study-abroad/pages/StudyAbroadResponses"),
);
const CounselorRequests = lazy(
  () => import("../../features/study-abroad/pages/CounselorRequests"),
);
const StudyAbroadLeads = lazy(
  () => import("../../features/study-abroad/pages/StudyAbroadLeads"),
);

// AdminPages
const AllQueries = lazy(
  () => import("../../features/admin/pages/AllQueriesForAdmin"),
);
const Categories = lazy(
  () => import("../../features/admin/pages/CategoryList"),
);
const Coupons = lazy(() => import("../../features/admin/pages/CouponList"));
const Customers = lazy(() => import("../../features/admin/pages/CustomerList"));
const CustomerUpdation = lazy(
  () => import("../../features/admin/pages/CustomerUpdationDetails"),
);
const DashboardTest = lazy(
  () => import("../../features/admin/pages/Dashboard"),
);
const DeliveryBoys = lazy(
  () => import("../../features/admin/pages/DeliveryBoyList"),
);
const ExchangeOrders = lazy(
  () => import("../../features/admin/pages/ExchangeOrderList"),
);
const ItemList = lazy(() => import("../../features/admin/pages/ItemsLists"));
const ItemsLists = lazy(
  () => import("../../features/admin/pages/ItemRequiremnet"),
);
const Ordersdetails = lazy(
  () => import("../../features/admin/pages/OrdersList"),
);
const OrdersDetailsCustomerId = lazy(
  () => import("../../features/admin/pages/OrdersListbyCustomerId"),
);
const OrdersPending = lazy(
  () => import("../../features/admin/pages/PendingOrders"),
);
const SellerItems = lazy(
  () => import("../../features/admin/pages/SellerItemsList"),
);
const Sellers = lazy(() => import("../../features/admin/pages/SellersList"));
const Settings = lazy(() => import("../../features/admin/pages/SettingsForm"));
const SubscriptionPlanListustomerId = lazy(
  () => import("../../features/admin/pages/SubscriptionListByCustomerId"),
);
const SubscriberDetailslist = lazy(
  () => import("../../features/admin/pages/SubscriberDetails"),
);
const Subscribers = lazy(
  () => import("../../features/admin/pages/SubscribersList"),
);
const SubscriptionPlansList = lazy(
  () => import("../../features/admin/pages/SubscriptionPlanList"),
);
const AllInforMationOfBarCode = lazy(
  () => import("../../features/admin/pages/AllInformationOfBarcode"),
);
const CategoryInventory = lazy(
  () => import("../../features/admin/pages/CategoryInventary"),
);
const TimeSlots = lazy(() => import("../../features/admin/pages/TimeSlots"));
const AllReferralsData = lazy(
  () => import("../../features/admin/pages/AllReferrelsData"),
);
const ActiveOffersList = lazy(
  () => import("../../features/admin/pages/ActiveOffersList"),
);
const AgentCampaignOffers = lazy(
  () => import("../../features/admin/pages/AgentCampaignOffers"),
);
// const OfferUsageByPincode = lazy(
//   () => import("../../features/admin/pages/OfferUsageByPincode"),
// );
const Services = lazy(() => import("../../features/admin/pages/ServicesList"));
const ServiceList = lazy(
  () => import("../../features/admin/pages/ServiceList"),
);
const OrdersByCoupon = lazy(
  () => import("../../features/admin/pages/OrdersByCoupon"),
);
const NBFCDataList = lazy(
  () => import("../../features/admin/pages/NBFCDataList"),
);
const InitiatedAmountList = lazy(
  () => import("../../features/admin/pages/InitiatedAmountList"),
);
const ApprovedAmountList = lazy(
  () => import("../../features/admin/pages/ApprovedAmountList"),
);
const WithdrawalRequests = lazy(
  () => import("../../features/admin/pages/WithdrawalUsersList"),
);
const FuelExpenses = lazy(
  () => import("../../features/admin/pages/FuelExpenses"),
);
const SilverMakingCharges = lazy(
  () => import("../../features/admin/pages/SilverMakingCharges"),
);
const BulkInviteCampaign = lazy(
  () => import("../../features/admin/pages/BulkInviteCampaign"),
);
const CampaignUpload = lazy(
  () => import("../../features/admin/pages/CampaignUpload"),
);
const CampaignForm = lazy(
  () => import("../../features/admin/pages/CampaignForm"),
);
const PincodesData = lazy(
  () => import("../../features/admin/pages/PincodesData"),
);
const WhatsAppCampaign = lazy(
  () => import("../../features/admin/pages/WhatsAppCampaign"),
);
const CustomerCampaigns = lazy(
  () => import("../../features/admin/pages/AudienceCampaigns"),
);
const WhatsAppCampaignRecipients = lazy(
  () => import("../../features/admin/pages/WhatsAppCampaignRecipients"),
);
const PdfUploadCampaign = lazy(
  () => import("../../features/admin/pages/PdfUploadCampaign"),
);
const CommunityComments = lazy(
  () => import("../../features/admin/pages/CommunityComments"),
);
const CommunityQueries = lazy(
  () => import("../../features/admin/pages/CommunityQueries"),
);
const CommunityCategories = lazy(
  () => import("../../features/admin/pages/CommunityCategories"),
);
const CommunityDashboard = lazy(
  () => import("../../features/admin/pages/CommunityDashboard"),
);

// Companies Admin
const CompanyList = lazy(
  () => import("../../features/companies/pages/CompanyList"),
);
const JobsManagement = lazy(
  () => import("../../features/companies/pages/JobsManage"),
);
const JobsAdminPage = lazy(
  () => import("../../features/companies/pages/JobsAdminPage"),
);
const GetAllJobs = lazy(
  () => import("../../features/companies/pages/GetAllJobs"),
);
const WeHiringPage = lazy(
  () => import("../../features/companies/pages/WeHiringPage"),
);
const NewsPapers = lazy(
  () => import("../../features/companies/pages/NewsPapers"),
);
const DigitalInvestment = lazy(
  () => import("../../features/companies/pages/DigitalInvestment"),
);
const RotaryData = lazy(
  () => import("../../features/companies/pages/RotaryData"),
);
const CampaignsWithComments = lazy(
  () => import("../../features/companies/pages/CampaignsWithComments"),
);
const StudentSalesData = lazy(
  () => import("../../features/companies/pages/StudentSalesData"),
);
const IbjOfficialPage = lazy(
  () => import("../../features/companies/pages/IbjOfficialPage"),
);
const IibsSummitPage = lazy(
  () => import("../../features/companies/pages/IibsSummitPage"),
);
const FdSalesImagesPage = lazy(
  () => import("../../features/companies/pages/FdSalesImagesPage"),
);
const BusinessCards = lazy(
  () => import("../../features/companies/pages/BusinessCards"),
);
const HyseaSummit = lazy(
  () => import("../../features/companies/pages/HyseaSummit"),
);
const ExamFlowDashboard = lazy(
  () => import("../../features/companies/pages/ExamFlowDashboard"),
);
const InterviewRounds = lazy(
  () => import("../../features/companies/pages/InterviewRounds"),
);
const DailyNotifications = lazy(
  () => import("../../features/companies/pages/DailyNotifications"),
);
// Agents Admin
const AgentsAdminLayout = lazy(
  () => import("../../features/agents/components/AgentsAdminLayout"),
);
const AssistantsList = lazy(
  () => import("../../features/agents/pages/AssistantsList"),
);
const PlansList = lazy(() => import("../../features/agents/pages/PlansList"));
const AgentsList = lazy(
  () => import("../../features/agents/pages/AgentStatusList"),
);
const GeminiUsers = lazy(
  () => import("../../features/agents/pages/GeminiUsers"),
);
const ConversationsList = lazy(
  () => import("../../features/agents/pages/ConversationsList"),
);
const AgentManagement = lazy(
  () => import("../../features/agents/pages/AgentManagement"),
);
const AgentsRegisteredUsers = lazy(
  () => import("../../features/agents/pages/AgentsRegisteredUsers"),
);
const AgentUserProfile = lazy(
  () => import("../../features/agents/pages/AgentUserProfile"),
);
const GPTStore = lazy(() => import("../../features/agents/pages/GPTStore"));
const UserHistoryAdmin = lazy(
  () => import("../../features/agents/pages/UserHistoryAdmin"),
);
const AgentsCreatrionUsers = lazy(
  () => import("../../features/agents/pages/AgentsCreationData"),
);
const AgentsBmvCoinsUpdated = lazy(
  () => import("../../features/agents/pages/AgentsBmvCoinsUpdated"),
);
const AgentStoreManager = lazy(
  () => import("../../features/agents/pages/AgentStoreManager"),
);
const FreelancersList = lazy(
  () => import("../../features/agents/pages/Freelancer"),
);

const SystemConfiguration = lazy(
  () => import("../../features/companies/pages/SystemConfiguration"),
);

const ADMIN_BASE = "/admin";
const TASK_BASE = "/taskmanagement";
const STUDY_ABROAD_BASE = "/studyabroad";
const OXYONE_BASE = "/oxyone";
const ADMIN_LOGIN = "/";
const COMPANIES_LOGIN = `${ADMIN_BASE}/companieslogin`;
const AGENTS_LOGIN = `${ADMIN_BASE}/agentslogin`;
const TASK_LOGIN = `${ADMIN_BASE}/taskmanagementlogin`;
const STUDY_ABROAD_LOGIN = `${ADMIN_BASE}/studyabroadlogin`;
const OXYONE_LOGIN = `${ADMIN_BASE}/oxyonelogin`;

const adminRoutes = [
  { path: "community-dashboard", element: CommunityDashboard },
  { path: "community-categories", element: CommunityCategories },
  { path: "community-comments", element: CommunityComments },
  { path: "community-queries", element: CommunityQueries },
  { path: "fuel-expenses", element: FuelExpenses },
  { path: "silver-making-charges", element: SilverMakingCharges },
  { path: "dashboard", element: DashboardTest },
  { path: "all-referrals", element: AllReferralsData },
  { path: "emailcampaign", element: CampaignForm },
  { path: "nbfcdatalist", element: NBFCDataList },
  { path: "timeslots", element: TimeSlots },
  { path: "bulkinvites", element: BulkInviteCampaign },
  { path: "categories", element: Categories },
  { path: "pincodesdata", element: PincodesData },
  { path: "whatsapp-campaign", element: WhatsAppCampaign },
  { path: "campaign-customers", element: CustomerCampaigns },
  {
    path: "whatsapp-campaign-recipients/:campaignId",
    element: WhatsAppCampaignRecipients,
  },
  { path: "pdf-upload-campaign", element: PdfUploadCampaign },
  { path: "initiatedamountlist", element: InitiatedAmountList },
  { path: "approvedamountlist", element: ApprovedAmountList },
  { path: "withdrawaluserlist", element: WithdrawalRequests },
  { path: "coupons", element: Coupons },
  { path: "bulk-generated-coupons", element: BulkGeneratedCoupons },
  { path: "ordersByCoupon", element: OrdersByCoupon },
  { path: "customers", element: Customers },
  { path: "customer-updation", element: CustomerUpdation },
  { path: "services", element: Services },
  { path: "serviceslist", element: ServiceList },
  { path: "category-inventory", element: CategoryInventory },
  { path: "campaign-inventory", element: CampaignUpload },
  { path: "delivery-boys", element: DeliveryBoys },
  { path: "exchange-orders", element: ExchangeOrders },
  { path: "items", element: ItemList },
  { path: "items-lists", element: ItemsLists },
  { path: "items-offerlists", element: ActiveOffersList },
  { path: "agent-campaign-offers", element: AgentCampaignOffers },
  // { path: "offer-usage-by-pincode", element: OfferUsageByPincode },
  { path: "orders-details", element: Ordersdetails },
  { path: "orders-details/:id", element: OrdersDetailsCustomerId },
  { path: "orders-pending", element: OrdersPending },
  { path: "sellers-items/:sellerId", element: SellerItems },
  { path: "sellers", element: Sellers },
  { path: "settings", element: Settings },
  { path: "subscription-plans-list", element: SubscriptionPlansList },
  {
    path: "subscription-plans-list/:id",
    element: SubscriptionPlanListustomerId,
  },
  { path: "subscriber-details", element: SubscriberDetailslist },
  { path: "subscribers", element: Subscribers },
  { path: "user_queries", element: AllQueries },
  {
    path: "allinformationofbarcode/:itemId",
    element: AllInforMationOfBarCode,
  },
];

const companyAdminRoutes = [
  { path: "companylist", element: CompanyList },
  { path: "studentsalesdata", element: StudentSalesData },
  { path: "news-papers", element: NewsPapers },
  { path: "digitalinvestment", element: DigitalInvestment },
  { path: "rotarydata", element: RotaryData },
  { path: "jobsmanage", element: JobsManagement },
  { path: "jobsadmin", element: JobsAdminPage },
  { path: "jobs-admin", element: JobsAdminPage },
  { path: "wearehiring", element: WeHiringPage },
  { path: "getalljobs", element: GetAllJobs },
  { path: "campaignwithcomments", element: CampaignsWithComments },
  { path: "system-configuration", element: SystemConfiguration },
  { path: "ibj-official", element: IbjOfficialPage },
  { path: "iibs-summit", element: IibsSummitPage },
  { path: "fd-sales-images", element: FdSalesImagesPage },
  { path: "business-cards", element: BusinessCards },
  { path: "hysea-summit", element: HyseaSummit },
  { path: "exam-flow-dashboard", element: ExamFlowDashboard },
  { path: "interview-rounds/:id", element: InterviewRounds },
  { path: "daily-notifications", element: DailyNotifications },
  {
    path: "ai-jobs",
    element: lazy(() => import("../../features/companies/pages/Aijobspage")),
  },
].map((route) => ({
  loginPath: COMPANIES_LOGIN,
  ...route,
}));

const agentsAdminRoutes = [
  { path: "agentsdashboard", element: AgentsAdminLayout },
  { path: "assistantslist", element: AssistantsList },
  { path: "freelancer-list", element: FreelancersList },
  { path: "agents-aistore", element: AgentStoreManager },
  { path: "conversationlist", element: ConversationsList },
  { path: "agentsplanslist", element: PlansList },
  { path: "agentsstatuslist", element: AgentsList },
  { path: "agentsregisteredusers", element: AgentsRegisteredUsers },
  { path: "agent-user", element: AgentUserProfile },
  { path: "agents-creation-users", element: AgentsCreatrionUsers },
  { path: "agent-gptstore", element: GPTStore },
  { path: "userhistory", element: UserHistoryAdmin },
  { path: "agents-bmv-coins-updated", element: AgentsBmvCoinsUpdated },
  { path: "authorizedusers", element: AgentManagement },
  { path: "agents-registered-users", element: GeminiUsers },
].map((route) => ({
  ...route,
  loginPath: AGENTS_LOGIN,
}));

const taskManagementRoutes = [
  { path: "taskcreation", element: TaskCreation },
  { path: "taskmanagementbydate", element: TaskManagementByDate },
  { path: "work-logs/today", element: TodayPlans },
  { path: "tasks/assigned", element: AdminTasks },
  { path: "work-logs/history", element: AllEmployeesDailyPlans },
  { path: "tasks/assigned", element: AdminInstructions },
  { path: "chatview/:id", element: RadhaInstructionView },
  { path: "reports/daily-plan", element: PlanOfTheDay },
  { path: "reports/daily-summary", element: EndOfTheDay },
  { path: "reports/pod-eod-videos", element: PlanOfTheDayVideos },
  { path: "user-task-details/:userId", element: UserTaskDetailsPage },
  { path: "leave-management", element: LeaveManagement },
  { path: "attendance", element: TeamAttendanceReport },
  { path: "employee_registered_users", element: EmployeeRegisteredUsers },
  { path: "overview", element: Dashboard },
  { path: "corporate-data", element: CorporateData },
  { path: "radha-sir-corporate-images", element: RadhaSirCorporateImages },
  { path: "assigned-tasks-status-based", element: AssignedTasksStatusBased },
  { path: "all-employees-assign-scorecard", element: AllEmployeesAssignScorecard },
  { path: "allemployees-assign-scorecard", element: AllEmployeesAssignScorecard },
  { path: "employee-tasks/:userId", element: EmployeeTasksStatusBased },
  { path: "employee-tasks", element: EmployeeTasksStatusBased },
  { path: "user-tasks/:userId", element: EmployeeTasksStatusBased },
  { path: "user-tasks", element: EmployeeTasksStatusBased },
  { path: "employee-info-details", element: EmployeeInfoDetails },
].map((route) => ({
  ...route,
  loginPath: TASK_LOGIN,
}));

const oxyOneRoutes = [
  {
    path: "",
    element: lazy(() => import("../../features/oxyone/pages/DashboardHome")),
  },
  {
    path: "lender",
    element: lazy(() => import("../../features/oxyone/pages/OxyLoansLender")),
  },
  {
    path: "borrower",
    element: lazy(() => import("../../features/oxyone/pages/OxyLoansBorrower")),
  },
  {
    path: "askoxy",
    element: lazy(() => import("../../features/oxyone/pages/AskOxyUsers")),
  },
  {
    path: "queriesDashboard",
    element: lazy(() => import("../../features/oxyone/pages/QueriesDashboard")),
  },
  {
    path: "campaignDashboard",
    element: lazy(() => import("../../features/oxyone/pages/CampaignDashboard")),
  },
  {
    path: "abroadDashboard",
    element: lazy(() => import("../../features/oxyone/pages/AbroadDashboard")),
  },
  {
    path: "abroadConsultancies",
    element: lazy(() => import("../../features/oxyone/pages/AbroadConsultancies")),
  },
  {
    path: "abroadUniversities",
    element: lazy(() => import("../../features/oxyone/pages/AbroadUniversities")),
  },
  {
    path: "abroadCountries",
    element: lazy(() => import("../../features/oxyone/pages/AbroadCountries")),
  },
  {
    path: "abroadLeadPersons",
    element: lazy(() => import("../../features/oxyone/pages/AbroadLeadPersons")),
  },
  {
    path: "queriesAskoxy",
    element: lazy(() => import("../../features/oxyone/pages/QueriesUsers")),
  },
  {
    path: "oxybricks",
    element: lazy(() => import("../../features/oxyone/pages/OxyBricksUsers")),
  },
  {
    path: "queriesOxybricks",
    element: lazy(() => import("../../features/oxyone/pages/QueriesOxyBricks")),
  },
  {
    path: "queriesLender",
    element: lazy(() => import("../../features/oxyone/pages/QueriesLender")),
  },
  {
    path: "queriesBorrower",
    element: lazy(() => import("../../features/oxyone/pages/QueriesBorrower")),
  },
  {
    path: "actorsDashboard",
    element: lazy(() => import("../../features/oxyone/pages/ActorsDashboard")),
  },
  {
    path: "activeLenders",
    element: lazy(() => import("../../features/oxyone/pages/ActiveLenders")),
  },
  {
    path: "activeBorrowers",
    element: lazy(() => import("../../features/oxyone/pages/ActiveBorrowers")),
  },
  {
    path: "activeAdvocates",
    element: lazy(() => import("../../features/oxyone/pages/ActiveAdvocates")),
  },
  {
    path: "activePartners",
    element: lazy(() => import("../../features/oxyone/pages/ActivePartners")),
  },
  {
    path: "activeRecoveryAgents",
    element: lazy(() => import("../../features/oxyone/pages/ActiveRecoveryAgents")),
  },
  {
    path: "oxygold",
    element: lazy(() => import("../../features/oxyone/pages/OxyGoldUsers")),
  },
  {
    path: "partner",
    element: lazy(() => import("../../features/oxyone/pages/PartnerUsers")),
  },
  {
    path: "partnerlender",
    element: lazy(() => import("../../features/oxyone/pages/PartnerLenderUsers")),
  },
  {
    path: "interested",
    element: lazy(() => import("../../features/oxyone/pages/InterestedPage")),
  },
  {
    path: "journeyScorecard",
    element: lazy(() =>
      import("../../features/oxyone/pages/JourneyScorecardPage"),
    ),
  },
  {
    path: "journeyScorecard/:journeyKey",
    element: lazy(() =>
      import("../../features/oxyone/pages/JourneyDetailPage"),
    ),
  },
  {
    path: "settings",
    element: lazy(() => import("../../features/oxyone/pages/SettingsPage")),
  },
  {
    path: ":section",
    element: lazy(() => import("../../features/oxyone/pages/SectionPage")),
  },
].map((route) => ({ ...route, loginPath: OXYONE_LOGIN }));

const studyAbroadRoutes = [
  { path: "studentapplications", element: StudentApplications },
  { path: "student-registrations", element: StudentRegistrations },
  { path: "all-students", element: AllStudents },
  { path: "city-summary", element: StudyAbroadCitySummury },
  { path: "city-details/:city", element: StudyAbroadCityDetails },
  { path: "failed-emails", element: StudyAbroadFailedEmails },
  { path: "responses", element: StudyAbroadResponses },
  {
    path: "seven-days-offers-applications",
    element: StudySevenDaysApplications,
  },
  { path: "counselor-requests", element: CounselorRequests },
  { path: "leads", element: StudyAbroadLeads },
].map((route) => ({
  ...route,
  loginPath: STUDY_ABROAD_LOGIN,
}));

export {
  ADMIN_BASE,
  TASK_BASE,
  STUDY_ABROAD_BASE,
  OXYONE_BASE,
  ADMIN_LOGIN,
  COMPANIES_LOGIN,
  AGENTS_LOGIN,
  TASK_LOGIN,
  STUDY_ABROAD_LOGIN,
  OXYONE_LOGIN,
  adminRoutes,
  companyAdminRoutes,
  agentsAdminRoutes,
  taskManagementRoutes,
  studyAbroadRoutes,
  oxyOneRoutes,
};
