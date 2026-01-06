import React, { useState, useEffect } from 'react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Menu, X, Home, Target, DollarSign, Users, TrendingUp, ChevronRight, CheckCircle, Circle, AlertCircle, Star, Calendar, Plus } from 'lucide-react';

// Main App Component
const MuseAcademyDashboard = () => {
  const [currentView, setCurrentView] = useState('executive');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState(null); // 'admin' or 'viewer'
  const [passwordInput, setPasswordInput] = useState('');
  const [passwordError, setPasswordError] = useState('');

  // Password configuration - CHANGE THESE TO YOUR PREFERRED PASSWORDS
  const ADMIN_PASSWORD = 'MuseAdmin2026';  // For CEO, Director, Assistant Director
  const VIEWER_PASSWORD = 'MuseView2026';  // For other staff (read-only)

  // Initialize or load data from cloud storage
  useEffect(() => {
    checkAuthentication();
    loadData();
  }, []);

  const checkAuthentication = () => {
    // Check if user is already authenticated in this session
    const savedAuth = sessionStorage.getItem('muse-auth');
    const savedRole = sessionStorage.getItem('muse-role');
    if (savedAuth === 'true' && savedRole) {
      setIsAuthenticated(true);
      setUserRole(savedRole);
    }
  };

  const handleLogin = () => {
    if (passwordInput === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      setUserRole('admin');
      sessionStorage.setItem('muse-auth', 'true');
      sessionStorage.setItem('muse-role', 'admin');
      setPasswordError('');
    } else if (passwordInput === VIEWER_PASSWORD) {
      setIsAuthenticated(true);
      setUserRole('viewer');
      sessionStorage.setItem('muse-auth', 'true');
      sessionStorage.setItem('muse-role', 'viewer');
      setPasswordError('');
    } else {
      setPasswordError('Incorrect password. Please try again.');
      setPasswordInput('');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUserRole(null);
    sessionStorage.removeItem('muse-auth');
    sessionStorage.removeItem('muse-role');
    setPasswordInput('');
  };

  const loadData = async () => {
    try {
      const stored = await window.storage.get('muse-dashboard-data');
      if (stored && stored.value) {
        setDashboardData(JSON.parse(stored.value));
      } else {
        // Initialize with default data structure
        const initialData = createInitialData();
        setDashboardData(initialData);
        await saveData(initialData);
      }
    } catch (error) {
      console.error('Error loading data:', error);
      const initialData = createInitialData();
      setDashboardData(initialData);
    } finally {
      setLoading(false);
    }
  };

  const saveData = async (data) => {
    try {
      await window.storage.set('muse-dashboard-data', JSON.stringify(data));
    } catch (error) {
      console.error('Error saving data:', error);
    }
  };

  const updateData = (updates) => {
    const newData = { ...dashboardData, ...updates };
    setDashboardData(newData);
    saveData(newData);
  };

  const createInitialData = () => ({
    lastUpdated: new Date().toISOString(),
    enrollment: {
      current: 51,
      target: 80,
      capacity: 97,
      infant: { current: 12, target: 16, capacity: 16 },
      waitlist: 0,
      monthly: [
        { month: 'Jan', enrolled: 51, target: 55 },
        { month: 'Feb', enrolled: 51, target: 58 },
        { month: 'Mar', enrolled: 51, target: 62 },
        { month: 'Apr', enrolled: 51, target: 66 },
        { month: 'May', enrolled: 51, target: 70 },
        { month: 'Jun', enrolled: 51, target: 72 },
        { month: 'Jul', enrolled: 51, target: 74 },
        { month: 'Aug', enrolled: 51, target: 76 },
        { month: 'Sep', enrolled: 51, target: 78 },
        { month: 'Oct', enrolled: 51, target: 78 },
        { month: 'Nov', enrolled: 51, target: 80 },
        { month: 'Dec', enrolled: 51, target: 80 }
      ]
    },
    budget: {
      total: 50000,
      spent: 0,
      categories: [
        { name: 'Facility & Playground', budgeted: 25000, spent: 0 },
        { name: 'Technology & Systems', budgeted: 6000, spent: 0 },
        { name: 'Prof Dev & Recognition', budgeted: 7000, spent: 0 },
        { name: 'Marketing & Enrollment', budgeted: 4000, spent: 0 },
        { name: 'Family Engagement', budgeted: 3000, spent: 0 },
        { name: 'Staff Appreciation', budgeted: 2000, spent: 0 },
        { name: 'Emergency Fund', budgeted: 3000, spent: 0 }
      ],
      grants: []
    },
    staff: {
      total: 8,
      turnover: 0,
      satisfaction: 0,
      targetSatisfaction: 4.5,
      targetTurnover: 10
    },
    parentSatisfaction: {
      current: 0,
      target: 95,
      wouldRecommend: 0
    },
    googleReviews: {
      currentRating: 4.6,
      targetRating: 4.8,
      currentCount: 52,
      targetCount: 65,
      monthly: [
        { month: 'Jan', rating: 4.6, count: 52, newReviews: 0 },
        { month: 'Feb', rating: 4.6, count: 52, newReviews: 0 },
        { month: 'Mar', rating: 4.6, count: 52, newReviews: 0 },
        { month: 'Apr', rating: 4.6, count: 52, newReviews: 0 },
        { month: 'May', rating: 4.6, count: 52, newReviews: 0 },
        { month: 'Jun', rating: 4.6, count: 52, newReviews: 0 },
        { month: 'Jul', rating: 4.6, count: 52, newReviews: 0 },
        { month: 'Aug', rating: 4.6, count: 52, newReviews: 0 },
        { month: 'Sep', rating: 4.6, count: 52, newReviews: 0 },
        { month: 'Oct', rating: 4.6, count: 52, newReviews: 0 },
        { month: 'Nov', rating: 4.6, count: 52, newReviews: 0 },
        { month: 'Dec', rating: 4.6, count: 52, newReviews: 0 }
      ],
      reviewCampaigns: [
        { date: '2026-01-15', families: 10, completed: 0 },
        { date: '2026-03-15', families: 10, completed: 0 },
        { date: '2026-06-15', families: 10, completed: 0 },
        { date: '2026-09-15', families: 10, completed: 0 }
      ]
    },
    calendar: {
      events: [
        // Q1 Events
        { id: 1, title: 'Staff Retreat & Strategic Planning', date: '2026-01-15', category: 'staff', completed: false },
        { id: 2, title: 'January Open House', date: '2026-01-25', category: 'enrollment', completed: false },
        { id: 3, title: 'Daddy-Daughter Dance', date: '2026-02-14', category: 'family', completed: false },
        { id: 4, title: 'Q1 Staff Bonding Event', date: '2026-03-15', category: 'staff', completed: false },
        { id: 5, title: 'First PD Half-Day', date: '2026-03-20', category: 'staff', completed: false },
        
        // Q2 Events
        { id: 6, title: 'Spring Planting with Children', date: '2026-04-10', category: 'curriculum', completed: false },
        { id: 7, title: 'First Bake Sale', date: '2026-04-20', category: 'fundraising', completed: false },
        { id: 8, title: 'First Field Trip', date: '2026-05-05', category: 'family', completed: false },
        { id: 9, title: 'International Heritage Festival', date: '2026-05-15', category: 'family', completed: false },
        { id: 10, title: 'Spirit Wear Store Launch', date: '2026-05-20', category: 'fundraising', completed: false },
        { id: 11, title: 'Q2 Staff Bonding Event', date: '2026-06-10', category: 'staff', completed: false },
        { id: 12, title: 'Mid-Year Portfolio Conferences', date: '2026-06-15', category: 'curriculum', completed: false },
        
        // Q3 Events
        { id: 13, title: 'Summer Garden Harvest Celebration', date: '2026-07-15', category: 'curriculum', completed: false },
        { id: 14, title: 'Theatre Camp Week', date: '2026-07-20', category: 'curriculum', completed: false },
        { id: 15, title: 'Second Field Trip', date: '2026-08-05', category: 'family', completed: false },
        { id: 16, title: 'Back-to-School Bake Sale', date: '2026-08-25', category: 'fundraising', completed: false },
        { id: 17, title: 'Q3 Staff Bonding Event', date: '2026-09-10', category: 'staff', completed: false },
        
        // Q4 Events
        { id: 18, title: '2nd Annual Harvest Fest', date: '2026-10-15', category: 'family', completed: false },
        { id: 19, title: 'Fall Garden Planting', date: '2026-10-20', category: 'curriculum', completed: false },
        { id: 20, title: 'Open House - Showcase Transformation', date: '2026-11-05', category: 'enrollment', completed: false },
        { id: 21, title: 'Holiday Bake Sale', date: '2026-11-20', category: 'fundraising', completed: false },
        { id: 22, title: 'Q4 Staff Bonding Event', date: '2026-12-05', category: 'staff', completed: false },
        { id: 23, title: 'Winter Theatre Production', date: '2026-12-10', category: 'family', completed: false },
        { id: 24, title: 'Year-End Family Celebration', date: '2026-12-15', category: 'family', completed: false },
        { id: 25, title: 'Staff Recognition & Retention Bonuses', date: '2026-12-20', category: 'staff', completed: false }
      ]
    },
    goals: {
      goal1: {
        name: 'Children & Curriculum',
        progress: 0,
        milestones: {
          q1: [
            { text: 'Launch portfolio system for all 51 children', completed: false },
            { text: 'Begin garden bed preparation and seed starting', completed: false },
            { text: 'Introduce daily Spanish greetings and vocabulary', completed: false },
            { text: 'First co-planning session at staff meeting', completed: false },
            { text: 'Begin weekly cooking program', completed: false },
            { text: 'Implement infant primary caregiving transition', completed: false }
          ],
          q2: [
            { text: 'Complete spring planting with children', completed: false },
            { text: 'Expand cooking to include simple heated items', completed: false },
            { text: 'Expand Spanish to classroom labels and songs', completed: false },
            { text: 'First theatre workshop', completed: false },
            { text: 'Mid-year portfolio updates with parent conferences', completed: false },
            { text: 'Infant primary caregiving fully implemented', completed: false }
          ],
          q3: [
            { text: 'Summer garden harvest celebration', completed: false },
            { text: 'Garden-to-table cooking experiences', completed: false },
            { text: 'Spanish storytime added twice weekly', completed: false },
            { text: 'Theatre camp week with mini-production', completed: false },
            { text: 'Portfolio documentation training refresh', completed: false },
            { text: 'Launch extracurricular enrichment pilot', completed: false }
          ],
          q4: [
            { text: 'Fall garden planting', completed: false },
            { text: 'Publish first annual recipe book', completed: false },
            { text: 'Spanish language assessment and progress reports', completed: false },
            { text: 'Winter theatre production for families', completed: false },
            { text: 'Year-end portfolio presentations', completed: false },
            { text: 'Document infant classroom model as best practices', completed: false }
          ]
        }
      },
      goal2: {
        name: 'Staff Development & Culture',
        progress: 0,
        milestones: {
          q1: [
            { text: 'Create dedicated Staff Development communication channel', completed: false },
            { text: 'Install physical staff mailboxes', completed: false },
            { text: 'Plan and execute Q1 staff bonding event', completed: false },
            { text: 'Launch monthly staff challenge program', completed: false },
            { text: 'Schedule first PD half-day', completed: false },
            { text: 'Introduce individual PD tracking system', completed: false }
          ],
          q2: [
            { text: 'Q2 bonding event (off-site team outing)', completed: false },
            { text: 'Begin neurodiversity training series Part 1', completed: false },
            { text: 'Implement staff raffle system', completed: false },
            { text: 'Conduct mid-year staff satisfaction survey', completed: false },
            { text: 'Second PD half-day', completed: false },
            { text: 'Mid-year check-in on individual PD goals', completed: false }
          ],
          q3: [
            { text: 'Q3 bonding event (appreciation celebration)', completed: false },
            { text: 'Neurodiversity training Part 2', completed: false },
            { text: 'Staff challenge summer series', completed: false },
            { text: 'Third PD half-day', completed: false },
            { text: 'Review communication channel effectiveness', completed: false },
            { text: 'Staff present PD takeaways to team', completed: false }
          ],
          q4: [
            { text: 'Q4 bonding event (holiday gathering)', completed: false },
            { text: 'Neurodiversity training Part 3', completed: false },
            { text: 'Annual staff satisfaction survey', completed: false },
            { text: 'Fourth PD half-day', completed: false },
            { text: 'Staff recognition ceremony and retention bonuses', completed: false },
            { text: 'Create 2027 PD growth plans', completed: false }
          ]
        }
      },
      goal3: {
        name: 'Family Engagement & Communication',
        progress: 0,
        milestones: {
          q1: [
            { text: 'Launch monthly show-and-tell program', completed: false },
            { text: 'Plan International Heritage Festival for May', completed: false },
            { text: 'Design and order spirit wear collection', completed: false },
            { text: 'Plan Daddy-Daughter Dance for February', completed: false },
            { text: 'Develop comprehensive field trip policies', completed: false },
            { text: 'Research and secure field trip destinations', completed: false }
          ],
          q2: [
            { text: 'Host Daddy-Daughter Dance', completed: false },
            { text: 'Execute International Heritage Festival', completed: false },
            { text: 'Launch spirit wear store', completed: false },
            { text: 'First bake sale at spring event', completed: false },
            { text: 'Complete first field trip', completed: false }
          ],
          q3: [
            { text: 'Complete second field trip', completed: false },
            { text: 'Show-and-tell themes tied to summer interests', completed: false },
            { text: 'Second bake sale at back-to-school event', completed: false },
            { text: 'Spirit wear promotion for new families', completed: false },
            { text: 'Begin planning Winter Theatre Production', completed: false },
            { text: 'Plan 2nd Annual Harvest Fest', completed: false }
          ],
          q4: [
            { text: 'Host 2nd Annual Harvest Fest', completed: false },
            { text: 'Host Winter Wonderland Theatre Production', completed: false },
            { text: 'Holiday bake sale and spirit wear gift sale', completed: false },
            { text: 'Year-end family celebration', completed: false },
            { text: 'Survey families on engagement preferences for 2027', completed: false },
            { text: 'Evaluate field trip program', completed: false }
          ]
        }
      },
      goal4: {
        name: 'Operations & Environment',
        progress: 0,
        milestones: {
          q1: [
            { text: 'Conduct full environment audit using ECERS-3', completed: false },
            { text: 'Develop neutral color palette guide', completed: false },
            { text: 'Establish new cleanliness standards', completed: false },
            { text: 'Implement daily hazard check protocol', completed: false },
            { text: 'Create digital safety issue reporting system', completed: false },
            { text: 'Assess infant classroom for 16-child capacity', completed: false },
            { text: 'Launch mentor program', completed: false },
            { text: 'Implement weekly all-staff huddle', completed: false }
          ],
          q2: [
            { text: 'Complete 2 classroom neutral transitions', completed: false },
            { text: 'Install calming corners in each room', completed: false },
            { text: 'Begin infant classroom revamp', completed: false },
            { text: 'Add live plants to all indoor spaces', completed: false },
            { text: 'Conduct first monthly cleanliness audit', completed: false },
            { text: 'Review first 90 days of hazard reports', completed: false },
            { text: 'Mentor/mentee first quarterly reflection', completed: false },
            { text: 'Refine communication rhythm', completed: false }
          ],
          q3: [
            { text: 'Complete remaining preschool classroom transitions', completed: false },
            { text: 'Infant expansion complete (16 children capacity)', completed: false },
            { text: 'Create documentation displays', completed: false },
            { text: 'Add soft lighting options', completed: false },
            { text: 'Mid-year deep clean of entire facility', completed: false },
            { text: 'Mid-year safety system review', completed: false },
            { text: 'Mentor program mid-year assessment', completed: false },
            { text: 'Evaluate communication effectiveness', completed: false }
          ],
          q4: [
            { text: 'Final environment touches and refinements', completed: false },
            { text: 'Install cozy reading nooks', completed: false },
            { text: 'Conduct post-transformation ECERS-3 assessment', completed: false },
            { text: 'Year-end facility deep clean', completed: false },
            { text: 'Annual safety audit', completed: false },
            { text: 'Document before/after transformation', completed: false },
            { text: 'Mentor/mentee year-end celebration', completed: false },
            { text: 'Formalize all protocols into staff handbook', completed: false }
          ]
        }
      },
      goal5: {
        name: 'Community Impact & Growth',
        progress: 0,
        milestones: {
          q1: [
            { text: 'Launch refreshed marketing campaign', completed: false },
            { text: 'Apply for First 5 LA and LBCF grants', completed: false },
            { text: 'Establish partnerships with 2 local elementary schools', completed: false },
            { text: 'Host January open house', completed: false },
            { text: 'Implement family referral incentive program', completed: false },
            { text: 'Update website with new photos and testimonials', completed: false },
            { text: 'Targeted marketing for infant program', completed: false },
            { text: 'Google review campaign launch', completed: false }
          ],
          q2: [
            { text: 'Spring enrollment push for fall registration', completed: false },
            { text: 'Submit Child Care Infrastructure Grant', completed: false },
            { text: 'Partner with LBCC ECE program', completed: false },
            { text: 'Host community early childhood resource fair', completed: false },
            { text: 'Secure first local media feature', completed: false },
            { text: 'Target 14 infants enrolled', completed: false },
            { text: 'Target 58+ Google reviews', completed: false }
          ],
          q3: [
            { text: 'Summer enrollment retention', completed: false },
            { text: 'Mid-year grant reporting', completed: false },
            { text: 'Partnership with local pediatric clinic', completed: false },
            { text: 'Create marketing materials showcasing events', completed: false },
            { text: 'CEO speaks at local ECE network meeting', completed: false },
            { text: 'Target 16 infants enrolled (100% capacity)', completed: false },
            { text: 'Target 62+ Google reviews', completed: false }
          ],
          q4: [
            { text: 'Fall enrollment finalization (80 children target)', completed: false },
            { text: 'Apply for Year 2 grants', completed: false },
            { text: 'Host open house showcasing transformation', completed: false },
            { text: 'Compile annual impact report', completed: false },
            { text: 'Submit nomination for local awards', completed: false },
            { text: 'Formalize all partnerships with MOUs', completed: false },
            { text: 'Target 65+ reviews at 4.8+ stars', completed: false },
            { text: '2027 strategic planning', completed: false }
          ]
        }
      }
    }
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-stone-50 to-emerald-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-emerald-700 mx-auto"></div>
          <p className="mt-4 text-stone-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  // Login Screen
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-stone-50 to-emerald-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md border border-stone-200">
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-gradient-to-br from-emerald-600 to-emerald-800 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-4xl">🎨</span>
            </div>
            <h1 className="text-3xl font-bold text-emerald-800 mb-2">The Muse Academy</h1>
            <p className="text-stone-600">2026 Strategic Dashboard</p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-2">
                Enter Password
              </label>
              <input
                type="password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
                className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                placeholder="Password"
              />
              {passwordError && (
                <p className="mt-2 text-sm text-red-600 flex items-center">
                  <AlertCircle size={16} className="mr-1" />
                  {passwordError}
                </p>
              )}
            </div>

            <button
              onClick={handleLogin}
              className="w-full bg-emerald-700 text-white py-3 rounded-lg hover:bg-emerald-800 transition-colors font-medium shadow-md"
            >
              Sign In
            </button>
          </div>

          <div className="mt-8 pt-6 border-t border-stone-200">
            <p className="text-xs text-stone-500 text-center">
              Need access? Contact Bri (CEO) for your password.
            </p>
            <div className="mt-4 space-y-2 text-xs text-stone-600">
              <p className="flex items-center justify-center">
                <span className="w-3 h-3 bg-emerald-600 rounded-full mr-2"></span>
                <strong>Admin:</strong>&nbsp;Full editing access
              </p>
              <p className="flex items-center justify-center">
                <span className="w-3 h-3 bg-blue-600 rounded-full mr-2"></span>
                <strong>Viewer:</strong>&nbsp;Read-only access
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const navigation = [
    { id: 'executive', name: 'Executive Dashboard', icon: Home },
    { id: 'goal1', name: 'Children & Curriculum', icon: Target },
    { id: 'goal2', name: 'Staff Development', icon: Users },
    { id: 'goal3', name: 'Family Engagement', icon: Users },
    { id: 'goal4', name: 'Operations', icon: Target },
    { id: 'goal5', name: 'Growth & Impact', icon: TrendingUp },
    { id: 'budget', name: 'Budget Tracker', icon: DollarSign },
    { id: 'reviews', name: 'Google Reviews', icon: Star },
    { id: 'calendar', name: 'Team Calendar', icon: Calendar },
    { id: 'metrics', name: 'Key Metrics', icon: TrendingUp }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-stone-50 to-emerald-50">
      {/* Mobile Header */}
      <div className="lg:hidden bg-white shadow-md fixed top-0 left-0 right-0 z-50">
        <div className="flex items-center justify-between p-4">
          <div>
            <h1 className="text-xl font-bold text-emerald-800">The Muse Academy</h1>
            <span className={`text-xs px-2 py-0.5 rounded-full ${
              userRole === 'admin' 
                ? 'bg-emerald-100 text-emerald-800' 
                : 'bg-blue-100 text-blue-800'
            }`}>
              {userRole === 'admin' ? '👑 Admin' : '👁️ Viewer'}
            </span>
          </div>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg hover:bg-gray-100"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40 pt-16">
          <div className="bg-gradient-to-b from-stone-50 to-amber-50 h-full w-64 shadow-xl">
            <nav className="p-4 space-y-2">
              {navigation.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setCurrentView(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                      currentView === item.id
                        ? 'bg-emerald-700 text-white font-medium shadow-md'
                        : 'text-stone-700 hover:bg-stone-100'
                    }`}
                  >
                    <Icon size={20} />
                    <span className="text-sm">{item.name}</span>
                  </button>
                );
              })}
              <button
                onClick={() => {
                  handleLogout();
                  setMobileMenuOpen(false);
                }}
                className="w-full px-4 py-3 bg-stone-200 text-stone-700 rounded-lg hover:bg-stone-300 transition-colors text-sm font-medium flex items-center justify-center space-x-2"
              >
                <span>🚪</span>
                <span>Logout</span>
              </button>
            </nav>
          </div>
        </div>
      )}

      {/* Desktop Sidebar */}
      <div className="hidden lg:block fixed left-0 top-0 bottom-0 w-64 bg-gradient-to-b from-stone-50 to-amber-50 shadow-xl border-r border-stone-200">
        <div className="p-6 border-b border-stone-200">
          <h1 className="text-2xl font-bold text-emerald-800 mb-2">The Muse Academy</h1>
          <p className="text-sm text-stone-600">2026 Strategic Dashboard</p>
          <div className="mt-3 flex items-center space-x-2">
            <span className={`px-3 py-1 rounded-full text-xs font-medium ${
              userRole === 'admin' 
                ? 'bg-emerald-100 text-emerald-800' 
                : 'bg-blue-100 text-blue-800'
            }`}>
              {userRole === 'admin' ? '👑 Admin Access' : '👁️ Viewer Access'}
            </span>
          </div>
        </div>
        <nav className="px-4 space-y-1 py-4">
          {navigation.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentView(item.id)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                  currentView === item.id
                    ? 'bg-emerald-700 text-white font-medium shadow-md'
                    : 'text-stone-700 hover:bg-stone-100'
                }`}
              >
                <Icon size={20} />
                <span className="text-sm">{item.name}</span>
              </button>
            );
          })}
        </nav>
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-stone-200 space-y-3">
          <button
            onClick={handleLogout}
            className="w-full px-4 py-2 bg-stone-200 text-stone-700 rounded-lg hover:bg-stone-300 transition-colors text-sm font-medium"
          >
            🚪 Logout
          </button>
          <p className="text-xs text-stone-500 text-center">Last updated: {new Date(dashboardData.lastUpdated).toLocaleDateString()}</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="lg:ml-64 pt-20 lg:pt-0 p-4 lg:p-8">
        {currentView === 'executive' && <ExecutiveDashboard data={dashboardData} updateData={updateData} userRole={userRole} />}
        {currentView === 'goal1' && <GoalView goalKey="goal1" data={dashboardData} updateData={updateData} userRole={userRole} />}
        {currentView === 'goal2' && <GoalView goalKey="goal2" data={dashboardData} updateData={updateData} userRole={userRole} />}
        {currentView === 'goal3' && <GoalView goalKey="goal3" data={dashboardData} updateData={updateData} userRole={userRole} />}
        {currentView === 'goal4' && <GoalView goalKey="goal4" data={dashboardData} updateData={updateData} userRole={userRole} />}
        {currentView === 'goal5' && <GoalView goalKey="goal5" data={dashboardData} updateData={updateData} userRole={userRole} />}
        {currentView === 'budget' && <BudgetTracker data={dashboardData} updateData={updateData} userRole={userRole} />}
        {currentView === 'reviews' && <GoogleReviewsTracker data={dashboardData} updateData={updateData} userRole={userRole} />}
        {currentView === 'calendar' && <CalendarView data={dashboardData} updateData={updateData} userRole={userRole} />}
        {currentView === 'metrics' && <MetricsView data={dashboardData} updateData={updateData} userRole={userRole} />}
      </div>
    </div>
  );
};

