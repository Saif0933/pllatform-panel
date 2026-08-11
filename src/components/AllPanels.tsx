import React from 'react';
import { LayoutGrid, Shield, Users, CreditCard, Store, Globe, Smartphone, Truck, ArrowUpRight, List } from 'lucide-react';

interface AllPanelsProps {
  viewMode: 'grid' | 'list';
  setViewMode: (mode: 'grid' | 'list') => void;
}

export const AllPanels: React.FC<AllPanelsProps> = ({ viewMode, setViewMode }) => {
  const panels = [
    {
      id: 'admin',
      title: 'Admin Panel',
      isGreenTitle: true,
      isHighlighted: true,
      status: 'Online',
      description: 'Manage users, vendors, orders, notifications, reviews & system configuration.',
      tech: 'VITE + REACT',
      techBrand: true,
      port: 'Port 3002',
      icon: Shield,
      iconBg: 'orange',
      url: 'http://localhost:3002',
    },
    {
      id: 'hrms',
      title: 'HRMS Panel',
      isGreenTitle: false,
      isHighlighted: false,
      status: 'Online',
      description: 'Human Resource Management System — employee directory, attendance, payroll, leaves & performance.',
      tech: 'VITE + REACT',
      techBrand: false,
      port: 'Port 5173',
      icon: Users,
      iconBg: 'teal',
      url: 'http://localhost:5173',
    },
    {
      id: 'payment',
      title: 'Payment Panel',
      isGreenTitle: false,
      isHighlighted: false,
      status: 'Online',
      description: 'Transactions, payouts, vendor wallet management, PhonePe integration & reconciliation.',
      tech: 'VITE + REACT',
      techBrand: false,
      port: 'Port 3003',
      icon: CreditCard,
      iconBg: 'teal',
      url: 'http://localhost:3003',
    },
    {
      id: 'vendor',
      title: 'Vendor Owner Panel',
      isGreenTitle: false,
      isHighlighted: false,
      status: 'Online',
      description: 'Vendor dashboard for order management, product catalog, packing & installment plans.',
      tech: 'NEXT.JS',
      techBrand: false,
      port: 'Port 3001',
      icon: Store,
      iconBg: 'purple',
      url: 'http://localhost:3001',
    },
    {
      id: 'website',
      title: 'Website',
      isGreenTitle: false,
      isHighlighted: false,
      status: 'Online',
      description: 'Public-facing marketing website — landing pages, customer-facing content.',
      tech: 'NEXT.JS',
      techBrand: false,
      port: 'Port 3000',
      icon: Globe,
      iconBg: 'blue',
      url: 'http://localhost:3000',
    },
    {
      id: 'user-app',
      title: 'User App',
      isGreenTitle: false,
      isHighlighted: false,
      status: 'Published',
      description: 'Customer mobile app — browse products, place orders, wallet, notifications & reviews.',
      tech: 'REACT NATIVE',
      techBrand: false,
      port: 'App Store / Play Store',
      icon: Smartphone,
      iconBg: 'magenta',
      url: '#',
    },
    {
      id: 'delivery-app',
      title: 'Delivery App',
      isGreenTitle: false,
      isHighlighted: false,
      status: 'Published',
      description: 'Delivery partner app — order pickups, route navigation, real-time order tracking.',
      tech: 'REACT NATIVE',
      techBrand: false,
      port: 'App Store / Play Store',
      icon: Truck,
      iconBg: 'yellow',
      url: '#',
    },
  ];

  return (
    <section>
      {/* Title Row */}
      <div className="section-title-row">
        <div className="section-title-group">
          <h2 className="section-heading">
            <LayoutGrid size={22} className="section-icon" />
            <span>All Panels</span>
          </h2>
          <p className="section-subtitle">Click any card to open the respective panel</p>
        </div>

        {/* Grid / List view mode switcher */}
        <div className="view-switcher">
          <button 
            className={`view-switch-btn ${viewMode === 'grid' ? 'active' : ''}`}
            onClick={() => setViewMode('grid')}
            title="Grid View"
            type="button"
          >
            <LayoutGrid size={18} />
          </button>
          <button 
            className={`view-switch-btn ${viewMode === 'list' ? 'active' : ''}`}
            onClick={() => setViewMode('list')}
            title="List View"
            type="button"
          >
            <List size={18} />
          </button>
        </div>
      </div>

      {/* Grid of Panel Cards */}
      <div className={`panels-grid ${viewMode === 'list' ? 'list-view' : ''}`}>
        {panels.map((panel) => {
          const IconComp = panel.icon;
          return (
            <a 
              key={panel.id}
              href={panel.url} 
              target={panel.url.startsWith('http') ? '_blank' : '_self'} 
              rel="noreferrer"
              className={`panel-card ${panel.isHighlighted ? 'highlighted' : ''}`}
            >
              <div className="panel-card-top">
                <div className={`panel-card-icon-box ${panel.iconBg}`}>
                  <IconComp size={24} />
                </div>
                <div className="status-badge">
                  <span className="status-dot"></span>
                  <span>{panel.status}</span>
                </div>
              </div>

              <div className="panel-card-body">
                <h3 className={`panel-title ${panel.isGreenTitle ? 'green' : ''}`}>
                  {panel.title}
                </h3>
                <p className="panel-desc">{panel.description}</p>
              </div>

              <div className="panel-card-footer">
                <div className="panel-tags">
                  <span className={`tag-badge ${panel.techBrand ? 'brand' : ''}`}>
                    {panel.tech}
                  </span>
                  <span className="tag-badge">{panel.port}</span>
                </div>
                <ArrowUpRight size={18} className="panel-arrow-btn" />
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
};
