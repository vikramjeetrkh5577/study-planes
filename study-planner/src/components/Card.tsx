import { StudyPlan } from '@/types';

interface CardProps {
  plan: StudyPlan;
}

const priorityColors = {
  High: 'bg-red-500',
  Medium: 'bg-orange-500',
  Low: 'bg-green-500',
};

export default function Card({ plan }: CardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-300">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-semibold text-gray-800">{plan.title}</h3>
          <p className="text-gray-600">{plan.subject}</p>
        </div>
        <span className={`px-3 py-1 rounded-full text-white text-sm font-medium ${priorityColors[plan.priority]}`}>
          {plan.priority}
        </span>
      </div>
      <div className="mb-4">
        <div className="flex justify-between text-sm text-gray-600 mb-2">
          <span>Duration: {plan.duration}</span>
          <span>{plan.progress}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-blue-500 h-2 rounded-full transition-all duration-300"
            style={{ width: `${plan.progress}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
}