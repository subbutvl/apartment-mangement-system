# 🏢 ApartmentMS - Comprehensive Apartment Management System

A modern, full-featured apartment management system built with React, TypeScript, and Tailwind CSS. Designed for residential societies, apartment complexes, and housing communities to streamline operations, enhance communication, and improve resident experience.

![ApartmentMS Dashboard](https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1200&h=600&fit=crop)

## 🌟 Key Features

### 👥 **User Management**
- **Multi-role Access Control** - Admin, Tenant, Owner, Security, and Staff roles
- **Secure Authentication** - Email-based authentication with password protection
- **User Registration** - Self-service registration with admin approval
- **Profile Management** - Personalized user profiles and preferences
- **Security Features** - Password reset, account recovery, and session management
- **Notification Preferences** - Customizable communication channels and alert types
- **Permission-based Access** - Granular control over system features and data

### 👨‍💼 **Administration Management**
- **Comprehensive Dashboard** - Real-time analytics and overview
- **Unit & Resident Management** - Complete resident lifecycle management
- **Financial Management** - Maintenance bills, payments, and financial tracking
- **Communication Hub** - Notices, announcements, and messaging
- **Reports & Analytics** - Detailed insights and performance metrics

### 🏠 **Unit & Resident Management**
- **Unit Portfolio** - Complete unit database with details
- **Resident Profiles** - Family members, emergency contacts, move-in history
- **Tenant History** - Complete rental history and contract management
- **Vehicle Management** - Parking passes and vehicle registration
- **Domestic Staff** - House help registration and access control
- **Financial History** - Unit-wise transaction tracking

### 💰 **Financial Management**
- **Maintenance Billing** - Automated bill generation and tracking
- **Payment Processing** - Multiple payment methods support
- **Transaction History** - Complete financial audit trail
- **Overdue Management** - Late fee calculation and reminders
- **Collection Analytics** - Payment performance insights
- **Expense Tracking** - Society expense management

### 📢 **Communication & Notices**
- **Notice Board** - Society-wide announcements
- **Targeted Messaging** - Role-based communication
- **Emergency Alerts** - Critical notifications system
- **Discussion Forums** - Community interaction platform
- **Document Sharing** - Important document distribution

### 👥 **Visitor Management**
- **Digital Entry/Exit** - Streamlined visitor tracking
- **Pre-approval System** - Advance visitor registration
- **Security Integration** - Guard verification and logging
- **Visitor Analytics** - Traffic patterns and security insights
- **Pass Management** - Single, daily, weekly, and monthly passes

### 🏊‍♂️ **Amenities & Booking**
- **Facility Management** - Gym, pool, courts, event halls
- **Time Slot Booking** - Fitness facilities with slot management
- **Event Booking** - Community hall and roof garden reservations
- **Capacity Management** - Real-time availability tracking
- **Booking Analytics** - Usage patterns and revenue tracking
- **Rule Enforcement** - Automated policy compliance

### 🔧 **Service Management**
- **Service Requests** - Maintenance and repair requests
- **Provider Network** - Verified service professional database
- **Work Order Management** - Task assignment and tracking
- **Service Analytics** - Performance and cost analysis
- **Rating System** - Service quality feedback

### 🏪 **Vendor Management**
- **Vendor Database** - Complete vendor profiles
- **Contract Management** - Terms, rates, and renewal tracking
- **Performance Monitoring** - Service quality and reliability metrics
- **Verification System** - Credential and license tracking
- **Payment Management** - Vendor billing and payment tracking

### 📁 **Document Repository**
- **Centralized Storage** - All society documents in one place
- **Access Control** - Role-based document access
- **Version Control** - Document versioning and history
- **Category Management** - Organized document classification
- **Search & Discovery** - Advanced search with tags

### 📊 **Reports & Analytics**
- **Financial Reports** - Income, expenses, and profitability analysis
- **Occupancy Analytics** - Unit utilization and demographics
- **Service Performance** - Complaint resolution and service metrics
- **Visitor Analytics** - Security and traffic insights
- **Custom Reports** - Configurable reporting dashboard

### ⚙️ **System Settings**
- **Society Configuration** - Basic settings and preferences
- **User Management** - Role-based access control
- **Notification Settings** - Communication preferences
- **Security Settings** - Password policies and session management
- **System Backup** - Data protection and recovery

## 🚀 Technology Stack

### **Frontend**
- **React 18** - Modern React with hooks and context
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **Shadcn/ui** - Modern component library
- **Lucide React** - Beautiful icon library
- **React Router** - Client-side routing
- **React Hook Form** - Form management
- **Date-fns** - Date manipulation
- **Recharts** - Data visualization

### **Design System**
- **Responsive Design** - Mobile-first approach
- **Dark/Light Theme** - System-wide theme support
- **Modern UI/UX** - Apple-level design aesthetics
- **Micro-interactions** - Smooth animations and transitions
- **Accessibility** - WCAG compliant interface

