# Strike Data Monitoring Dashboard

A comprehensive dashboard for monitoring and analyzing strike activities built with Nuxt.js and Vue 3.

## Features

### 📊 Key Metrics
- **Total Strikes**: Overall count of all strikes
- **Active Strikes**: Currently ongoing strikes
- **Resolved Today**: Strikes resolved today
- **Average Duration**: Average duration of resolved strikes

### 📈 Visualizations
- **Strikes Over Time**: Line chart showing strike trends over the last 30 days
- **Strikes by Region**: Pie chart displaying distribution across different regions

### 🔍 Data Management
- **Search Functionality**: Search strikes by title, location, union, or description
- **Status Filtering**: Filter by Active, Resolved, or Pending status
- **Category Filtering**: Filter by industry categories (Transportation, Education, Healthcare, etc.)
- **Real-time Updates**: Auto-refresh every 30 seconds

### 📋 Data Table
- Comprehensive strike information display
- Sortable columns
- Detailed strike information with union details
- Impact level indicators
- Action buttons for detailed views

### 🔍 Detailed Views
- **Strike Details Modal**: Comprehensive information about each strike
- **Union Information**: Detailed union and demand information
- **Timeline Data**: Start/end dates and duration tracking

## Data Structure

Each strike record includes:
```json
{
  "id": 1,
  "title": "Strike Title",
  "location": "City, State",
  "region": "Geographic Region",
  "status": "active|resolved|pending",
  "startDate": "YYYY-MM-DD",
  "endDate": "YYYY-MM-DD|null",
  "duration": 5,
  "participants": 15000,
  "description": "Strike description",
  "impact": "high|medium|low",
  "union": "Union Name",
  "category": "Industry Category",
  "demands": ["Demand 1", "Demand 2"],
  "lastUpdated": "ISO 8601 timestamp"
}
```

## Components

### Dashboard Components
- `MetricCard.vue` - Displays key metrics with icons and change indicators
- `StrikeChart.vue` - Line chart for time series data
- `RegionChart.vue` - Pie chart for regional distribution
- `StrikeTable.vue` - Data table with filtering and search
- `StrikeDetailsModal.vue` - Detailed strike information modal

### Navigation
- Added "Strike Dashboard" link to the main navigation header
- Accessible at `/strike-dashboard`

## Sample Data

The dashboard includes comprehensive sample data with 8 different strikes across various industries:
- Transportation (2 strikes)
- Education (1 strike)
- Healthcare (1 strike)
- Manufacturing (1 strike)
- Public Sector (1 strike)
- Retail (1 strike)
- Food Service (1 strike)

## Technical Implementation

- **Framework**: Nuxt.js with Vue 3 Composition API
- **Styling**: Tailwind CSS for responsive design
- **Charts**: Custom Canvas-based charts (no external dependencies)
- **Data**: JSON file-based data storage
- **Real-time**: Auto-refresh functionality
- **Responsive**: Mobile-first design approach

## Usage

1. Navigate to `/strike-dashboard` in your browser
2. Use the search bar to find specific strikes
3. Apply filters using the dropdown menus
4. Click "View Details" to see comprehensive strike information
5. Use the refresh button to manually update data

## Future Enhancements

- API integration for real-time data
- Export functionality (CSV, PDF)
- Advanced analytics and reporting
- User authentication and role-based access
- Real-time notifications
- Historical data analysis
- Geographic mapping integration

## Development

To extend or modify the dashboard:

1. **Add new metrics**: Update the computed properties in `strike-dashboard.vue`
2. **Modify charts**: Edit the chart components in `/components/dashboard/`
3. **Update data structure**: Modify `strikes.json` and update components accordingly
4. **Add new filters**: Extend the filtering logic in the computed properties

The dashboard is designed to be easily extensible and maintainable with clear separation of concerns between components.
