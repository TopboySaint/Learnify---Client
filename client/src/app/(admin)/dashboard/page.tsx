"use client";

import { Users, BookOpen, DollarSign, TrendingUp, Activity, AlertCircle } from "lucide-react";

export default function AdminDashboard() {
  const stats = [
    { name: 'Total Users', value: '15,234', change: '+12.5%', trend: 'up', icon: Users, color: 'bg-blue-500' },
    { name: 'Total Courses', value: '1,456', change: '+8.2%', trend: 'up', icon: BookOpen, color: 'bg-purple-500' },
    { name: 'Total Revenue', value: '$245,231', change: '+23.1%', trend: 'up', icon: DollarSign, color: 'bg-green-500' },
    { name: 'Active Users', value: '8,432', change: '-2.4%', trend: 'down', icon: Activity, color: 'bg-orange-500' },
  ];

  const recentActivities = [
    { id: 1, action: 'New user registered', user: 'John Doe', time: '2 minutes ago', type: 'user' },
    { id: 2, action: 'Course published', user: 'Jane Smith', time: '15 minutes ago', type: 'course' },
    { id: 3, action: 'Payment received', user: 'Mike Johnson', time: '1 hour ago', type: 'payment' },
    { id: 4, action: 'Course reported', user: 'Sarah Williams', time: '2 hours ago', type: 'report' },
  ];

  const topCourses = [
    { id: 1, title: 'Advanced React Patterns', instructor: 'John Doe', students: 2543, revenue: '$45,230', rating: 4.9 },
    { id: 2, title: 'Complete Node.js Guide', instructor: 'Jane Smith', students: 1892, revenue: '$38,100', rating: 4.8 },
    { id: 3, title: 'Python for Data Science', instructor: 'Mike Johnson', students: 1634, revenue: '$32,450', rating: 4.7 },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-red-600 to-orange-600 rounded-2xl p-8 text-white shadow-xl">
        <h2 className="text-3xl font-bold mb-2">Welcome back, Admin! 👋</h2>
        <p className="text-red-100 text-lg">
          Here&apos;s what&apos;s happening with your platform today
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.name} className="bg-white rounded-xl shadow-md p-6 border border-gray-100 hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className={`${stat.color} p-3 rounded-lg shadow-md`}>
                <stat.icon className="h-6 w-6 text-white" />
              </div>
              <span className={`text-sm font-semibold px-2 py-1 rounded ${
                stat.trend === 'up' ? 'text-green-600 bg-green-50' : 'text-red-600 bg-red-50'
              }`}>
                {stat.change}
              </span>
            </div>
            <h3 className="text-gray-500 text-sm font-medium mb-1">{stat.name}</h3>
            <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Activity */}
        <div className="bg-white rounded-xl shadow-md border border-gray-100">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-bold text-gray-900">Recent Activity</h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="flex items-start gap-4 p-4 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className={`p-2 rounded-lg ${
                    activity.type === 'user' ? 'bg-blue-100' :
                    activity.type === 'course' ? 'bg-purple-100' :
                    activity.type === 'payment' ? 'bg-green-100' :
                    'bg-red-100'
                  }`}>
                    {activity.type === 'user' && <Users className="h-4 w-4 text-blue-600" />}
                    {activity.type === 'course' && <BookOpen className="h-4 w-4 text-purple-600" />}
                    {activity.type === 'payment' && <DollarSign className="h-4 w-4 text-green-600" />}
                    {activity.type === 'report' && <AlertCircle className="h-4 w-4 text-red-600" />}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                    <p className="text-sm text-gray-600">{activity.user}</p>
                    <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Top Courses */}
        <div className="bg-white rounded-xl shadow-md border border-gray-100">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-bold text-gray-900">Top Performing Courses</h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {topCourses.map((course, index) => (
                <div key={course.id} className="flex items-center gap-4 p-4 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="flex-shrink-0">
                    <div className={`h-12 w-12 rounded-lg flex items-center justify-center font-bold text-white text-lg ${
                      index === 0 ? 'bg-yellow-500' :
                      index === 1 ? 'bg-gray-400' :
                      'bg-orange-500'
                    }`}>
                      #{index + 1}
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-900 truncate">{course.title}</p>
                    <p className="text-xs text-gray-600">by {course.instructor}</p>
                    <div className="flex items-center gap-4 mt-2">
                      <span className="text-xs text-gray-500">{course.students} students</span>
                      <span className="text-xs font-semibold text-green-600">{course.revenue}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 gap-8">
        <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">Revenue Overview</h2>
            <select className="px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-500">
              <option>Last 7 days</option>
              <option>Last 30 days</option>
              <option>Last 90 days</option>
              <option>Last year</option>
            </select>
          </div>
          <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
            <div className="text-center">
              <TrendingUp className="h-16 w-16 text-gray-300 mx-auto mb-2" />
              <p className="text-gray-500">Chart visualization would go here</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
