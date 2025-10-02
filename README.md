# Financial Portfolio Management System

A comprehensive web-based application built with Angular 16 for managing financial portfolios, tracking investments, and viewing performance reports.

## Features

### Must Have Features ✅
- ✅ **Dashboard with Interactive Charts**: Visualize portfolio performance, asset allocation, and market trends using Chart.js
- ✅ **Investment Form with Validation**: Add investments with comprehensive client-side validation
- ✅ **TypeScript Type Checks**: Strict typing throughout the application with interfaces and enums
- ✅ **Custom Pipes & Directives**: Currency formatter, percentage formatter, and highlight directive
- ✅ **HTTP Interceptors**: Auth, error handling, and logging interceptors for API calls
- ✅ **Responsive Design**: Mobile-first responsive layout using CSS Grid and Flexbox
- ✅ **Lazy Loading**: Feature modules (Dashboard, Investments, Portfolio) loaded on demand

### Good to Have Features ✅
- ✅ **State Management**: RxJS BehaviorSubject-based store pattern for centralized state
- ✅ **Dependency Injection**: Proper DI patterns with singleton services
- ✅ **Mock Service**: Complete mock backend service with realistic data
- ✅ **Observables/Subjects**: Reactive programming with RxJS throughout
- ✅ **Test Cases**: Unit tests for services, pipes, and components
- ✅ **Multiple Functionalities**: 
  - Dashboard with charts and metrics
  - Investment management (add, view, delete)
  - Portfolio analysis with asset breakdown
  - Review before submission workflow

## Prerequisites

- Node.js (v16 or higher)
- npm (v8 or higher)

## Installation

1. Extract the project files
2. Navigate to the project directory:
   \`\`\`bash
   cd financial-portfolio-management
   \`\`\`

3. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`

## Running the Application

1. Start the development server:
   \`\`\`bash
   npm start
   \`\`\`
   or
   \`\`\`bash
   ng serve
   \`\`\`

2. Open your browser and navigate to:
   \`\`\`
   http://localhost:4200
   \`\`\`

3. The application will automatically reload if you change any of the source files.

## Build

Run the following command to build the project:
\`\`\`bash
npm run build
\`\`\`

The build artifacts will be stored in the \`dist/\` directory.

## Running Tests

Execute the unit tests via Karma:
\`\`\`bash
npm test
\`\`\`

Or run tests in headless mode:
\`\`\`bash
ng test --watch=false --browsers=ChromeHeadless
\`\`\`

## Project Structure

\`\`\`
src/
├── app/
│   ├── core/                    # Core module (singleton services, interceptors, store)
│   │   ├── components/          # Core components (header)
│   │   ├── interceptors/        # HTTP interceptors (auth, error, logging)
│   │   ├── models/              # TypeScript interfaces and types
│   │   ├── services/            # Core services (portfolio service)
│   │   └── store/               # State management (portfolio store)
│   ├── features/                # Feature modules (lazy loaded)
│   │   ├── dashboard/           # Dashboard module with charts
│   │   ├── investments/         # Investment management module
│   │   └── portfolio/           # Portfolio analysis module
│   ├── shared/                  # Shared module (pipes, directives, components)
│   │   ├── components/          # Shared components (loading spinner)
│   │   ├── directives/          # Custom directives (highlight)
│   │   └── pipes/               # Custom pipes (currency, percentage)
│   ├── app.component.*          # Root component
│   ├── app.module.ts            # Root module
│   └── app-routing.module.ts   # Root routing with lazy loading
├── assets/                      # Static assets
└── styles.scss                  # Global styles with CSS variables
\`\`\`

## Key Technologies

- **Angular 16**: Frontend framework with standalone components support
- **TypeScript 5.1**: Type-safe development with strict mode
- **RxJS 7.8**: Reactive programming and state management
- **Chart.js 4.4 + ng2-charts**: Interactive data visualization
- **SCSS**: Advanced styling with variables and nesting

## Features Breakdown

### 1. Dashboard
- Portfolio summary cards with key metrics
- Interactive line chart for performance over time
- Doughnut chart for asset allocation
- Recent investments table with profit/loss indicators
- Real-time data updates via observables

### 2. Investment Management
- Reactive form with comprehensive validation:
  - Required field validation
  - Min/max value validation
  - Date validation (no future dates)
  - String length validation
- Review screen before submission
- Investment list with delete functionality
- Real-time portfolio updates

### 3. Portfolio Analysis
- Performance metrics dashboard
- Detailed asset allocation breakdown
- Per-asset investment details
- Visual percentage indicators
- Profit/loss tracking per asset type

## Technical Highlights

### TypeScript & Type Safety
- Strict TypeScript configuration
- Comprehensive interfaces for all data models
- Enum for asset types
- Type-safe service methods

### State Management
- Centralized store using BehaviorSubject
- Immutable state updates
- Observable-based selectors
- Automatic portfolio summary calculations

### HTTP Interceptors
- **AuthInterceptor**: Adds authorization headers to requests
- **ErrorInterceptor**: Centralized error handling
- **LoggingInterceptor**: Logs all HTTP requests and responses

### Custom Pipes
- **CurrencyFormatterPipe**: Formats numbers as currency with proper separators
- **PercentageFormatterPipe**: Formats percentages with +/- indicators

### Custom Directives
- **HighlightDirective**: Dynamically colors text based on positive/negative/neutral values

### Lazy Loading
- Dashboard module lazy loaded
- Investments module lazy loaded
- Portfolio module lazy loaded
- Improves initial load time

### Responsive Design
- Mobile-first approach
- CSS Grid for complex layouts
- Flexbox for component layouts
- Breakpoints at 768px for tablet/mobile

### Testing
- Unit tests for services
- Unit tests for pipes
- Component tests with TestBed
- Mock data for testing

## Form Validation Rules

### Asset Type
- Required field

### Asset Name
- Required field
- Minimum 2 characters
- Maximum 100 characters

### Quantity
- Required field
- Minimum value: 0.000001
- Maximum value: 1,000,000

### Purchase Price
- Required field
- Minimum value: $0.01
- Maximum value: $10,000,000

### Purchase Date
- Required field
- Cannot be in the future
- Must be after 1900-01-01

## Mock Data

The application includes realistic mock data:
- 5 sample investments across different asset types
- 12 months of performance data
- Automatic current price generation with variation
- Profit/loss calculations

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Development Notes

- The application uses path aliases (@app, @core, @shared, @features) for cleaner imports
- All HTTP calls are mocked with delays to simulate real API behavior
- State is managed centrally but can be easily connected to a real backend
- The store pattern allows for easy migration to NgRx if needed

## Future Enhancements

- Real backend API integration
- User authentication
- Export portfolio reports
- Historical price tracking
- Investment alerts and notifications
- Multi-currency support

## License

This project is for interview purposes.