### **State Management**
- **React Context** - Global state management
- **Local Storage** - Client-side data persistence
- **Custom Hooks** - Reusable business logic

## 📦 Installation & Setup

### **Prerequisites**
- Node.js 18+ 
- npm or yarn package manager
- Modern web browser (Chrome, Firefox, Safari, Edge)

### **Local Development Setup**

1. **Clone the Repository**
   ```bash
   git clone https://github.com/your-username/apartmentms.git
   cd apartmentms
   ```

2. **Install Dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open in Browser**
   ```
   http://localhost:5173
   ```

### **Demo Credentials**
```
Admin Account:
Email: admin@society.com
Password: admin123

Resident Account:
Email: resident@society.com
Password: resident123

Owner Account:
Email: owner@society.com
Password: owner123

Security Account:
Email: security@society.com
Password: security123

Staff Account:
Email: staff@society.com
Password: staff123
```

## 🌐 Hosting & Deployment

### **Build for Production**
```bash
npm run build
# or
yarn build
```

### **Deployment Options**

#### **1. Netlify (Recommended)**
1. Build the project: `npm run build`
2. Upload `dist` folder to Netlify
3. Configure redirects for SPA routing

#### **2. Vercel**
1. Connect your GitHub repository
2. Vercel will auto-detect Vite configuration
3. Deploy with zero configuration

#### **3. GitHub Pages**
```bash
npm run build
npm run preview
```

#### **4. Docker Deployment**
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 5173
CMD ["npm", "run", "preview"]
```

#### **5. Traditional Web Server**
- Upload `dist` folder contents to web server
- Configure server for SPA routing (redirect all routes to index.html)

### **Environment Configuration**
Create `.env` file for production:
```env
VITE_APP_NAME=ApartmentMS
VITE_API_URL=your-api-url
VITE_ENVIRONMENT=production
```

## 📁 Project Structure

```
apartmentms/
├── src/
│   ├── components/           # Reusable UI components
│   │   ├── ui/              # Shadcn/ui components
│   │   ├── Auth/            # Authentication components
│   │   ├── Dashboard/       # Dashboard widgets
│   │   ├── Layout/          # Layout components
│   │   ├── Features/        # Feature-specific components
│   │   ├── Amenities/       # Amenity management
│   │   ├── Units/           # Unit management
│   │   ├── Visitors/        # Visitor management
│   │   └── Services/        # Service management
│   ├── contexts/            # React context providers
│   │   ├── AuthContext.tsx  # Authentication state
│   │   └── DataContext.tsx  # Application data state
│   ├── hooks/               # Custom React hooks
│   ├── lib/                 # Utility functions
│   ├── pages/               # Page components
│   │   ├── Dashboard.tsx    # Main dashboard
│   │   ├── Residents.tsx    # Unit & resident management
│   │   ├── Financial.tsx    # Financial management
│   │   ├── Communication.tsx # Communication hub
│   │   ├── Complaints.tsx   # Complaint management
│   │   ├── Visitors.tsx     # Visitor management
│   │   ├── Amenities.tsx    # Amenity booking
│   │   ├── Services.tsx     # Service requests
│   │   ├── Vendors.tsx      # Vendor management
│   │   ├── Documents.tsx    # Document repository
│   │   ├── Reports.tsx      # Analytics & reports
│   │   ├── Settings.tsx     # System settings
│   │   └── Profile.tsx      # User profile management
│   ├── types/               # TypeScript type definitions
│   ├── App.tsx              # Main application component
│   ├── main.tsx             # Application entry point
│   └── index.css            # Global styles
├── public/                  # Static assets
├── components.json          # Shadcn/ui configuration
├── tailwind.config.js       # Tailwind CSS configuration
├── tsconfig.json            # TypeScript configuration
├── vite.config.ts           # Vite configuration
└── package.json             # Dependencies and scripts
```

## 🎯 Usage Guide

### **Getting Started**
1. **Login** - Use demo credentials or create account
2. **Dashboard Overview** - Review key metrics and statistics
3. **Navigation** - Use sidebar to access different modules
4. **Role-based Access** - Features vary based on user role (Admin/Resident/Owner/Security/Staff)

### **Admin Workflow**
1. **Setup Units** - Add building units and resident information
2. **Configure Amenities** - Set up facilities and booking rules
3. **Manage Vendors** - Add service providers and contracts
4. **Process Complaints** - Handle and resolve resident issues
5. **Generate Reports** - Monitor society performance

### **Resident/Owner Workflow**
1. **View Dashboard** - Check personal overview and notifications
2. **Book Amenities** - Reserve facilities and time slots
3. **Submit Requests** - File complaints and service requests
4. **Manage Visitors** - Pre-approve and track visitors
5. **Pay Bills** - View and pay maintenance charges
6. **Update Profile** - Manage personal information and preferences

### **Security Workflow**
1. **Visitor Management** - Register and track visitor entries
2. **Verify Residents** - Confirm resident identity and access
3. **Monitor Entries** - Track society ingress and egress
4. **Handle Emergencies** - Respond to security incidents

### **Staff Workflow**
1. **View Assignments** - Check assigned maintenance tasks
2. **Update Status** - Report progress on work orders
3. **Manage Inventory** - Track maintenance supplies
4. **Submit Reports** - Document completed work

### **Key Integrations**
- **Authentication System** - Secure login with role management
- **Real-time Updates** - Live data synchronization
- **Responsive Design** - Optimal experience on all devices
- **Theme Support** - Dark/light mode toggle

## 🔐 Security Features

- **Role-based Access Control** - Multiple role levels with specific permissions
- **Secure Authentication** - Email verification and password management
- **Session Management** - Secure login sessions with timeout controls
- **Input Validation** - Client-side and server-side validation
- **XSS Protection** - Sanitized data handling
- **Two-Factor Authentication** - Optional enhanced security
- **Data Encryption** - Sensitive information protection
- **Password Policies** - Strong password requirements

## 🎨 Customization

### **Theme Customization**
- Modify `tailwind.config.js` for color schemes
- Update CSS variables in `src/index.css`
- Customize component styles in respective files

### **Adding New Features**
1. Create new component in appropriate folder
2. Add route in `App.tsx`
3. Update navigation in `Sidebar.tsx`
4. Add data models in `types/index.ts`
5. Extend DataContext for state management

## 📱 Browser Support

- **Chrome** 90+
- **Firefox** 88+
- **Safari** 14+
- **Edge** 90+
- **Mobile Safari** iOS 14+
- **Chrome Mobile** Android 90+

## 🔧 Development

### **Available Scripts**
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

### **Code Quality**
- **ESLint** - Code linting and formatting
- **TypeScript** - Type checking and safety
- **Prettier** - Code formatting (recommended)
- **Husky** - Git hooks for quality control (optional)

### **Testing (Recommended Setup)**
```bash
# Add testing dependencies
npm install --save-dev vitest @testing-library/react @testing-library/jest-dom

