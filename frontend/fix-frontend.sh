#!/bin/bash

echo "🔧 Fixing StudyAI Frontend..."

# Install missing dependencies
echo "📦 Installing dependencies..."
npm install lucide-react react-router-dom axios react-markdown chart.js react-chartjs-2

# Create missing CSS files
echo "🎨 Creating CSS files..."
mkdir -p src/styles
cd src/styles

# Create all CSS files
cat > App.css << 'EOF'
.app { display: flex; min-height: 100vh; background: #0B1120; }
.main-content { flex: 1; margin-left: 260px; transition: margin-left 0.3s ease; }
.main-content.sidebar-closed { margin-left: 80px; }
.page-content { padding: 24px 32px; flex: 1; animation: fadeIn 0.5s ease; }
@media (max-width: 768px) { .main-content { margin-left: 0 !important; } .page-content { padding: 16px; } }
EOF

cat > sidebar.css << 'EOF'
.sidebar { position: fixed; top: 0; left: 0; height: 100vh; width: 260px; background: rgba(17,24,39,0.95); backdrop-filter: blur(20px); border-right: 1px solid rgba(255,255,255,0.05); display: flex; flex-direction: column; transition: all 0.3s ease; z-index: 1000; }
.sidebar.closed { width: 80px; }
.nav-item { display: flex; align-items: center; gap: 14px; padding: 12px 16px; border-radius: 12px; color: #9CA3AF; text-decoration: none; transition: all 0.3s ease; }
.nav-item:hover { background: rgba(255,255,255,0.05); color: #F9FAFB; }
.nav-item.active { background: linear-gradient(135deg, rgba(59,130,246,0.2), rgba(139,92,246,0.2)); color: #F9FAFB; }
EOF

cat > topbar.css << 'EOF'
.topbar { background: rgba(17,24,39,0.8); backdrop-filter: blur(20px); border-bottom: 1px solid rgba(255,255,255,0.05); padding: 16px 32px; display: flex; align-items: center; justify-content: space-between; position: sticky; top: 0; z-index: 100; }
.page-title { font-family: 'Syne', sans-serif; font-size: 24px; font-weight: 700; color: #F9FAFB; }
EOF

cat > cards.css << 'EOF'
.feature-card { background: #1F2937; border-radius: 16px; padding: 28px 24px; border: 1px solid rgba(255,255,255,0.05); transition: all 0.3s ease; cursor: pointer; }
.feature-card:hover { transform: translateY(-8px); border-color: rgba(59,130,246,0.3); box-shadow: 0 12px 48px rgba(59,130,246,0.15); }
.feature-title { font-family: 'Syne', sans-serif; font-size: 18px; font-weight: 600; color: #F9FAFB; }
EOF

cat > home.css << 'EOF'
.home-page { animation: fadeIn 0.5s ease; }
.home-title { font-family: 'Syne', sans-serif; font-size: 42px; font-weight: 800; background: linear-gradient(135deg, #3B82F6, #8B5CF6); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
.stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px; margin-bottom: 48px; }
.features-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 24px; }
EOF

cat > stats.css << 'EOF'
.stats-card { background: #1F2937; border-radius: 16px; padding: 20px 24px; border: 1px solid rgba(255,255,255,0.05); display: flex; align-items: center; gap: 16px; }
.stats-value { font-family: 'Syne', sans-serif; font-size: 28px; font-weight: 700; color: #F9FAFB; }
EOF

cat > loading.css << 'EOF'
.loading-spinner { position: relative; width: 80px; height: 80px; }
.spinner-ring { position: absolute; width: 100%; height: 100%; border-radius: 50%; border: 3px solid transparent; animation: spin 1.2s cubic-bezier(0.5,0,0.5,1) infinite; }
.spinner-ring:nth-child(1) { border-top-color: #3B82F6; }
.spinner-ring:nth-child(2) { border-top-color: #8B5CF6; animation-delay: -0.3s; }
.spinner-ring:nth-child(3) { border-top-color: #22C55E; animation-delay: -0.15s; }
EOF

echo "✅ CSS files created!"

# Clear cache
echo "🧹 Clearing cache..."
rm -rf node_modules/.vite

echo "✅ Fix complete! Run 'npm run dev' to start the app."