// Executive Dashboard Component
const ExecutiveDashboard = ({ data, updateData, userRole }) => {
  const enrollmentPercentage = (data.enrollment.current / data.enrollment.target) * 100;
  const budgetPercentage = (data.budget.spent / data.budget.total) * 100;
  const infantPercentage = (data.enrollment.infant.current / data.enrollment.infant.target) * 100;

  const calculateGoalProgress = (goal) => {
    const allMilestones = Object.values(goal.milestones).flat();
    const completed = allMilestones.filter(m => m.completed).length;
    return (completed / allMilestones.length) * 100;
  };

  const isViewer = userRole === 'viewer';

  const kpiCards = [
    {
      title: 'Enrollment',
      current: data.enrollment.current,
      target: data.enrollment.target,
      unit: 'children',
      color: 'emerald',
      percentage: enrollmentPercentage
    },
    {
      title: 'Infant Program',
      current: data.enrollment.infant.current,
      target: data.enrollment.infant.target,
      unit: 'infants',
      color: 'blue',
      percentage: infantPercentage
    },
    {
      title: 'Budget Used',
      current: `$${(data.budget.spent / 1000).toFixed(1)}k`,
      target: `$${data.budget.total / 1000}k`,
      unit: '',
      color: 'purple',
      percentage: budgetPercentage
    },
    {
      title: 'Staff Turnover',
      current: `${data.staff.turnover}%`,
      target: `<${data.staff.targetTurnover}%`,
      unit: '',
      color: data.staff.turnover <= data.staff.targetTurnover ? 'emerald' : 'red',
      percentage: 100 - ((data.staff.turnover / data.staff.targetTurnover) * 100)
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Executive Dashboard</h2>
        <p className="text-gray-600">Real-time overview of 2026 strategic priorities</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiCards.map((kpi, index) => (
          <div key={index} className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-600">{kpi.title}</h3>
              <div className={`w-12 h-12 rounded-full bg-${kpi.color}-100 flex items-center justify-center`}>
                <TrendingUp className={`text-${kpi.color}-600`} size={24} />
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-baseline space-x-2">
                <span className="text-3xl font-bold text-gray-800">{kpi.current}</span>
                <span className="text-sm text-gray-500">/ {kpi.target}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className={`h-2 rounded-full bg-${kpi.color}-500 transition-all duration-500`}
                  style={{ width: `${Math.min(kpi.percentage, 100)}%` }}
                ></div>
              </div>
              <p className="text-xs text-gray-600">{kpi.percentage.toFixed(0)}% of target</p>
            </div>
          </div>
        ))}
      </div>

      {/* Goal Progress Overview */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-6">Goal Progress Overview</h3>
        <div className="space-y-4">
          {Object.entries(data.goals).map(([key, goal]) => {
            const progress = calculateGoalProgress(goal);
            return (
              <div key={key} className="space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium text-gray-700">{goal.name}</h4>
                  <span className="text-sm font-medium text-emerald-600">{progress.toFixed(0)}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className="h-3 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-500"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Enrollment Trend Chart */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-6">Enrollment Trend 2026</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data.enrollment.monthly}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="enrolled" stroke="#10b981" strokeWidth={2} name="Current Enrollment" />
            <Line type="monotone" dataKey="target" stroke="#6366f1" strokeWidth={2} strokeDasharray="5 5" name="Target" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Quick Update</h3>
        {isViewer && (
          <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-800">👁️ You have view-only access. Contact an admin to update data.</p>
          </div>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Current Enrollment</label>
            <input
              type="number"
              value={data.enrollment.current}
              onChange={(e) => !isViewer && updateData({
                enrollment: { ...data.enrollment, current: parseInt(e.target.value) || 0 }
              })}
              disabled={isViewer}
              className={`w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 ${
                isViewer ? 'bg-gray-100 cursor-not-allowed' : ''
              }`}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Current Infant Enrollment</label>
            <input
              type="number"
              value={data.enrollment.infant.current}
              onChange={(e) => !isViewer && updateData({
                enrollment: {
                  ...data.enrollment,
                  infant: { ...data.enrollment.infant, current: parseInt(e.target.value) || 0 }
                }
              })}
              disabled={isViewer}
              className={`w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 ${
                isViewer ? 'bg-gray-100 cursor-not-allowed' : ''
              }`}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

// Goal View Component
const GoalView = ({ goalKey, data, updateData, userRole }) => {
  const goal = data.goals[goalKey];
  const quarters = ['q1', 'q2', 'q3', 'q4'];
  const quarterNames = { q1: 'Q1 (Jan-Mar)', q2: 'Q2 (Apr-Jun)', q3: 'Q3 (Jul-Sep)', q4: 'Q4 (Oct-Dec)' };

  const isViewer = userRole === 'viewer';

  const toggleMilestone = (quarter, milestoneIndex) => {
    if (isViewer) return; // Don't allow viewers to toggle
    const newGoals = { ...data.goals };
    newGoals[goalKey].milestones[quarter][milestoneIndex].completed = 
      !newGoals[goalKey].milestones[quarter][milestoneIndex].completed;
    updateData({ goals: newGoals });
  };

  const calculateProgress = () => {
    const allMilestones = Object.values(goal.milestones).flat();
    const completed = allMilestones.filter(m => m.completed).length;
    return (completed / allMilestones.length) * 100;
  };

  const progress = calculateProgress();

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-md p-6">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">{goal.name}</h2>
        {isViewer && (
          <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-800">👁️ You have view-only access. Contact an admin to update milestones.</p>
          </div>
        )}
        <div className="mt-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-600">Overall Progress</span>
            <span className="text-2xl font-bold text-emerald-600">{progress.toFixed(0)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-4">
            <div
              className="h-4 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-500"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>
      </div>

      {quarters.map((quarter) => {
        const milestones = goal.milestones[quarter];
        const completed = milestones.filter(m => m.completed).length;
        const quarterProgress = (completed / milestones.length) * 100;

        return (
          <div key={quarter} className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-800">{quarterNames[quarter]}</h3>
              <div className="flex items-center space-x-2">
                <span className="text-sm font-medium text-gray-600">{completed}/{milestones.length}</span>
                <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                  quarterProgress === 100 ? 'bg-green-100 text-green-700' :
                  quarterProgress > 0 ? 'bg-yellow-100 text-yellow-700' :
                  'bg-gray-100 text-gray-600'
                }`}>
                  {quarterProgress.toFixed(0)}%
                </div>
              </div>
            </div>
            <div className="space-y-3">
              {milestones.map((milestone, index) => (
                <div
                  key={index}
                  onClick={() => toggleMilestone(quarter, index)}
                  className={`flex items-start space-x-3 p-3 rounded-lg transition-colors ${
                    isViewer 
                      ? 'cursor-default' 
                      : 'hover:bg-gray-50 cursor-pointer group'
                  }`}
                >
                  <div className="mt-0.5">
                    {milestone.completed ? (
                      <CheckCircle className="text-emerald-500" size={20} />
                    ) : (
                      <Circle className={`text-gray-300 ${!isViewer && 'group-hover:text-gray-400'}`} size={20} />
                    )}
                  </div>
                  <span className={`flex-1 text-sm ${
                    milestone.completed ? 'text-gray-500 line-through' : 'text-gray-700'
                  }`}>
                    {milestone.text}
                  </span>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};

// Budget Tracker Component
const BudgetTracker = ({ data, updateData, userRole }) => {
  const totalSpent = data.budget.categories.reduce((sum, cat) => sum + cat.spent, 0);
  const totalBudget = data.budget.categories.reduce((sum, cat) => sum + cat.budgeted, 0);

  const isViewer = userRole === 'viewer';

  const updateCategorySpent = (index, value) => {
    if (isViewer) return;
    const newCategories = [...data.budget.categories];
    newCategories[index].spent = parseFloat(value) || 0;
    updateData({
      budget: {
        ...data.budget,
        categories: newCategories,
        spent: newCategories.reduce((sum, cat) => sum + cat.spent, 0)
      }
    });
  };

  const pieData = data.budget.categories.map(cat => ({
    name: cat.name,
    value: cat.budgeted
  }));

  const COLORS = ['#10b981', '#3b82f6', '#8b5cf6', '#f59e0b', '#ef4444', '#ec4899', '#6366f1'];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Budget Tracker</h2>
        <p className="text-gray-600">Monitor spending across all budget categories</p>
        {isViewer && (
          <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-800">👁️ You have view-only access. Contact an admin to update budget data.</p>
          </div>
        )}
      </div>

      {/* Overall Budget Summary */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <p className="text-sm font-medium text-gray-600 mb-2">Total Budget</p>
            <p className="text-3xl font-bold text-gray-800">${totalBudget.toLocaleString()}</p>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-600 mb-2">Total Spent</p>
            <p className="text-3xl font-bold text-emerald-600">${totalSpent.toLocaleString()}</p>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-600 mb-2">Remaining</p>
            <p className="text-3xl font-bold text-blue-600">${(totalBudget - totalSpent).toLocaleString()}</p>
          </div>
        </div>
        <div className="mt-6">
          <div className="w-full bg-gray-200 rounded-full h-4">
            <div
              className="h-4 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-500"
              style={{ width: `${(totalSpent / totalBudget) * 100}%` }}
            ></div>
          </div>
          <p className="text-sm text-gray-600 mt-2">{((totalSpent / totalBudget) * 100).toFixed(1)}% of budget used</p>
        </div>
      </div>

      {/* Budget Allocation Chart */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-6">Budget Allocation</h3>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={(entry) => `${entry.name}: ${((entry.value / totalBudget) * 100).toFixed(0)}%`}
              outerRadius={100}
              fill="#8884d8"
              dataKey="value"
            >
              {pieData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Category Details */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-6">Category Spending</h3>
        <div className="space-y-4">
          {data.budget.categories.map((category, index) => {
            const percentage = (category.spent / category.budgeted) * 100;
            const isOverBudget = percentage > 100;
            return (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium text-gray-700">{category.name}</h4>
                  <div className="flex items-center space-x-2">
                    <input
                      type="number"
                      value={category.spent}
                      onChange={(e) => updateCategorySpent(index, e.target.value)}
                      disabled={isViewer}
                      className={`w-24 px-2 py-1 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-emerald-500 ${
                        isViewer ? 'bg-gray-100 cursor-not-allowed' : ''
                      }`}
                      placeholder="Spent"
                    />
                    <span className="text-sm text-gray-500">/ ${category.budgeted.toLocaleString()}</span>
                  </div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all duration-500 ${
                      isOverBudget ? 'bg-red-500' : 'bg-emerald-500'
                    }`}
                    style={{ width: `${Math.min(percentage, 100)}%` }}
                  ></div>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-600">{percentage.toFixed(1)}% used</span>
                  {isOverBudget && (
                    <span className="text-red-600 flex items-center">
                      <AlertCircle size={14} className="mr-1" />
                      Over budget by ${(category.spent - category.budgeted).toLocaleString()}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// Metrics View Component
const MetricsView = ({ data, updateData, userRole }) => {
  const isViewer = userRole === 'viewer';

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Key Metrics</h2>
        <p className="text-gray-600">Track enrollment, staff, and satisfaction metrics</p>
        {isViewer && (
          <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-800">👁️ You have view-only access. Contact an admin to update metrics.</p>
          </div>
        )}
      </div>

      {/* Enrollment Metrics */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-6">Enrollment Metrics</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="p-4 bg-emerald-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">Current Enrollment</p>
            <p className="text-2xl font-bold text-emerald-700">{data.enrollment.current}</p>
          </div>
          <div className="p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">Target</p>
            <p className="text-2xl font-bold text-blue-700">{data.enrollment.target}</p>
          </div>
          <div className="p-4 bg-purple-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">Capacity</p>
            <p className="text-2xl font-bold text-purple-700">{data.enrollment.capacity}</p>
          </div>
          <div className="p-4 bg-amber-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">Waitlist</p>
            <p className="text-2xl font-bold text-amber-700">{data.enrollment.waitlist}</p>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data.enrollment.monthly}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="enrolled" fill="#10b981" name="Enrolled" />
            <Bar dataKey="target" fill="#6366f1" name="Target" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Staff Metrics */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-6">Staff Metrics</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Staff Turnover %</label>
            <input
              type="number"
              value={data.staff.turnover}
              onChange={(e) => !isViewer && updateData({
                staff: { ...data.staff, turnover: parseFloat(e.target.value) || 0 }
              })}
              disabled={isViewer}
              className={`w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 ${
                isViewer ? 'bg-gray-100 cursor-not-allowed' : ''
              }`}
              step="0.1"
            />
            <p className="text-xs text-gray-500 mt-1">Target: &lt;{data.staff.targetTurnover}%</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Staff Satisfaction (out of 5)</label>
            <input
              type="number"
              value={data.staff.satisfaction}
              onChange={(e) => !isViewer && updateData({
                staff: { ...data.staff, satisfaction: parseFloat(e.target.value) || 0 }
              })}
              disabled={isViewer}
              className={`w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 ${
                isViewer ? 'bg-gray-100 cursor-not-allowed' : ''
              }`}
              step="0.1"
              max="5"
            />
            <p className="text-xs text-gray-500 mt-1">Target: {data.staff.targetSatisfaction}+</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Total Staff</label>
            <input
              type="number"
              value={data.staff.total}
              onChange={(e) => !isViewer && updateData({
                staff: { ...data.staff, total: parseInt(e.target.value) || 0 }
              })}
              disabled={isViewer}
              className={`w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 ${
                isViewer ? 'bg-gray-100 cursor-not-allowed' : ''
              }`}
            />
          </div>
        </div>
      </div>

      {/* Parent Satisfaction */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-6">Parent Satisfaction</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Overall Satisfaction %</label>
            <input
              type="number"
              value={data.parentSatisfaction.current}
              onChange={(e) => !isViewer && updateData({
                parentSatisfaction: { ...data.parentSatisfaction, current: parseFloat(e.target.value) || 0 }
              })}
              disabled={isViewer}
              className={`w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 ${
                isViewer ? 'bg-gray-100 cursor-not-allowed' : ''
              }`}
              step="0.1"
              max="100"
            />
            <p className="text-xs text-gray-500 mt-1">Target: {data.parentSatisfaction.target}%+</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Would Recommend %</label>
            <input
              type="number"
              value={data.parentSatisfaction.wouldRecommend}
              onChange={(e) => !isViewer && updateData({
                parentSatisfaction: { ...data.parentSatisfaction, wouldRecommend: parseFloat(e.target.value) || 0 }
              })}
              disabled={isViewer}
              className={`w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 ${
                isViewer ? 'bg-gray-100 cursor-not-allowed' : ''
              }`}
              step="0.1"
              max="100"
            />
            <p className="text-xs text-gray-500 mt-1">Target: 95%+</p>
          </div>
        </div>
      </div>
    </div>
  );
};

// Google Reviews Tracker Component
const GoogleReviewsTracker = ({ data, updateData, userRole }) => {
  const reviews = data.googleReviews;
  const ratingProgress = ((reviews.currentRating - 4.6) / (reviews.targetRating - 4.6)) * 100;
  const countProgress = (reviews.currentCount / reviews.targetCount) * 100;

  const isViewer = userRole === 'viewer';

  const updateCurrentReviews = (rating, count) => {
    if (isViewer) return;
    const newReviews = { ...data.googleReviews, currentRating: rating, currentCount: count };
    updateData({ googleReviews: newReviews });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-stone-800 mb-2">Google Reviews Tracker</h2>
        <p className="text-stone-600">Monitor and improve your online reputation</p>
        {isViewer && (
          <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-800">👁️ You have view-only access. Contact an admin to update review data.</p>
          </div>
        )}
      </div>

      {/* Current Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl shadow-md p-6 border border-orange-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-stone-800">Current Rating</h3>
            <Star className="text-amber-500" size={32} fill="currentColor" />
          </div>
          <div className="space-y-4">
            <div className="flex items-baseline space-x-3">
              <span className="text-5xl font-bold text-amber-600">{reviews.currentRating.toFixed(1)}</span>
              <span className="text-2xl text-stone-600">/ 5.0</span>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-stone-600">Target: {reviews.targetRating} stars</span>
                <span className="text-sm font-medium text-amber-700">{ratingProgress.toFixed(0)}%</span>
              </div>
              <div className="w-full bg-stone-200 rounded-full h-3">
                <div
                  className="h-3 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 transition-all duration-500"
                  style={{ width: `${Math.min(ratingProgress, 100)}%` }}
                ></div>
              </div>
            </div>
            <div className="pt-4 border-t border-orange-200">
              <label className="block text-sm font-medium text-stone-700 mb-2">Update Current Rating</label>
              <input
                type="number"
                value={reviews.currentRating}
                onChange={(e) => updateCurrentReviews(parseFloat(e.target.value) || 0, reviews.currentCount)}
                disabled={isViewer}
                step="0.1"
                min="0"
                max="5"
                className={`w-full px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-amber-500 ${
                  isViewer ? 'bg-gray-100 cursor-not-allowed' : ''
                }`}
              />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl shadow-md p-6 border border-emerald-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-stone-800">Review Count</h3>
            <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center">
              <span className="text-2xl font-bold text-emerald-700">#</span>
            </div>
          </div>
          <div className="space-y-4">
            <div className="flex items-baseline space-x-3">
              <span className="text-5xl font-bold text-emerald-700">{reviews.currentCount}</span>
              <span className="text-2xl text-stone-600">reviews</span>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-stone-600">Target: {reviews.targetCount} reviews</span>
                <span className="text-sm font-medium text-emerald-700">{countProgress.toFixed(0)}%</span>
              </div>
              <div className="w-full bg-stone-200 rounded-full h-3">
                <div
                  className="h-3 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-500"
                  style={{ width: `${Math.min(countProgress, 100)}%` }}
                ></div>
              </div>
            </div>
            <div className="pt-4 border-t border-emerald-200">
              <label className="block text-sm font-medium text-stone-700 mb-2">Update Review Count</label>
              <input
                type="number"
                value={reviews.currentCount}
                onChange={(e) => updateCurrentReviews(reviews.currentRating, parseInt(e.target.value) || 0)}
                disabled={isViewer}
                className={`w-full px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-500 ${
                  isViewer ? 'bg-gray-100 cursor-not-allowed' : ''
                }`}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Monthly Progress Chart */}
      <div className="bg-white rounded-xl shadow-md p-6 border border-stone-200">
        <h3 className="text-xl font-bold text-stone-800 mb-6">Monthly Review Growth</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={reviews.monthly}>
            <CartesianGrid strokeDasharray="3 3" stroke="#d6d3d1" />
            <XAxis dataKey="month" stroke="#78716c" />
            <YAxis yAxisId="left" stroke="#78716c" />
            <YAxis yAxisId="right" orientation="right" stroke="#78716c" />
            <Tooltip 
              contentStyle={{ backgroundColor: '#fafaf9', border: '1px solid #d6d3d1' }}
            />
            <Legend />
            <Line yAxisId="left" type="monotone" dataKey="rating" stroke="#f59e0b" strokeWidth={3} name="Rating" />
            <Line yAxisId="right" type="monotone" dataKey="count" stroke="#059669" strokeWidth={3} name="Total Reviews" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Review Campaigns */}
      <div className="bg-white rounded-xl shadow-md p-6 border border-stone-200">
        <h3 className="text-xl font-bold text-stone-800 mb-6">Review Campaigns</h3>
        <p className="text-sm text-stone-600 mb-4">Track your quarterly review request campaigns. Target: Invite 10 satisfied families per quarter.</p>
        <div className="space-y-4">
          {reviews.reviewCampaigns.map((campaign, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-stone-50 rounded-lg border border-stone-200">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <Calendar size={20} className="text-emerald-600" />
                  <span className="font-medium text-stone-800">{new Date(campaign.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                </div>
                <div className="flex items-center space-x-4 text-sm text-stone-600">
                  <span>Families Invited: {campaign.families}</span>
                  <span>Completed: {campaign.completed}</span>
                  <span className="text-emerald-600 font-medium">{((campaign.completed / campaign.families) * 100).toFixed(0)}% response rate</span>
                </div>
              </div>
              <input
                type="number"
                value={campaign.completed}
                onChange={(e) => {
                  if (isViewer) return;
                  const newCampaigns = [...reviews.reviewCampaigns];
                  newCampaigns[index].completed = parseInt(e.target.value) || 0;
                  updateData({ googleReviews: { ...reviews, reviewCampaigns: newCampaigns } });
                }}
                disabled={isViewer}
                className={`w-20 px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-500 ${
                  isViewer ? 'bg-gray-100 cursor-not-allowed' : ''
                }`}
                placeholder="Done"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Tips & Best Practices */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl shadow-md p-6 border border-blue-200">
        <h3 className="text-xl font-bold text-stone-800 mb-4">Review Campaign Best Practices</h3>
        <ul className="space-y-3 text-sm text-stone-700">
          <li className="flex items-start space-x-3">
            <CheckCircle size={20} className="text-emerald-600 mt-0.5 flex-shrink-0" />
            <span><strong>Timing is key:</strong> Ask within 24-48 hours of a positive interaction</span>
          </li>
          <li className="flex items-start space-x-3">
            <CheckCircle size={20} className="text-emerald-600 mt-0.5 flex-shrink-0" />
            <span><strong>Personal touch:</strong> Handwritten notes or personal emails work better</span>
          </li>
          <li className="flex items-start space-x-3">
            <CheckCircle size={20} className="text-emerald-600 mt-0.5 flex-shrink-0" />
            <span><strong>Make it easy:</strong> Include direct link to your Google Business Profile</span>
          </li>
          <li className="flex items-start space-x-3">
            <CheckCircle size={20} className="text-emerald-600 mt-0.5 flex-shrink-0" />
            <span><strong>Target satisfied families:</strong> Focus on families who have expressed satisfaction</span>
          </li>
        </ul>
      </div>
    </div>
  );
};

// Calendar View Component  
const CalendarView = ({ data, updateData, userRole }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showAddEvent, setShowAddEvent] = useState(false);
  const [newEvent, setNewEvent] = useState({ title: '', date: '', category: 'family' });

  const isViewer = userRole === 'viewer';

  const categories = {
    all: { label: 'All Events', color: 'stone' },
    staff: { label: 'Staff Events', color: 'blue' },
    family: { label: 'Family Events', color: 'emerald' },
    curriculum: { label: 'Curriculum', color: 'purple' },
    enrollment: { label: 'Enrollment', color: 'amber' },
    fundraising: { label: 'Fundraising', color: 'rose' }
  };

  const filteredEvents = selectedCategory === 'all' 
    ? data.calendar.events 
    : data.calendar.events.filter(e => e.category === selectedCategory);

  const groupEventsByMonth = (events) => {
    const grouped = {};
    events.forEach(event => {
      const month = new Date(event.date).toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
      if (!grouped[month]) grouped[month] = [];
      grouped[month].push(event);
    });
    return grouped;
  };

  const groupedEvents = groupEventsByMonth(filteredEvents);

  const toggleEventComplete = (eventId) => {
    if (isViewer) return; // Don't allow viewers to toggle
    const newEvents = data.calendar.events.map(event =>
      event.id === eventId ? { ...event, completed: !event.completed } : event
    );
    updateData({ calendar: { events: newEvents } });
  };

  const addEvent = () => {
    if (isViewer) return; // Don't allow viewers to add events
    if (newEvent.title && newEvent.date) {
      const newEventObj = {
        id: Math.max(...data.calendar.events.map(e => e.id)) + 1,
        title: newEvent.title,
        date: newEvent.date,
        category: newEvent.category,
        completed: false
      };
      updateData({ calendar: { events: [...data.calendar.events, newEventObj] } });
      setNewEvent({ title: '', date: '', category: 'family' });
      setShowAddEvent(false);
    }
  };

  const getUpcomingEvents = () => {
    const today = new Date();
    return data.calendar.events
      .filter(e => !e.completed && new Date(e.date) >= today)
      .sort((a, b) => new Date(a.date) - new Date(b.date))
      .slice(0, 5);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-stone-800 mb-2">Team Calendar</h2>
          <p className="text-stone-600">Track all events, deadlines, and milestones for 2026</p>
          {isViewer && (
            <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-sm text-blue-800">👁️ You have view-only access. Contact an admin to mark events complete or add new events.</p>
            </div>
          )}
        </div>
        {!isViewer && (
          <button
            onClick={() => setShowAddEvent(!showAddEvent)}
            className="flex items-center justify-center space-x-2 px-6 py-3 bg-emerald-700 text-white rounded-lg hover:bg-emerald-800 transition-colors shadow-md"
          >
            <Plus size={20} />
            <span>Add Event</span>
          </button>
        )}
      </div>

      {/* Add Event Form */}
      {showAddEvent && (
        <div className="bg-white rounded-xl shadow-md p-6 border border-stone-200">
          <h3 className="text-lg font-bold text-stone-800 mb-4">Add New Event</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-2">Event Title</label>
              <input
                type="text"
                value={newEvent.title}
                onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
                className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                placeholder="Event name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-2">Date</label>
              <input
                type="date"
                value={newEvent.date}
                onChange={(e) => setNewEvent({ ...newEvent, date: e.target.value })}
                className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-2">Category</label>
              <select
                value={newEvent.category}
                onChange={(e) => setNewEvent({ ...newEvent, category: e.target.value })}
                className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
              >
                {Object.entries(categories).filter(([key]) => key !== 'all').map(([key, cat]) => (
                  <option key={key} value={key}>{cat.label}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="flex items-center space-x-3 mt-4">
            <button
              onClick={addEvent}
              className="px-6 py-2 bg-emerald-700 text-white rounded-lg hover:bg-emerald-800 transition-colors"
            >
              Add Event
            </button>
            <button
              onClick={() => setShowAddEvent(false)}
              className="px-6 py-2 bg-stone-200 text-stone-700 rounded-lg hover:bg-stone-300 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Upcoming Events Highlight */}
      <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl shadow-md p-6 border border-amber-200">
        <h3 className="text-xl font-bold text-stone-800 mb-4 flex items-center space-x-2">
          <AlertCircle className="text-amber-600" size={24} />
          <span>Upcoming Events (Next 5)</span>
        </h3>
        <div className="space-y-3">
          {getUpcomingEvents().map(event => (
            <div key={event.id} className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 p-4 bg-white rounded-lg border border-amber-200">
              <div className="flex items-center space-x-3 flex-1">
                <div className={`w-3 h-3 rounded-full bg-${categories[event.category].color}-500 flex-shrink-0`}></div>
                <div>
                  <p className="font-medium text-stone-800">{event.title}</p>
                  <p className="text-sm text-stone-600">{new Date(event.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</p>
                </div>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-medium bg-${categories[event.category].color}-100 text-${categories[event.category].color}-700 whitespace-nowrap`}>
                {categories[event.category].label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Category Filter */}
      <div className="bg-white rounded-xl shadow-md p-6 border border-stone-200">
        <h3 className="text-lg font-semibold text-stone-800 mb-4">Filter by Category</h3>
        <div className="flex flex-wrap gap-2">
          {Object.entries(categories).map(([key, cat]) => (
            <button
              key={key}
              onClick={() => setSelectedCategory(key)}
              className={`px-4 py-2 rounded-lg transition-colors text-sm font-medium ${
                selectedCategory === key
                  ? 'bg-emerald-700 text-white shadow-md'
                  : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Events by Month */}
      {Object.entries(groupedEvents).map(([month, events]) => (
        <div key={month} className="bg-white rounded-xl shadow-md p-6 border border-stone-200">
          <h3 className="text-xl font-bold text-stone-800 mb-4">{month}</h3>
          <div className="space-y-3">
            {events.sort((a, b) => new Date(a.date) - new Date(b.date)).map(event => {
              const isPast = new Date(event.date) < new Date();
              return (
                <div
                  key={event.id}
                  onClick={() => toggleEventComplete(event.id)}
                  className={`flex flex-col md:flex-row md:items-center md:justify-between gap-3 p-4 rounded-lg border transition-all ${
                    isViewer ? 'cursor-default' : 'cursor-pointer'
                  } ${
                    event.completed
                      ? 'bg-stone-50 border-stone-200'
                      : isPast
                      ? 'bg-red-50 border-red-200'
                      : `bg-white border-stone-200 ${!isViewer && 'hover:border-emerald-300 hover:bg-emerald-50'}`
                  }`}
                >
                  <div className="flex items-center space-x-4 flex-1">
                    <div className="flex-shrink-0">
                      {event.completed ? (
                        <CheckCircle className="text-emerald-600" size={24} />
                      ) : (
                        <Circle className="text-stone-300" size={24} />
                      )}
                    </div>
                    <div className="flex-1">
                      <p className={`font-medium ${event.completed ? 'text-stone-500 line-through' : 'text-stone-800'}`}>
                        {event.title}
                      </p>
                      <p className="text-sm text-stone-600">
                        {new Date(event.date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                      </p>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium bg-${categories[event.category].color}-100 text-${categories[event.category].color}-700 whitespace-nowrap`}>
                    {categories[event.category].label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
};

export default MuseAcademyDashboard;
