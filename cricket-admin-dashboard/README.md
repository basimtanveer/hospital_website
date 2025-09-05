# Cricket Club Management System

A comprehensive cricket club management dashboard built with React, Vite, Tailwind CSS, Redux Toolkit, and modern UI libraries.

## 🚀 Features

### Role-Based Access Control
- **SuperAdmin**: Complete system control (basimjutt2017@gmail.com)
- **Admin**: Club management capabilities
- **Player**: View personal and club statistics

### Core Functionalities

#### SuperAdmin Features
- ✅ Manage all users (admins and players)
- ✅ Approve/reject admin club registration requests
- ✅ Manage all clubs and their details
- ✅ View system-wide analytics and statistics
- ✅ Manage cricket grounds
- ✅ Full access to all features

#### Admin Features
- ✅ Register as club admin (requires SuperAdmin approval)
- ✅ Manage club players
- ✅ Schedule and manage matches
- ✅ View and update club statistics
- ✅ Track top batsmen and bowlers
- ✅ View available grounds
- ✅ Contact other clubs for matches
- ✅ Manage match history and upcoming matches

#### Player Features
- ✅ View personal statistics
- ✅ Check club matches (history and upcoming)
- ✅ View club statistics
- ✅ Access performance analytics

## 🛠️ Tech Stack

- **Frontend Framework**: React 18 with Vite
- **Styling**: Tailwind CSS (latest)
- **State Management**: Redux Toolkit + Context API
- **UI Components**: Shadcn/ui components
- **Animations**: Framer Motion + GSAP
- **Charts**: Recharts
- **Forms**: React Hook Form + Zod validation
- **Routing**: React Router DOM
- **Date Handling**: date-fns
- **Icons**: Lucide React
- **Notifications**: React Hot Toast

## 📦 Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd cricket-admin-dashboard
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to:
```
http://localhost:5173
```

## 🔐 Demo Credentials

### SuperAdmin
- **Email**: basimjutt2017@gmail.com
- **Password**: password123

### Admin
- **Email**: admin@test.com
- **Password**: password123

### Player
- **Email**: player@test.com
- **Password**: password123

## 📱 Features Overview

### Dashboard
- Interactive charts and graphs
- Real-time statistics
- Recent activity feed
- Performance metrics
- Revenue tracking (Admin/SuperAdmin)
- Player performance analytics

### User Management (SuperAdmin)
- User CRUD operations
- Pending approval system
- Role assignment
- User filtering and search
- Export functionality

### Club Management
- Club registration and approval
- Club statistics tracking
- Player management per club
- Match scheduling
- Performance analytics

### Match Management
- Schedule matches
- Send/receive match requests
- Track match history
- View upcoming matches
- Match statistics

### Player Management
- Player registration
- Performance tracking
- Statistics visualization
- Top performers leaderboard
- Individual player stats page

### Grounds Management
- View available grounds
- Book grounds for matches
- Check availability
- Manage facilities

## 🎨 UI Features

- **Modern Design**: Beautiful gradient backgrounds and card-based layouts
- **Responsive**: Works seamlessly on all devices
- **Animations**: Smooth transitions using Framer Motion and GSAP
- **Dark Mode Support**: Toggle between light and dark themes
- **Interactive Charts**: Various chart types for data visualization
- **Modals**: CRUD operations with beautiful modal dialogs
- **Toast Notifications**: Real-time feedback for user actions

## 📊 Data Visualization

- Line charts for trend analysis
- Bar charts for comparisons
- Pie charts for distribution
- Area charts for performance tracking
- Radar charts for skill assessment

## 🔄 State Management

The application uses a hybrid approach:
- **Redux Toolkit**: For global state management
- **Context API**: For authentication state
- **Local State**: For component-specific state

## 🚦 Project Structure

```
src/
├── components/
│   ├── ui/           # Shadcn UI components
│   ├── layout/       # Layout components (Header, Sidebar)
│   ├── auth/         # Authentication components
│   ├── dashboard/    # Dashboard specific components
│   ├── charts/       # Chart components
│   └── modals/       # Modal components
├── pages/           # Page components
├── store/           # Redux store and slices
├── context/         # React Context providers
├── lib/            # Utility functions
├── hooks/          # Custom React hooks
├── services/       # API services
└── constants/      # Application constants
```

## 🔧 Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
```

## 🌟 Key Features Implementation

1. **Role-based routing**: Different dashboards and features based on user role
2. **Real-time updates**: Mock real-time data updates
3. **Form validation**: Comprehensive form validation using Zod
4. **Data tables**: Sortable and filterable data tables
5. **Export functionality**: Export data to various formats
6. **Search and filters**: Advanced search and filtering options
7. **Responsive design**: Mobile-first approach
8. **Performance optimized**: Lazy loading and code splitting

## 📝 Notes

- This is a demo application with mock data
- In production, replace mock API calls with actual backend endpoints
- Authentication is simulated for demonstration purposes
- All data is stored in browser memory and localStorage

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

## 📄 License

MIT License

---

Built with ❤️ using React, Vite, and modern web technologies