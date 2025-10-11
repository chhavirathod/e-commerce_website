'use client';

import { useEffect, useState } from 'react';
import { useAdminStore } from '@/lib/adminStore';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DollarSign, Package, ShoppingCart, TrendingUp, AlertTriangle, Users, Archive } from 'lucide-react';
import Link from 'next/link';

export default function AdminDashboard() {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const { getAnalytics, orders, fetchOrders, subscribeToOrders, unsubscribe } = useAdminStore();

  useEffect(() => {
    const loadAnalytics = async () => {
      setLoading(true);
      await fetchOrders();
      const data = await getAnalytics();
      setAnalytics(data);
      setLoading(false);
    };
    
    loadAnalytics();

    // Subscribe to realtime updates
    const channel = subscribeToOrders();
    
    // Refresh analytics every 30 seconds
    const interval = setInterval(async () => {
      const data = await getAnalytics();
      setAnalytics(data);
    }, 30000);

    return () => {
      unsubscribe(channel);
      clearInterval(interval);
    };
  }, []);

  if (loading || !analytics) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-lg text-gray-500">Loading dashboard...</div>
      </div>
    );
  }

  const stats = [
    {
      title: 'Total Revenue',
      value: `${analytics.totalRevenue.toFixed(2)}`,
      icon: DollarSign,
      color: 'text-green-600',
      bg: 'bg-green-50',
      link: '/admin/analytics'
    },
    {
      title: 'Total Orders',
      value: analytics.totalOrders,
      icon: ShoppingCart,
      color: 'text-blue-600',
      bg: 'bg-blue-50',
      link: '/admin/orders'
    },
    {
      title: 'Total Products',
      value: analytics.totalProducts,
      icon: Package,
      color: 'text-purple-600',
      bg: 'bg-purple-50',
      link: '/admin/products'
    },
    {
      title: 'Total Customers',
      value: analytics.totalCustomers,
      icon: Users,
      color: 'text-indigo-600',
      bg: 'bg-indigo-50',
      link: '/admin/customers'
    },
    {
      title: 'Pending Orders',
      value: analytics.pendingOrders,
      icon: AlertTriangle,
      color: 'text-yellow-600',
      bg: 'bg-yellow-50',
      link: '/admin/orders'
    },
    {
      title: 'Low Stock Items',
      value: analytics.lowStock,
      icon: Archive,
      color: 'text-red-600',
      bg: 'bg-red-50',
      link: '/admin/products'
    },
    {
      title: 'Avg. Order Value',
      value: `${analytics.avgOrderValue.toFixed(2)}`,
      icon: TrendingUp,
      color: 'text-orange-600',
      bg: 'bg-orange-50',
      link: '/admin/analytics'
    },
    {
      title: 'Inventory Value',
      value: `${analytics.inventoryValue.toFixed(2)}`,
      icon: DollarSign,
      color: 'text-teal-600',
      bg: 'bg-teal-50',
      link: '/admin/products'
    },
  ];
  // Get recent orders (last 5)
  const recentOrders = orders.slice(0, 5);

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-gray-500 mt-1">Welcome back! Here's your store overview.</p>
      </div>
      
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Link href={stat.link} key={stat.title}>
              <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600">
                    {stat.title}
                  </CardTitle>
                  <div className={`p-2 rounded-lg ${stat.bg}`}>
                    <Icon className={`h-5 w-5 ${stat.color}`} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{stat.value}</div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Orders */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Orders</CardTitle>
          </CardHeader>
          <CardContent>
            {recentOrders.length === 0 ? (
              <p className="text-gray-500 text-center py-8">No orders yet</p>
            ) : (
              <div className="space-y-4">
                {recentOrders.map((order) => (
                  <div key={order.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium text-sm">{order.order_number}</p>
                      <p className="text-xs text-gray-500">
                        {new Date(order.created_at).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">${parseFloat(order.total_amount).toFixed(2)}</p>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        order.status === 'delivered' ? 'bg-green-100 text-green-800' :
                        order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-blue-100 text-blue-800'
                      }`}>
                        {order.status}
                      </span>
                    </div>
                  </div>
                ))}
                <Link href="/admin/orders">
                  <button className="w-full mt-2 text-blue-600 hover:text-blue-800 text-sm font-medium">
                    View All Orders →
                  </button>
                </Link>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Order Status Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Order Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Pending</span>
                <span className="font-semibold">{analytics.pendingOrders}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-yellow-500 h-2 rounded-full" 
                  style={{ width: `${(analytics.pendingOrders / analytics.totalOrders * 100) || 0}%` }}
                />
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Processing</span>
                <span className="font-semibold">{analytics.processingOrders}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-blue-500 h-2 rounded-full" 
                  style={{ width: `${(analytics.processingOrders / analytics.totalOrders * 100) || 0}%` }}
                />
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Delivered</span>
                <span className="font-semibold">{analytics.deliveredOrders}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-green-500 h-2 rounded-full" 
                  style={{ width: `${(analytics.deliveredOrders / analytics.totalOrders * 100) || 0}%` }}
                />
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Cancelled</span>
                <span className="font-semibold">{analytics.cancelledOrders}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-red-500 h-2 rounded-full" 
                  style={{ width: `${(analytics.cancelledOrders / analytics.totalOrders * 100) || 0}%` }}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <Link href="/admin/products">
              <button className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-left">
                + Add New Product
              </button>
            </Link>
            <Link href="/admin/orders">
              <button className="w-full px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-left">
                📦 View Pending Orders ({analytics.pendingOrders})
              </button>
            </Link>
            <Link href="/admin/analytics">
              <button className="w-full px-4 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-left">
                📊 View Analytics
              </button>
            </Link>
          </CardContent>
        </Card>

        {/* System Info */}
        <Card>
          <CardHeader>
            <CardTitle>System Info</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Last Updated:</span>
              <span className="font-medium">{new Date().toLocaleTimeString()}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Active Products:</span>
              <span className="font-medium">{analytics.totalProducts}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Low Stock Alerts:</span>
              <span className="font-medium text-red-600">{analytics.lowStock}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Total Inventory Value:</span>
              <span className="font-medium">${analytics.inventoryValue.toFixed(2)}</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}