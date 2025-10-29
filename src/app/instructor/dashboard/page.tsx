"use client";

import Link from "next/link";
import { Plus, TrendingUp, Users, BookOpen, DollarSign, Star } from "lucide-react";

export default function InstructorDashboard() {
  const stats = [
    { name: 'Total Students', value: '2,543', change: '+12%', icon: Users, color: 'bg-blue-500' },
    { name: 'Active Courses', value: '12', change: '+2', icon: BookOpen, color: 'bg-purple-500' },
    { name: 'Total Revenue', value: '$45,231', change: '+23%', icon: DollarSign, color: 'bg-green-500' },
    { name: 'Avg. Rating', value: '4.8', change: '+0.2', icon: Star, color: 'bg-yellow-500' },
  ];

  const recentCourses = [
    { id: 1, title: 'Advanced React Patterns', students: 456, rating: 4.9, revenue: '$12,450', status: 'Published' },
    { id: 2, title: 'TypeScript Masterclass', students: 892, rating: 4.8, revenue: '$18,200', status: 'Published' },
    { id: 3, title: 'Node.js Complete Guide', students: 634, rating: 4.7, revenue: '$9,800', status: 'Published' },
    { id: 4, title: 'Full Stack Development', students: 321, rating: 4.6, revenue: '$4,780', status: 'Draft' },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-2xl p-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold mb-2">Welcome back, John! 👋</h2>
            <p className="text-purple-100 text-lg">
              Your courses have been viewed <span className="font-semibold">8,432 times</span> this week
            </p>
          </div>
          <Link
            href="/instructor/dashboard/courses/new"
            className="bg-white text-purple-600 px-6 py-3 rounded-xl font-semibold hover:bg-purple-50 transition-all shadow-lg hover:shadow-xl flex items-center gap-2"
          >
            <Plus className="h-5 w-5" />
            Create New Course
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.name} className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div className={`${stat.color} p-3 rounded-lg`}>
                <stat.icon className="h-6 w-6 text-white" />
              </div>
              <span className="text-sm font-semibold text-green-600 bg-green-50 px-2 py-1 rounded">
                {stat.change}
              </span>
            </div>
            <h3 className="text-gray-500 text-sm font-medium mb-1">{stat.name}</h3>
            <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link
          href="/instructor/dashboard/courses/new"
          className="bg-white rounded-xl shadow-md p-6 border border-gray-100 hover:border-purple-300 hover:shadow-lg transition-all group"
        >
          <div className="bg-purple-100 p-3 rounded-lg w-fit mb-4 group-hover:bg-purple-200 transition-colors">
            <Plus className="h-6 w-6 text-purple-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Create New Course</h3>
          <p className="text-sm text-gray-600">Start building your next course and reach more students</p>
        </Link>

        <Link
          href="/instructor/dashboard/analytics"
          className="bg-white rounded-xl shadow-md p-6 border border-gray-100 hover:border-indigo-300 hover:shadow-lg transition-all group"
        >
          <div className="bg-indigo-100 p-3 rounded-lg w-fit mb-4 group-hover:bg-indigo-200 transition-colors">
            <TrendingUp className="h-6 w-6 text-indigo-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">View Analytics</h3>
          <p className="text-sm text-gray-600">Track your course performance and student engagement</p>
        </Link>

        <Link
          href="/instructor/dashboard/students"
          className="bg-white rounded-xl shadow-md p-6 border border-gray-100 hover:border-blue-300 hover:shadow-lg transition-all group"
        >
          <div className="bg-blue-100 p-3 rounded-lg w-fit mb-4 group-hover:bg-blue-200 transition-colors">
            <Users className="h-6 w-6 text-blue-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Manage Students</h3>
          <p className="text-sm text-gray-600">View and interact with your enrolled students</p>
        </Link>
      </div>

      {/* Recent Courses */}
      <div className="bg-white rounded-xl shadow-md border border-gray-100">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-900">Your Courses</h2>
            <Link
              href="/instructor/dashboard/courses"
              className="text-purple-600 hover:text-purple-700 font-medium text-sm"
            >
              View All
            </Link>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Course</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Students</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Rating</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Revenue</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {recentCourses.map((course) => (
                <tr key={course.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-purple-400 to-indigo-400 flex items-center justify-center">
                        <BookOpen className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">{course.title}</div>
                        <div className="text-sm text-gray-500">Updated 2 days ago</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-gray-400" />
                      <span className="font-medium text-gray-900">{course.students}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                      <span className="font-medium text-gray-900">{course.rating}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-semibold text-green-600">{course.revenue}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        course.status === 'Published'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-yellow-100 text-yellow-700'
                      }`}
                    >
                      {course.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <Link
                      href={`/instructor/dashboard/courses/${course.id}`}
                      className="text-purple-600 hover:text-purple-700 font-medium text-sm"
                    >
                      Edit
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Activity Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Activity</h2>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="bg-blue-100 p-2 rounded-lg">
                <Users className="h-4 w-4 text-blue-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-900"><span className="font-semibold">45 new students</span> enrolled in Advanced React Patterns</p>
                <p className="text-xs text-gray-500 mt-1">2 hours ago</p>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <div className="bg-green-100 p-2 rounded-lg">
                <DollarSign className="h-4 w-4 text-green-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-900">You earned <span className="font-semibold">$234</span> from course sales</p>
                <p className="text-xs text-gray-500 mt-1">5 hours ago</p>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <div className="bg-yellow-100 p-2 rounded-lg">
                <Star className="h-4 w-4 text-yellow-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-900"><span className="font-semibold">New 5-star review</span> on TypeScript Masterclass</p>
                <p className="text-xs text-gray-500 mt-1">1 day ago</p>
              </div>
            </div>
          </div>
        </div>

        {/* Performance Tips */}
        <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-xl shadow-md border border-purple-100 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">💡 Performance Tips</h2>
          <div className="space-y-3">
            <div className="bg-white rounded-lg p-4">
              <h3 className="font-semibold text-gray-900 mb-1">Engage with students</h3>
              <p className="text-sm text-gray-600">Respond to 3 pending questions to improve your rating</p>
            </div>
            <div className="bg-white rounded-lg p-4">
              <h3 className="font-semibold text-gray-900 mb-1">Update course content</h3>
              <p className="text-sm text-gray-600">Add new lessons to keep your courses fresh and relevant</p>
            </div>
            <div className="bg-white rounded-lg p-4">
              <h3 className="font-semibold text-gray-900 mb-1">Promote your courses</h3>
              <p className="text-sm text-gray-600">Share on social media to reach more students</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
