import React, { useEffect, useRef, useState } from "react";
import { Container, Row, Col, Card, Badge, Dropdown } from "react-bootstrap";
import { Link } from "react-router-dom";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
  BarChart,
  Bar,
  AreaChart,
  Area
} from "recharts";
import "./AdminDashboard.css";

/* -------------------------
   Helper: useCountUpOnView
   - triggerCountRef: ref of element to observe
   - end: number to count to (if string like '$124.8K', pass numericValue and displaySuffix)
   - duration: ms
   - decimals: 0 or more
------------------------- */
function useCountUpOnView({ refEl, end = 100, duration = 1200, decimals = 0, formatFn }) {
  const [value, setValue] = useState(0);
  const startedRef = useRef(false);

  useEffect(() => {
    if (!refEl?.current) return;
    const el = refEl.current;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !startedRef.current) {
            startedRef.current = true;
            // animate using requestAnimationFrame
            const start = performance.now();
            const startValue = 0;
            const change = end - startValue;

            function step(now) {
              const elapsed = now - start;
              const progress = Math.min(elapsed / duration, 1);
              const eased = progress < 0.5 ? 2 * progress * progress : -1 + (4 - 2 * progress) * progress; // easeInOutQuad
              const current = startValue + change * eased;
              setValue(Number(current.toFixed(decimals)));
              if (progress < 1) requestAnimationFrame(step);
            }
            requestAnimationFrame(step);
          }
        });
      },
      { threshold: 0.4 }
    );

    observer.observe(el);

    return () => observer.disconnect();
  }, [refEl, end, duration, decimals]);

  return formatFn ? formatFn(value) : value;
}

/* -------------------------
   FilterDropdown POC (static)
------------------------- */
const FilterDropdown = ({ label, value, onChange }) => {
  const options = ["This Week", "This Month", "This Quarter", "This Year"];
  return (
    <Dropdown className="filter-dropdown">
      <Dropdown.Toggle variant="light" id={`dd-${label}`} className="filter-toggle shadow-sm">
        {value} <i className="bi bi-chevron-down ms-2"></i>
      </Dropdown.Toggle>

      <Dropdown.Menu align="end" className="shadow-sm">
        {options.map((opt) => (
          <Dropdown.Item key={opt} onClick={() => onChange(opt)}>
            {opt}
          </Dropdown.Item>
        ))}
      </Dropdown.Menu>
    </Dropdown>
  );
};

