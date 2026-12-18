
# WellTrack – Health & Wellbeing Web Application

## 1. Project Overview

WellTrack is a responsive health and wellbeing web application
designed to help users manage their daily wellness activities,
personal appointments, health goals and emotional wellbeing.

The application provides a centralised dashboard where users
can monitor their daily progress, review weekly wellness trends
and manage personal records through a simple and accessible
user interface.

WellTrack was developed as part of a group academic assessment
at Crown Institute of Higher Education (CIHE).

The application is intended for personal wellbeing tracking
and educational purposes. It is not a medical service or a
substitute for professional medical advice.

## 2. Project Objectives

- Provide an accessible and user-friendly wellness platform.
- Allow users to manage daily health and wellbeing records.
- Visualise personal progress through interactive charts.
- Demonstrate modern React frontend development practices.
- Implement reusable components and shared state management.
- Support desktop, tablet and mobile devices.
- Deliver a publicly accessible frontend application.

## 3. Key Features

### Dashboard

- Personalised welcome message.
- Daily step count monitoring.
- Water intake tracking.
- Sleep duration tracking.
- Activity completion statistics.
- Interactive seven-day wellness charts.
- Dynamic metric selection.
- Upcoming appointment summaries.
- Latest mood summary.
- Personalised daily goal progress indicators.

### Wellness Activities

- Add, edit and delete wellness activities.
- Categorise activities.
- Record activity duration.
- Mark activities as completed.
- Search and filter activity records.
- View activity completion statistics.

### Appointments

- Create personal wellness appointment records.
- Specify appointment dates, times and categories.
- Edit or cancel appointment records.
- Validate appointment dates.
- View upcoming and past appointments.
- Search and filter appointment records.

Appointments are personal reminders and do not represent
confirmed bookings with healthcare providers.

### Progress Tracking

- Record daily steps.
- Track water consumption.
- Monitor sleep duration.
- Record exercise duration.
- Edit and delete progress records.
- Automatically update dashboard statistics.
- Review weekly wellness trends.

### Mood Tracker

- Record daily emotional wellbeing.
- Select different mood categories.
- Add personal notes.
- Edit and delete mood records.
- Search and filter mood history.
- Display the latest mood on the dashboard.

### Settings

- Update the user's display name.
- Personalise daily step goals.
- Personalise water intake goals.
- Personalise sleep duration goals.
- Switch between light and dark modes.
- Export wellness records as a JSON file.
- Restore default preferences.
- Clear wellness records with confirmation.

## 4. Technologies Used

| Technology | Purpose |
|---|---|
| React | Frontend application framework |
| JavaScript ES6+ | Application logic |
| Vite | Development server and build tooling |
| React Router DOM | Client-side routing |
| React Context API | Shared state management |
| React Hooks | Component state and lifecycle management |
| Recharts | Interactive data visualisation |
| Lucide React | User interface icons |
| HTML5 | Semantic application structure |
| CSS3 | Styling and responsive layouts |
| JSON | Initial mock data |
| LocalStorage | Browser-based data persistence |
| Git | Version control |
| GitHub | Planned source code hosting |
| Vercel | Planned public application deployment |

## 5. Project Structure

```text
welltrack/
├── public/
│   └── data.json
├── src/
│   ├── components/
│   │   └── Layout.jsx
│   ├── context/
│   │   └── Wellness.jsx
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   ├── Records.jsx
│   │   └── Settings.jsx
│   ├── main.jsx
│   └── style.css
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── README.md
└── vercel.json
```

### Component Architecture

The application follows a modular component architecture
with a clear separation between navigation, presentation,
application state and feature functionality.

- Layout.jsx manages shared navigation, responsive menus
  and the main application layout.

- Dashboard.jsx displays wellness statistics, charts,
  appointment summaries and mood information.

- Records.jsx is a reusable component that manages
  activities, appointments, progress and mood records.

- Settings.jsx manages user preferences and local data
  management functionality.

- Wellness.jsx provides centralised state management,
  asynchronous data loading and browser persistence.

- main.jsx defines application routing and initialisation.

- style.css provides consistent styling, responsive layouts
  and light and dark theme support.

