# TechFest Admin Portal

A modern, responsive admin dashboard for managing TechFest event registrations.

## 🚀 Features

- **Registration Management**: View, approve, reject, and manage event registrations
- **Real-time Search**: Filter registrations by reference ID, name, or email
- **Event Filtering**: Filter by specific event types
- **Statistics Dashboard**: Track registration metrics and status distribution
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Modern UI**: Beautiful gradient backgrounds and smooth animations

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Dashboard.jsx    # Main dashboard component
│   ├── EventsTable.jsx  # Registration table
│   ├── HeaderControls.jsx # Search and filter controls
│   ├── Layout.jsx       # Main layout wrapper
│   ├── LoadingSpinner.jsx # Loading component
│   └── StatsCard.jsx    # Statistics card component
├── hooks/               # Custom React hooks
│   └── useRegistrations.js # Registration data management
├── pages/               # Page components
│   └── AdminDashboard.jsx # Legacy dashboard (can be removed)
├── utils/               # Utility functions and constants
│   └── constants.js     # Application constants
├── App.jsx              # Main application component
├── main.jsx             # Application entry point
└── index.css            # Global styles and Tailwind imports
```

## 🛠️ Technologies Used

- **React 18** - Modern React with hooks
- **Tailwind CSS** - Utility-first CSS framework
- **JavaScript ES6+** - Modern JavaScript features

## 🎯 Key Components

### Layout Component

- Header with branding and user info
- Integrated search and filter controls
- Responsive footer with navigation links

### Dashboard Component

- Statistics cards with real-time data
- Registrations table with sorting and filtering
- Modal for detailed registration view
- Status management (Approve/Reject/Pending)

### EventsTable Component

- Responsive table with horizontal scrolling
- Click-to-view functionality
- Status badges with color coding
- Action buttons for each registration

## 🎨 Design System

### Color Palette

- **Primary**: Blue gradient (#3b82f6)
- **Success**: Green (#00b09b)
- **Warning**: Yellow (#feca57)
- **Danger**: Red (#ff6b6b)
- **Background**: Dark slate gradient

### Typography

- **Headings**: Space Grotesk font
- **Body**: Inter font
- **Sizes**: Responsive scaling from mobile to desktop

## 📱 Responsive Features

- **Mobile**: Stacked layout, touch-friendly controls
- **Tablet**: Optimized spacing, readable text
- **Desktop**: Full-featured dashboard with maximum data visibility

## 🔧 Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start development server:

   ```bash
   npm run dev
   ```

3. Open browser and navigate to `http://localhost:5173`

## 📊 Data Management

The application uses mock data for demonstration. To connect to a real API:

1. Update `useRegistrations.js` hook
2. Replace mock data with actual API calls
3. Add error handling for network requests
4. Implement authentication and authorization

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 🔄 Future Enhancements

- [ ] Real-time updates with WebSocket
- [ ] Advanced filtering and sorting
- [ ] Data export functionality (CSV, PDF)
- [ ] User role management
- [ ] Email notifications
- [ ] Analytics and reporting
- [ ] Bulk operations
- [ ] Audit logging

## 🐛 Troubleshooting

### Common Issues

1. **Styling not loading**: Ensure Tailwind CSS is properly configured
2. **Component not rendering**: Check import paths and component exports
3. **State not updating**: Verify React hooks are used correctly
4. **Responsive issues**: Test on different screen sizes

### Performance Tips

- Use React.memo for expensive components
- Implement virtual scrolling for large datasets
- Optimize re-renders with useCallback and useMemo
- Lazy load components when possible

## 📝 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

---

**Built with ❤️ for TechFest 2024**
