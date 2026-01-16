 'use client';

import { useState } from 'react';
import { studyPlans } from '@/data/studyPlans';
import { StudyPlan } from '@/types';
import Card from './Card';

export default function StudyPlanner() {
  const [filter, setFilter] = useState<'All' | 'High' | 'Medium' | 'Low'>('All');

  const filteredPlans = filter === 'All' ? studyPlans : studyPlans.filter(plan => plan.priority === filter);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-center mb-8">Study Planner</h1>
      <div className="mb-6 flex justify-center">
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value as 'All' | 'High' | 'Medium' | 'Low')}
          className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="All">All Priorities</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filteredPlans.map(plan => (
          <Card key={plan.id} plan={plan} />
        ))}
      </div>
    </div>
  );
}