/* -------------------------
   Main Component
------------------------- */
const AdminDashboard = () => {
  // --- Data (unchanged)
  const stats = [
    { 
      title: "Total Products", 
      value: 245, 
      change: "+12%", 
      trend: "up",
      color: "#6366f1", 
      icon: "bi-box-seam",
      description: "Active SKUs",
      pattern: "dots"
    },
    { 
      title: "Low Stock Alerts", 
      value: 18, 
      change: "+5%", 
      trend: "up",
      color: "#ef4444", 
      icon: "bi-exclamation-triangle",
      description: "Needs reorder",
      pattern: "waves"
    },
    { 
      title: "Stock Value", 
      value: 124800, // numeric for counter, show $ with format
      change: "+8.2%", 
      trend: "up",
      color: "#10b981", 
      icon: "bi-graph-up-arrow",
      description: "Total inventory value",
      pattern: "grid",
      displaySuffix: "$"
    },
    { 
      title: "Stock Turnover", 
      value: 4.2, 
      change: "-0.3%", 
      trend: "down",
      color: "#f59e0b", 
      icon: "bi-arrow-repeat",
      description: "Annual rate",
      pattern: "zigzag",
      decimals: 1
    },
  ];

  const salesData = [
    { name: "Mon", sales: 420, returns: 12, profit: 380 },
    { name: "Tue", sales: 300, returns: 8, profit: 265 },
    { name: "Wed", sales: 580, returns: 15, profit: 520 },
    { name: "Thu", sales: 390, returns: 10, profit: 345 },
    { name: "Fri", sales: 650, returns: 18, profit: 590 },
    { name: "Sat", sales: 480, returns: 22, profit: 425 },
    { name: "Sun", sales: 710, returns: 25, profit: 640 },
  ];

  const categoryData = [
    { name: "Electronics", value: 45, growth: 12, color: "#6366f1" },
    { name: "Fashion", value: 25, growth: 8, color: "#10b981" },
    { name: "Home & Kitchen", value: 15, growth: -2, color: "#f59e0b" },
    { name: "Sports", value: 10, growth: 15, color: "#ef4444" },
    { name: "Books", value: 5, growth: 3, color: "#8b5cf6" },
  ];

  const storeData = [
    { name: "Downtown", sales: 1250, traffic: 890, conversion: 4.2 },
    { name: "Mall", sales: 980, traffic: 1200, conversion: 3.1 },
    { name: "Airport", sales: 1650, traffic: 750, conversion: 5.8 },
    { name: "Online", sales: 2850, traffic: 4500, conversion: 2.1 },
  ];

  const stockHealthData = [
    { status: "Optimal", items: 156, color: "#10b981", icon: "bi-check-circle" },
    { status: "Low Stock", items: 34, color: "#f59e0b", icon: "bi-exclamation-triangle" },
    { status: "Out of Stock", items: 12, color: "#ef4444", icon: "bi-x-circle" },
    { status: "Overstock", items: 43, color: "#6366f1", icon: "bi-arrow-up-circle" },
  ];

  const alerts = [
    { id: 1, message: "iPhone 14 Pro running low (3 units left)", priority: "high", time: "2 hours ago", icon: "bi-phone" },
    { id: 2, message: "MacBook Air overstock detected", priority: "medium", time: "5 hours ago", icon: "bi-laptop" },
    { id: 3, message: "Seasonal demand spike predicted for headphones", priority: "info", time: "1 day ago", icon: "bi-headphones" },
  ];

  const cardItems = [
    {
      title: "Product Intelligence",
      text: "AI-powered product recommendations and performance analytics",
      link: "/admin/devices",
      btn: "Analyze Products",
      colorClass: "purple-theme",
      icon: "bi-cpu",
      features: ["AI Recommendations", "Performance Analytics", "Trend Analysis"],
      metric: 98,
      metricLabel: "Accuracy",
      metricSuffix: "%"
    },
    {
      title: "Smart Stock Management",
      text: "Predictive stock alerts and automated reorder suggestions",
      link: "/admin/stock",
      btn: "Optimize Stock",
      colorClass: "emerald-theme",
      icon: "bi-graph-up",
      features: ["Predictive Alerts", "Auto Reorder", "Stock Optimization"],
      metric: 24,
      metricLabel: "Monitoring",
      metricSuffix: "/7"
    },
    {
      title: "Order Analytics",
      text: "Real-time order tracking and customer behavior insights",
      link: "/admin/orders",
      btn: "View Analytics",
      colorClass: "amber-theme",
      icon: "bi-bar-chart",
      features: ["Real-time Tracking", "Customer Insights", "Behavior Analysis"],
      metric: 1200,
      metricLabel: "Orders/Day",
      metricSuffix: ""
    },
  ];

  // --- Filter states (static POC)
  const [salesFilter, setSalesFilter] = useState("This Month");
  const [storeFilter, setStoreFilter] = useState("This Month");
  const [categoryFilter, setCategoryFilter] = useState("This Month");

  // --- Refs for count triggers
  const statRefs = stats.map(() => useRef(null));
  const actionRefs = cardItems.map(() => useRef(null));

  // useCountUpOnView usage
  const statValues = stats.map((stat, i) => {
    const decimals = stat.decimals || 0;
    const ref = statRefs[i];
    // If the stat is currency numeric (we stored 124800), format to $124.8K
    const formatFn = (val) => {
      if (stat.title === "Stock Value") {
        // format with $ and K
        if (val >= 1000) return "$" + (val / 1000).toFixed(1) + "K";
        return "$" + val.toFixed(0);
      }
      if (decimals > 0) return val.toFixed(decimals);
      return val.toFixed(0);
    };
    const counted = useCountUpOnView({ refEl: ref, end: stat.value, duration: 1200, decimals, formatFn });
    return { ref, value: counted };
  });

  // action cards animated metrics
  const actionValues = cardItems.map((card, i) => {
    const ref = actionRefs[i];
    const formatFn = (v) => {
      if (card.metricSuffix === "/7") return `${Math.round(v)}${card.metricSuffix}`;
      if (card.metricSuffix === "%") return `${Math.round(v)}${card.metricSuffix}`;
      if (card.metricLabel === "Orders/Day") {
        if (v >= 1000) return `${Math.round(v / 1000)}k`;
        return `${Math.round(v)}`;
      }
      return `${Math.round(v)}`;
    };
    const counted = useCountUpOnView({ refEl: ref, end: card.metric, duration: 1200, decimals: 0, formatFn });
    return { ref, value: counted };
  });

  const getPriorityBadge = (priority) => {
    const variants = {
      high: "danger",
      medium: "warning",
      info: "info"
    };
    return variants[priority] || "secondary";
  };

  const PatternBackground = ({ type, color }) => {
    const getPatternStyle = () => {
      switch (type) {
        case 'dots':
          return {
            backgroundImage: `radial-gradient(${color} 1px, transparent 1px)`,
            backgroundSize: '10px 10px'
          };
        case 'waves':
          return {
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h20L0 20z' fill='${encodeURIComponent(color)}' fill-opacity='0.08'/%3E%3C/svg%3E")`
          };
        case 'grid':
          return {
            backgroundImage: `linear-gradient(${color} 1px, transparent 1px), linear-gradient(90deg, ${color} 1px, transparent 1px)`,
            backgroundSize: '20px 20px'
          };
        case 'zigzag':
          return {
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 20 L10 10 L20 20 L30 10 L40 20 L40 40 L0 40 Z' fill='${encodeURIComponent(color)}' fill-opacity='0.08'/%3E%3C/svg%3E")`
          };
        default:
          return {};
      }
    };

    return <div className="card-pattern" style={getPatternStyle()} aria-hidden="true" />;
  };

  /* -------------------------
     Render
  ------------------------- */
  return (
    <Container fluid className="dashboard-container p-4">
      {/* Header */}
      <div className="dashboard-header d-flex flex-column flex-md-row justify-content-between align-items-center mb-4 p-4 rounded-4 shadow-sm glass-card position-relative overflow-hidden">
        <div className="header-content">
          <h1 className="dashboard-title fw-bold text-slate-800 mb-1 d-flex align-items-center">
            <i className="bi bi-speedometer2 me-3 text-primary fs-2"></i>
            Inventory Intelligence Dashboard
          </h1>
          <p className="dashboard-subtitle text-muted mb-0 fs-6">
            <i className="bi bi-lightning-charge-fill text-warning me-2"></i>
            AI-powered insights and real-time inventory optimization
          </p>
        </div>
        <div className="header-actions mt-3 mt-md-0 text-end d-flex align-items-center gap-3">
          <div className="last-updated text-sm text-gray-600 fw-semibold d-inline-flex align-items-center bg-white bg-opacity-75 px-3 py-2 rounded-pill shadow-sm border border-gray-200">
            <i className="bi bi-arrow-clockwise me-2 text-success animate-spin-slow"></i>
            Updated just now
          </div>
          {/* Global filter placeholder */}
          <div className="global-filter">
            <FilterDropdown label="Global" value={salesFilter} onChange={(v) => { setSalesFilter(v); setStoreFilter(v); setCategoryFilter(v); }} />
          </div>
        </div>
      </div>

      {/* KPI Stats Grid */}
      <Row className="mb-4">
        {stats.map((stat, index) => (
          <Col xl={3} lg={6} md={6} key={index} className="mb-4">
            <Card 
              ref={statRefs[index]}
              className="stat-card glass-card h-100 shadow-sm border-0 position-relative overflow-hidden"
              style={{
                background: `linear-gradient(145deg, rgba(255,255,255,0.72), rgba(255,255,255,0.36))`,
                backdropFilter: "blur(12px)",
                borderRadius: "14px",
              }}
            >
              <PatternBackground type={stat.pattern} color={stat.color} />
              <Card.Body className="position-relative">
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <div 
                    className={`stat-icon ${stat.trend} d-flex align-items-center justify-content-center`}
                    style={{
                      color: stat.color,
                      backgroundColor: `${stat.color}15`,
                      width: "48px",
                      height: "48px",
                      borderRadius: "12px",
                      fontSize: "1.25rem",
                      boxShadow: `0 8px 24px ${stat.color}18`,
                    }}
                    aria-hidden="true"
                  >
                    <i className={`bi ${stat.icon}`}></i>
                  </div>
                  <Badge 
                    bg={stat.trend === "up" ? "success" : "danger"} 
                    className="trend-badge px-3 py-2 rounded-pill fw-semibold shadow-sm"
                    style={{ fontSize: "0.78rem" }}
                    aria-live="polite"
                  >
                    <i className={`bi bi-arrow-${stat.trend} me-1`}></i>
                    {stat.change}
                  </Badge>
                </div>

                <div className="text-start">
                  <h3 
                    className="stat-value fw-bold mb-1"
                    style={{
                      color: stat.color,
                      fontSize: "1.9rem",
                      letterSpacing: "-0.5px",
                    }}
                    aria-label={`${stat.title} value`}
                  >
                    {/* If formatted by hook (string) show directly, else fallback */}
                    {statValues[index].value ?? stat.value}
                  </h3>

                  <h6 className="stat-title fw-semibold text-dark opacity-75 mb-1">
                    {stat.title}
                  </h6>
                  <p className="stat-description text-secondary small mb-0">
                    {stat.description}
                  </p>
                </div>

                <div 
                  className="sparkline-trend mt-3"
                  style={{
                    height: "6px",
                    width: "100%",
                    borderRadius: "4px",
                    background: "rgba(0,0,0,0.04)",
                    overflow: "hidden",
                  }}
                  aria-hidden="true"
                >
                  <div
                    className={`trend-line ${stat.trend}`}
                    style={{
                      height: "100%",
                      width: stat.trend === "up" ? "78%" : "48%",
                      background: `linear-gradient(90deg, ${stat.color}, ${stat.color})`,
                      transition: "width 0.6s cubic-bezier(.2,.8,.2,1)",
                    }}
                  ></div>
                </div>

                <div className="stat-decoration position-absolute" style={{ top: "18px", right: "18px" }}>
                  <div className="decoration-circle"></div>
                  <div className="decoration-circle"></div>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Charts Section */}
      <Row className="mb-4">
        {/* Sales Performance */}
        <Col xl={8} lg={7} className="mb-4">
          <Card 
            className="glass-card h-100 chart-card border-0 shadow-lg"
            style={{
              background: "linear-gradient(135deg, rgba(255,255,255,0.82), rgba(250,250,250,0.48))",
              borderRadius: "16px",
              backdropFilter: "blur(12px)",
            }}
          >
            <div className="card-glow" aria-hidden="true"></div>
            <Card.Header 
              className="card-header-enhanced border-0 d-flex align-items-center justify-content-between"
              style={{ background: "transparent", padding: "1rem 1.25rem", borderBottom: "1px solid rgba(0,0,0,0.04)" }}
            >
              <div className="d-flex align-items-center gap-2">
                <h5 className="mb-0 fw-semibold text-dark">
                  <i className="bi bi-graph-up me-2 text-primary"></i>
                  Sales Performance & Trends
                </h5>
              </div>

              <div className="d-flex align-items-center gap-2">
                <div className="chart-legend d-flex gap-2 me-3">
                  <span className="legend-item sales">
                    <i className="bi bi-circle-fill me-1 text-primary"></i>
                    Sales
                  </span>
                  <span className="legend-item profit">
                    <i className="bi bi-circle-fill me-1 text-success"></i>
                    Profit
                  </span>
                </div>
                <FilterDropdown label="Sales" value={salesFilter} onChange={setSalesFilter} />
              </div>
            </Card.Header>

            <Card.Body className="pb-4">
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={salesData}>
                  <defs>
                    <linearGradient id="salesGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.28}/>
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="profitGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.28}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f2f5" />
                  <XAxis dataKey="name" stroke="#9ca3af" />
                  <YAxis stroke="#9ca3af" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'rgba(255, 255, 255, 0.95)',
                      border: 'none',
                      borderRadius: '10px',
                      boxShadow: '0 10px 40px rgba(0,0,0,0.08)',
                    }}
                    labelStyle={{ color: '#111827', fontWeight: 600 }}
                    itemStyle={{ color: '#4b5563' }}
                  />
                  <Area type="monotone" dataKey="sales" stroke="#6366f1" fillOpacity={1} fill="url(#salesGradient)" strokeWidth={2.5}/>
                  <Area type="monotone" dataKey="profit" stroke="#10b981" fillOpacity={1} fill="url(#profitGradient)" strokeWidth={2.5}/>
                </AreaChart>
              </ResponsiveContainer>
            </Card.Body>
          </Card>
        </Col>

        {/* Stock Health & Alerts */}
        <Col xl={4} lg={5} className="mb-4">
          <Card className="glass-card h-100" style={{ borderRadius: "14px", backdropFilter: "blur(12px)" }}>
            <div className="card-glow" aria-hidden="true"></div>
            <Card.Header className="card-header-enhanced d-flex align-items-center justify-content-between" style={{ borderBottom: "1px solid rgba(0,0,0,0.04)" }}>
              <h5 className="mb-0">
                <i className="bi bi-activity me-2"></i>
                Stock Health Overview
              </h5>
              <Badge bg="light" text="dark" className="small">Live</Badge>
            </Card.Header>
            <Card.Body>
              <div className="stock-health-grid mb-4">
                {stockHealthData.map((item, index) => (
                  <div key={index} className="health-item">
                    <div className="health-icon" aria-hidden="true">
                      <i className={`bi ${item.icon}`} style={{ color: item.color, fontSize: "1.25rem" }}></i>
                    </div>
                    <div className="health-indicator" style={{ backgroundColor: item.color }}></div>
                    <div className="health-info">
                      <span className="health-status fw-semibold">{item.status}</span>
                      <span className="health-count text-muted small">{item.items} items</span>
                    </div>
                    <div className="health-progress">
                      <div 
                        className="progress-bar" 
                        style={{ 
                          backgroundColor: item.color,
                          width: `${Math.min((item.items / 245) * 100, 100)}%`
                        }}
                        aria-hidden="true"
                      ></div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="alerts-section">
                <div className="alerts-header d-flex justify-content-between align-items-center mb-2">
                  <h6 className="alerts-title mb-0">
                    <i className="bi bi-bell me-2"></i>
                    Recent Alerts
                  </h6>
                  <FilterDropdown label="Alerts" value={categoryFilter} onChange={setCategoryFilter} />
                </div>
                {alerts.map(alert => (
                  <div key={alert.id} className="alert-item" role="article" aria-label={`Alert ${alert.id}`}>
                    <div className="alert-icon" aria-hidden="true">
                      <i className={`bi ${alert.icon}`}></i>
                    </div>
                    <Badge bg={getPriorityBadge(alert.priority)} className="me-2 text-capitalize">
                      {alert.priority}
                    </Badge>
                    <span className="alert-message">{alert.message}</span>
                    <small className="alert-time text-muted ms-auto">{alert.time}</small>
                  </div>
                ))}
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Second Charts Row */}
      <Row className="mb-4">
        {/* Category Performance */}
        <Col lg={5} className="mb-4">
          <Card className="glass-card h-100 chart-card" style={{ borderRadius: "14px", backdropFilter: "blur(12px)" }}>
            <div className="card-glow" aria-hidden="true"></div>
            <Card.Header className="card-header-enhanced d-flex align-items-center justify-content-between" style={{ borderBottom: "1px solid rgba(0,0,0,0.04)" }}>
              <h5 className="mb-0">
                <i className="bi bi-pie-chart me-2"></i>
                Category Performance
              </h5>
              <FilterDropdown label="Category" value={categoryFilter} onChange={setCategoryFilter} />
            </Card.Header>
            <Card.Body>
              <div className="chart-container">
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={categoryData}
                      dataKey="value"
                      nameKey="name"
                      outerRadius={80}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    >
                      {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="category-stats">
                {categoryData.map((category, index) => (
                  <div key={index} className="category-stat">
                    <div className="category-color" style={{ backgroundColor: category.color }}></div>
                    <span className="category-name">{category.name}</span>
                    <span className="category-growth" style={{ color: category.growth >= 0 ? '#10b981' : '#ef4444' }}>
                      {category.growth >= 0 ? '+' : ''}{category.growth}%
                    </span>
                  </div>
                ))}
              </div>
            </Card.Body>
          </Card>
        </Col>

        {/* Store Comparison */}
        <Col lg={7} className="mb-4">
          <Card className="glass-card h-100 chart-card" style={{ borderRadius: "14px", backdropFilter: "blur(12px)" }}>
            <div className="card-glow" aria-hidden="true"></div>
            <Card.Header className="card-header-enhanced d-flex align-items-center justify-content-between" style={{ borderBottom: "1px solid rgba(0,0,0,0.04)" }}>
              <h5 className="mb-0">
                <i className="bi bi-shop me-2"></i>
                Store Performance Comparison
              </h5>
              <FilterDropdown label="Store" value={storeFilter} onChange={setStoreFilter} />
            </Card.Header>
            <Card.Body>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={storeData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f2f5" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="sales" name="Sales ($)" fill="#6366f1" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="traffic" name="Customer Traffic" fill="#10b981" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
              <div className="store-metrics">
                {storeData.map((store, index) => (
                  <div key={index} className="store-metric">
                    <div className="store-name fw-semibold">{store.name}</div>
                    <div className="store-conversion text-muted small">
                      <i className="bi bi-arrow-up-right me-1"></i>
                      {store.conversion}% Conversion
                    </div>
                  </div>
                ))}
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Action Cards (enhanced) */}
      <Row>
        {cardItems.map((item, index) => (
          <Col key={index} lg={4} md={6} className="mb-4">
            <Card 
              ref={actionRefs[index]}
              className={`action-card glass-card h-100 border-0 shadow-sm ${item.colorClass}`}
              style={{
                borderRadius: "14px",
                overflow: "hidden",
                position: "relative",
                backdropFilter: "blur(10px)"
              }}
            >
              <div className="card-glow" aria-hidden="true"></div>
              <div className={`card-header-theme px-3 py-3 d-flex align-items-center justify-content-between ${item.colorClass}`}>
                <div className="d-flex align-items-center gap-3">
                  <i className={`bi ${item.icon} card-main-icon fs-3`} aria-hidden="true"></i>
                  <div>
                    <div className="text-muted small">Key Metric</div>
                    <div className="metric-badge" style={{ position: "relative", background: "transparent", border: "none", boxShadow: "none", padding: 0 }}>
                      <span className="metric-value fs-4 fw-bold" aria-hidden="true">{actionValues[index].value}</span>
                      <span className="metric-label small text-muted ms-2">{item.metricLabel}</span>
                    </div>
                  </div>
                </div>
                <div className="action-top-right text-end">
                  <Badge bg="light" text="dark" className="small">{item.metricLabel}</Badge>
                </div>
              </div>

              <Card.Body className="d-flex flex-column position-relative">
                <Card.Title className="card-title-enhanced">{item.title}</Card.Title>
                <Card.Text className="card-text-enhanced flex-grow-1 text-muted">
                  {item.text}
                </Card.Text>

                <div className="card-features">
                  {item.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="feature-item">
                      <i className="bi bi-check-circle-fill me-2" aria-hidden="true"></i>
                      {feature}
                    </div>
                  ))}
                </div>

                <div className="action-card-decoration" aria-hidden="true">
                  <div className="decoration-orb"></div>
                  <div className="decoration-orb"></div>
                </div>

                <Link
                  to={item.link}
                  className={`btn action-btn ${item.colorClass} mt-3 d-inline-flex align-items-center justify-content-center`}
                  role="button"
                >
                  {item.btn}
                  <i className="bi bi-arrow-right ms-2"></i>
                </Link>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default AdminDashboard;