## 6. Application Routing

React Router is used to provide client-side navigation
without requiring full page reloads.

| Route | Description |
|---|---|
| / | Dashboard |
| /activities | Wellness activities |
| /appointments | Appointment management |
| /progress | Personal progress tracking |
| /mood | Mood tracker |
| /settings | User preferences |
| * | Page not found |

Invalid routes display a fallback page with a link
that allows users to return to the dashboard.

## 7. State Management

WellTrack uses React Context API to manage shared
application data across multiple components.

React hooks are used throughout the application:

- useState manages local component state.
- useEffect handles asynchronous data loading and persistence.
- useContext provides access to shared wellness data.
- useCallback stabilises shared update functions.
- useMemo supports memoised calculations and context values.

Local component state is used for forms, search inputs,
filters, chart selection and other user interactions.

Shared state allows changes made on record pages to be
reflected automatically on the dashboard.

## 8. Data Handling

Initial application data is loaded asynchronously from
the public/data.json file using the Fetch API.

The application includes:

- Asynchronous JSON data loading.
- Loading state indicators.
- Error handling.
- Retry functionality.
- Dynamic record updates.
- Browser-based data persistence.

User records and preferences are stored using LocalStorage,
allowing information to remain available after refreshing
or reopening the application in the same browser.

No external database or backend server is required.

## 9. User Interface and User Experience

WellTrack uses a consistent visual design based on a
green and teal wellness colour palette.

The interface includes:

- Consistent typography and spacing.
- Reusable cards and panels.
- Responsive navigation.
- Mobile hamburger menu.
- Interactive wellness charts.
- Light and dark themes.
- Meaningful success and error messages.
- Empty-state messages.
- Confirmation for destructive actions.
- Clearly labelled forms and controls.

The layout adapts to different screen sizes, including
desktop, tablet and mobile devices.

## 10. Accessibility

Accessibility considerations include:

- Semantic HTML elements.
- Accessible navigation labels.
- Labelled form inputs.
- Keyboard navigation support.
- Visible keyboard focus indicators.
- Accessible progress indicators.
- Status and error announcements.
- Alternative tabular chart data.
- Colour contrast considerations.
- Accessible mobile navigation controls.

Automated accessibility testing was conducted using
Google Chrome Lighthouse.

## 11. Installation and Setup

### Prerequisites

- Node.js 22 or later.
- npm package manager.
- A modern web browser.
- Visual Studio Code or another code editor.

### Install Dependencies

Open a terminal inside the project directory and run:

```bash
npm install
```

For Windows PowerShell environments where npm scripts
are restricted, use:

```powershell
npm.cmd install
```

### Start Development Server

```bash
npm run dev
```

Open the local URL displayed in the terminal.

The default Vite development address is:

http://localhost:5173

### Build for Production

```bash
npm run build
```

The production-ready files are generated in the dist folder.

### Preview Production Build

```bash
npm run preview
```

The default preview address is:

http://localhost:4173

## 12. Testing and Quality Assurance

Manual functional testing was carried out during development
to evaluate application functionality and user interactions.

Testing covered the following areas:

| Test Area | Status |
|---|---|
| Dashboard statistics and charts | Completed |
| Activity management | Completed |
| Appointment management | Completed |
| Progress tracking | Completed |
| Mood tracking | Completed |
| Form validation | Completed |
| Search and filtering | Completed |
| LocalStorage persistence | Completed |
| Light and dark themes | Completed |
| Settings and preferences | Completed |
| Mobile responsive layout | Completed |
| Data loading and error handling | Completed |
| Final routing regression test | To be confirmed |
| Public deployment testing | Pending |

The completed manual testing status is based on the
development team's reported testing.

### Lighthouse Performance Results

The local production Dashboard was evaluated using
Google Chrome Lighthouse on 18 December 2026.

| Category | Score |
|---|---:|
| Performance | 97/100 |
| Accessibility | 100/100 |
| Best Practices | 96/100 |
| SEO | 91/100 |

The application achieved a score above 90 in all four
categories during this test.

These results represent a specific local production
Dashboard audit and may vary across devices, routes,
network conditions and hosting environments.

