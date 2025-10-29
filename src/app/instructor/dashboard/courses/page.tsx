"use client";

import Link from "next/link";
import { Plus, Search, Filter, BookOpen, Users, Star, Edit, Trash2, Eye } from "lucide-react";
import { useState } from "react";

export default function InstructorCoursesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  const courses = [
    { 
      id: 1, 
      title: 'Advanced React Patterns', 
      students: 456, 
      rating: 4.9, 
      revenue: '$12,450', 
      status: 'Published',
      category: 'Web Development',
      lastUpdated: '2 days ago'
    },
    { 
      id: 2, 
      title: 'TypeScript Masterclass', 
      students: 892, 
      rating: 4.8, 
      revenue: '$18,200', 
      status: 'Published',
      category: 'Programming',
      lastUpdated: '5 days ago'
    },
    { 
      id: 3, 
      title: 'Node.js Complete Guide', 
      students: 634, 
      rating: 4.7, 
      revenue: '$9,800', 
      status: 'Published',
      category: 'Backend',
      lastUpdated: '1 week ago'
    },
    { 
      id: 4, 
      title: 'Full Stack Development', 
      students: 321, 
      rating: 4.6, 
      revenue: '$4,780', 
      status: 'Draft',
      category: 'Web Development',
      lastUpdated: '3 days ago'
    },
    { 
      id: 5, 
      title: 'GraphQL & Apollo', 
      students: 0, 
      rating: 0, 
      revenue: '$0', 
      status: 'Draft',
      category: 'Backend',
      lastUpdated: '1 day ago'
    },
  ];

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterStatus === 'all' || course.status.toLowerCase() === filterStatus;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">My Courses</h1>
          <p className="text-gray-600 mt-1">Manage and track all your courses</p>
        </div>
        <Link
          href="/instructor/dashboard/courses/new"
          className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-purple-700 hover:to-indigo-700 transition-all shadow-lg hover:shadow-xl flex items-center gap-2"
        >
          <Plus className="h-5 w-5" />
          Create New Course
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
          <div className="text-sm text-gray-600 mb-1">Total Courses</div>
          <div className="text-3xl font-bold text-gray-900">{courses.length}</div>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
          <div className="text-sm text-gray-600 mb-1">Published</div>
          <div className="text-3xl font-bold text-green-600">
            {courses.filter(c => c.status === 'Published').length}
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
          <div className="text-sm text-gray-600 mb-1">Drafts</div>
          <div className="text-3xl font-bold text-yellow-600">
            {courses.filter(c => c.status === 'Draft').length}
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
          <div className="text-sm text-gray-600 mb-1">Total Students</div>
          <div className="text-3xl font-bold text-purple-600">
            {courses.reduce((sum, c) => sum + c.students, 0).toLocaleString()}
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input
              type="text"
              placeholder="Search courses..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>

          {/* Filter */}
          <div className="flex items-center gap-2">
            <Filter className="h-5 w-5 text-gray-400" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            >
              <option value="all">All Status</option>
              <option value="published">Published</option>
              <option value="draft">Draft</option>
            </select>
          </div>
        </div>
      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredCourses.map((course) => (
          <div key={course.id} className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden group hover:shadow-xl transition-all">
            {/* Course Image */}
            <div className="h-48 bg-gradient-to-br from-purple-400 to-indigo-500 flex items-center justify-center relative overflow-hidden">
              <BookOpen className="h-16 w-16 text-white opacity-50" />
              <div className="absolute top-4 right-4">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  course.status === 'Published'
                    ? 'bg-green-500 text-white'
                    : 'bg-yellow-500 text-white'
                }`}>
                  {course.status}
                </span>
              </div>
            </div>

            {/* Course Info */}
            <div className="p-6">
              <div className="text-xs text-purple-600 font-semibold mb-2">{course.category}</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors">
                {course.title}
              </h3>
              <p className="text-sm text-gray-500 mb-4">Updated {course.lastUpdated}</p>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 mb-4 pb-4 border-b border-gray-200">
                <div>
                  <div className="flex items-center gap-1 text-gray-600 mb-1">
                    <Users className="h-4 w-4" />
                    <span className="text-xs">Students</span>
                  </div>
                  <div className="font-bold text-gray-900">{course.students}</div>
                </div>
                <div>
                  <div className="flex items-center gap-1 text-gray-600 mb-1">
                    <Star className="h-4 w-4" />
                    <span className="text-xs">Rating</span>
                  </div>
                  <div className="font-bold text-gray-900">{course.rating || 'N/A'}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-600 mb-1">Revenue</div>
                  <div className="font-bold text-green-600">{course.revenue}</div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <Link
                  href={`/instructor/dashboard/courses/${course.id}`}
                  className="flex-1 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors flex items-center justify-center gap-2 font-medium"
                >
                  <Edit className="h-4 w-4" />
                  Edit
                </Link>
                <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors">
                  <Eye className="h-4 w-4" />
                </button>
                <button className="bg-red-100 text-red-700 px-4 py-2 rounded-lg hover:bg-red-200 transition-colors">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredCourses.length === 0 && (
        <div className="bg-white rounded-xl shadow-md border border-gray-100 p-12 text-center">
          <BookOpen className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No courses found</h3>
          <p className="text-gray-600 mb-6">Try adjusting your search or filter criteria</p>
          <Link
            href="/instructor/dashboard/courses/new"
            className="inline-flex items-center gap-2 bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors font-medium"
          >
            <Plus className="h-5 w-5" />
            Create Your First Course
          </Link>
        </div>
      )}
    </div>
  );
}
