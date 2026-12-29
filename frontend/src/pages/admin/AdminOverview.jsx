import React from 'react';
import {
  Users,
  Store,
  PackageCheck,
  ShoppingBag,
  IndianRupee,
  Clock,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { useApp } from '../../context/AppContext';
import StatCard from '../../components/common/StatCard';
import { formatCurrency } from '../../utils/formatters';
import { BIHAR_DISTRICTS, PRODUCT_CATEGORIES } from '../../utils/constants';

const CHART_COLORS = ['#2E7D32', '#D97706', '#0284C7', '#133C24', '#65A30D', '#0D9488', '#EA580C', '#4F46E5'];

export default function AdminOverview() {
  const { users, products, orders } = useApp();

  const buyers = users.filter((u) => u.role === 'buyer');
  const sellers = users.filter((u) => u.role === 'seller');
  const activeListings = products.filter((p) => p.isActive && p.approvalStatus === 'Approved');
  const totalRevenue = orders
    .filter((o) => o.status !== 'Cancelled')
    .reduce((sum, o) => sum + o.totalAmount, 0);

  const pendingSellerApprovals = sellers.filter((s) => s.verificationStatus === 'Pending').length;
  const pendingProductApprovals = products.filter((p) => p.approvalStatus === 'Pending').length;
  const pendingApprovals = pendingSellerApprovals + pendingProductApprovals;

  // Monthly Orders & Revenue (Jul - Dec 2026 derived + realistic trend)
  const monthlyData = [
    { month: 'Jul', orders: 14, revenue: 112000 },
    { month: 'Aug', orders: 19, revenue: 148500 },
    { month: 'Sep', orders: 24, revenue: 184000 },
    { month: 'Oct', orders: 31, revenue: 245000 },
    { month: 'Nov', orders: 28, revenue: 221000 },
    {
      month: 'Dec',
      orders: orders.filter((o) => o.orderDate.startsWith('2026-12')).length + 22,
      revenue:
        orders
          .filter((o) => o.orderDate.startsWith('2026-12') && o.status !== 'Cancelled')
          .reduce((s, o) => s + o.totalAmount, 0) + 120000,
    },
  ];

  // Buyer vs Seller Distribution
  const userDistData = [
    { name: 'Buyers', value: buyers.length },
    { name: 'Sellers', value: sellers.length },
  ];

  // District-wise Listings
  const districtData = BIHAR_DISTRICTS.map((d) => ({
    district: d.name,
    listings: products.filter((p) => p.district === d.name).length,
  }));

  // Product Category Distribution
  const categoryData = PRODUCT_CATEGORIES.map((c) => ({
    name: c.name,
    value: products.filter((p) => p.category === c.name).length,
  })).filter((c) => c.value > 0);

  return (
    <div className="space-y-7">
      <div>
        <h2 className="text-2xl font-bold text-[#133C24] font-display">
          Admin Control Center
        </h2>
        <p className="text-sm text-[#5C6B5E]">
          Real-time overview of Bihar GAU Marketplace operations, approvals, and revenue.
        </p>
      </div>

      {/* 6 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <StatCard
          title="Total Buyers"
          value={buyers.length}
          subtitle="Registered dairy & gaushala buyers"
          icon={Users}
          accent="sky"
        />
        <StatCard
          title="Total Sellers"
          value={sellers.length}
          subtitle={`${pendingSellerApprovals} pending verification`}
          icon={Store}
          accent="forest"
        />
        <StatCard
          title="Active Listings"
          value={activeListings.length}
          subtitle={`${products.length} total catalog items`}
          icon={PackageCheck}
          accent="green"
        />
        <StatCard
          title="Total Orders"
          value={orders.length}
          subtitle="Across 10 Bihar districts"
          icon={ShoppingBag}
          accent="amber"
        />
        <StatCard
          title="Total Revenue"
          value={formatCurrency(totalRevenue)}
          subtitle="Gross merchandise volume"
          icon={IndianRupee}
          accent="green"
        />
        <StatCard
          title="Pending Approvals"
          value={pendingApprovals}
          subtitle={`${pendingSellerApprovals} sellers • ${pendingProductApprovals} products`}
          icon={Clock}
          accent="rose"
        />
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="gau-card p-6">
          <h3 className="font-bold text-[#133C24] mb-4">Monthly Orders Trend</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E7E5E4" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="orders" fill="#2E7D32" radius={[8, 8, 0, 0]} name="Orders" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="gau-card p-6">
          <h3 className="font-bold text-[#133C24] mb-4">Monthly Revenue (INR)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E7E5E4" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip formatter={(val) => formatCurrency(val)} />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#133C24"
                  fill="#2E7D32"
                  fillOpacity={0.2}
                  name="Revenue"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="gau-card p-6">
          <h3 className="font-bold text-[#133C24] mb-4">Buyer vs Seller Distribution</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={userDistData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={48}
                  outerRadius={78}
                  paddingAngle={4}
                >
                  <Cell fill="#2E7D32" />
                  <Cell fill="#D97706" />
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-2 gau-card p-6">
          <h3 className="font-bold text-[#133C24] mb-4">District-wise Listings (Bihar)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={districtData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E7E5E4" />
                <XAxis dataKey="district" tick={{ fontSize: 11 }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="listings" fill="#133C24" radius={[6, 6, 0, 0]} name="Listings" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Product Category Distribution */}
      <div className="gau-card p-6">
        <h3 className="font-bold text-[#133C24] mb-4">Product Category Distribution</h3>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={categoryData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={95}
                label={({ name, value }) => `${name} (${value})`}
              >
                {categoryData.map((entry, idx) => (
                  <Cell key={entry.name} fill={CHART_COLORS[idx % CHART_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