### Responsive Design Testing

Responsive layouts were evaluated using desktop browser
views and Chrome DevTools mobile device emulation,
including the iPhone 16 Pro Max viewport.

### Security Testing

Dependency security was checked using:

```bash
npm audit
```

Audit result on 18 December 2026:

```text
found 0 vulnerabilities
```

This result indicates that npm reported no known dependency
vulnerabilities at the time of testing. It does not
represent a comprehensive application security assessment.

## 13. Performance and Maintainability

The application incorporates the following development
practices:

- Reusable React components.
- Modular project structure.
- Shared state management.
- Memoised chart calculations.
- Stable state update functions.
- Efficient client-side navigation.
- Production asset optimisation through Vite.
- Meaningful component and variable names.
- Consistent code formatting.
- Separation of application logic and presentation.

These practices support maintainability and help reduce
unnecessary calculations during application rendering.

## 14. Deployment

WellTrack is designed for deployment using Vercel.

### Deployment Configuration

| Configuration | Value |
|---|---|
| Hosting platform | Vercel |
| Framework preset | Vite |
| Install command | npm install |
| Build command | npm run build |
| Output directory | dist |

The vercel.json configuration is intended to support
client-side routing and direct access to nested routes.

### Deployment Process

1. Create a GitHub repository.
2. Commit and push the project source code.
3. Import the repository into Vercel.
4. Select the Vite framework preset.
5. Configure the build command and output directory.
6. Deploy the application.
7. Verify the generated public URL.
8. Repeat functional and routing tests on the deployed site.

### Live Application

Public URL: To be added after successful deployment.

GitHub repository: To be added after repository creation.

## 15. Version Control

Git and GitHub will be used to manage the application
source code and document development changes.

Suggested commit milestones include:

- Initial project setup.
- Application routing and navigation.
- Shared state and data handling.
- Wellness record management.
- Dashboard and chart development.
- Settings and theme improvements.
- Responsive design improvements.
- Testing and documentation.
- Production deployment configuration.

Only actual completed changes should be recorded in
the Git commit history.

## 16. Privacy and Security

WellTrack stores personal wellness information locally
within the user's browser.

The application does not require account registration
or transmit wellness records to an application backend.

Users should not enter confidential medical information,
clinical records or other sensitive personal information.

LocalStorage is not an encrypted medical record system.
Anyone with access to the same browser profile may be
able to access the stored information.

Users can export their records or remove them through
the application settings.

## 17. Current Limitations

- No user authentication or account registration.
- No backend database.
- No cross-device synchronisation.
- No integration with wearable devices.
- No real healthcare appointment booking service.
- No professional medical recommendations.
- Data may be lost if browser storage is cleared.
- Browser-based data is not encrypted by the application.

These limitations are consistent with the scope of a
frontend-focused academic project.

## 18. Future Enhancements

Potential future improvements include:

- Secure user authentication.
- Cloud-based database integration.
- Cross-device data synchronisation.
- Wellness reminders and notifications.
- Calendar integration.
- Wearable fitness device integration.
- Advanced wellness analytics.
- Downloadable wellness reports.
- Progressive Web App support.

These features are proposed enhancements and are not
part of the current implementation.

## 19. Development Team

Institution: Crown Institute of Higher Education (CIHE)

Project: WellTrack – Health & Wellbeing Web Application

| Team Member | Student ID | Contribution |
|---|---|---|
| Santu Rawal | CIHE260701 | Frontend development, UI/UX design, React components, routing, state management and application functionality |
| Chencho Dem | CIHE260410 | GitHub management, Vercel deployment, production configuration, performance optimisation and security testing |
| Nazmul Sarker | CIHE260861 | Functional testing, accessibility evaluation, responsive design testing, quality assurance and documentation |

## 20. Conclusion

WellTrack demonstrates the development of a modern,
responsive and interactive frontend web application
using React and related web technologies.

The application combines reusable components,
client-side routing, shared state management,
asynchronous data handling, form validation,
interactive data visualisation and browser persistence.

The project provides a practical demonstration of
frontend development principles within the context
of personal health and wellbeing management.
