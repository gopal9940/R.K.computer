# Vercel Speed Insights Configuration

This document describes the Vercel Speed Insights integration for the R.K. Computer Admin dashboard.

## What is Speed Insights?

Vercel Speed Insights tracks Web Vitals and performance metrics for your website, helping you understand and improve user experience.

## Implementation

### Files Added/Modified

1. **package.json** - Added `@vercel/speed-insights` dependency (v1.1.0+)
2. **speed-insights.js** - Main initialization script
3. **All HTML files** - Added Speed Insights script tag before closing `</body>`

### Configuration

The Speed Insights is configured in `speed-insights.js` with the following settings:

```javascript
injectSpeedInsights({
  debug: false,        // Set to true for console debugging
  sampleRate: 1,       // 1 = 100% of page views tracked
  softNavs: true       // Track SPA-like navigation
});
```

### How It Works

1. The Speed Insights script is loaded as an ES module in all HTML pages
2. When a page loads, the `injectSpeedInsights()` function automatically:
   - Initializes the tracking queue
   - Loads the Vercel Speed Insights script
   - Begins collecting Web Vitals metrics (LCP, FID, CLS, etc.)
3. Metrics are automatically sent to Vercel's analytics endpoint

### Viewing Data

Once deployed to Vercel:
1. Navigate to your project in the Vercel Dashboard
2. Click on "Speed Insights" in the sidebar
3. View real-time performance metrics and Web Vitals scores

### Development

To install dependencies:
```bash
npm install
```

The Speed Insights will automatically work when the site is deployed to Vercel. For local development, metrics are collected but may not be sent to the Vercel backend.

### Customization

You can customize the configuration by editing `speed-insights.js`:

- **debug**: Enable console logging for debugging
- **sampleRate**: Adjust the percentage of page views to track (0.1 = 10%, 1 = 100%)
- **softNavs**: Enable/disable tracking for single-page app navigation
- **beforeSend**: Add a callback to filter or modify events before sending
- **route**: Specify custom route names for dynamic pages

For more information, visit: https://vercel.com/docs/speed-insights
