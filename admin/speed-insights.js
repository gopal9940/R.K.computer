/**
 * Vercel Speed Insights integration for R.K. Computer Admin
 * This script initializes Vercel Speed Insights to track Web Vitals and performance metrics
 */

// Import and inject Speed Insights
import { injectSpeedInsights } from './node_modules/@vercel/speed-insights/dist/index.mjs';

// Initialize Speed Insights with configuration
injectSpeedInsights({
  // Enable debug mode in development (you can disable this in production)
  debug: false,
  
  // Sample rate: 1 = 100% of page views are tracked
  sampleRate: 1,
  
  // Track soft navigations (SPA-like navigation without full page reload)
  softNavs: true
});

console.log('Vercel Speed Insights initialized');