# Run tests
npm run test
```

## 🐛 Troubleshooting

### **Common Issues**

**Build Errors:**
- Ensure Node.js version is 18+
- Clear node_modules and reinstall: `rm -rf node_modules && npm install`
- Check for TypeScript errors: `npm run type-check`

**Development Server Issues:**
- Port conflicts: Change port in `vite.config.ts`
- Clear browser cache and localStorage
- Restart development server

**Deployment Issues:**
- Verify build output in `dist` folder
- Check server configuration for SPA routing
- Ensure environment variables are set correctly

**Performance Issues:**
- Enable production build optimizations
- Use lazy loading for large components
- Optimize images and assets

## 🤝 Contributing

We welcome contributions! Please follow these guidelines:

1. **Fork the repository**
2. **Create feature branch**: `git checkout -b feature/amazing-feature`
3. **Commit changes**: `git commit -m 'Add amazing feature'`
4. **Push to branch**: `git push origin feature/amazing-feature`
5. **Open Pull Request**

### **Development Guidelines**
- Follow TypeScript best practices
- Maintain consistent code formatting
- Add proper component documentation
- Write meaningful commit messages
- Test thoroughly before submitting

## 🗺️ Roadmap

### **Upcoming Features**
- [ ] **Mobile App** - React Native companion app
- [ ] **API Integration** - Backend API development
- [ ] **Payment Gateway** - Online payment processing
- [ ] **SMS/Email Integration** - Automated notifications
- [ ] **Advanced Analytics** - Machine learning insights
- [ ] **IoT Integration** - Smart home connectivity
- [ ] **Multi-language Support** - Internationalization
- [ ] **Audit Logs** - Comprehensive activity tracking

### **Version 2.0 Plans**
- **Real-time Chat** - Resident communication platform
- **Expense Tracking** - Advanced financial management
- **Maintenance Scheduling** - Preventive maintenance system
- **Emergency Management** - Crisis response system
- **Community Features** - Social networking capabilities

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

For support, email support@apartmentms.com or join our [Discord community](https://discord.gg/apartmentms).

### **Documentation**
- [API Documentation](docs/api.md)
- [Component Guide](docs/components.md)
- [Deployment Guide](docs/deployment.md)
- [Troubleshooting](docs/troubleshooting.md)

## 🙏 Acknowledgments

- **Shadcn/ui** - Excellent component library
- **Lucide** - Beautiful icon set
- **Tailwind CSS** - Amazing utility framework
- **React Team** - Fantastic frontend library
- **Vite Team** - Lightning-fast build tool
- **Open Source Community** - Inspiration and support

---

**Built with ❤️ for modern apartment communities**

*Last updated: January 2025*