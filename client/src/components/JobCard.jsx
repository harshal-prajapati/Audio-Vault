import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Clock, DollarSign, Calendar } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { format } from 'date-fns';

export default function JobCard({ job }) {
  const { t } = useTranslation();

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-1">{job.title}</h3>
          <p className="text-gray-600">{job.company}</p>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
          job.type === 'job' 
            ? 'bg-blue-100 text-blue-800' 
            : 'bg-green-100 text-green-800'
        }`}>
          {t(`jobs.${job.type}`)}
        </span>
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex items-center text-sm text-gray-600">
          <MapPin className="w-4 h-4 mr-2" />
          {job.location}
        </div>
        <div className="flex items-center text-sm text-gray-600">
          <Clock className="w-4 h-4 mr-2" />
          {job.duration}
        </div>
        {job.stipend && (
          <div className="flex items-center text-sm text-gray-600">
            <DollarSign className="w-4 h-4 mr-2" />
            {job.stipend} ETB
          </div>
        )}
        <div className="flex items-center text-sm text-gray-600">
          <Calendar className="w-4 h-4 mr-2" />
          {t('jobs.deadline')}: {format(new Date(job.deadline), 'MMM dd, yyyy')}
        </div>
      </div>

      <p className="text-gray-700 text-sm mb-4 line-clamp-3">
        {job.description}
      </p>

      <div className="flex flex-wrap gap-2 mb-4">
        {job.skills.slice(0, 3).map((skill, index) => (
          <span
            key={index}
            className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-md"
          >
            {skill}
          </span>
        ))}
        {job.skills.length > 3 && (
          <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-md">
            +{job.skills.length - 3} {t('jobs.more')}
          </span>
        )}
      </div>

      <div className="flex justify-between items-center">
        <Link
          to={`/jobs/${job._id}`}
          className="text-blue-600 hover:text-blue-700 text-sm font-medium"
        >
          {t('jobs.viewDetails')}
        </Link>
        <Link
          to={`/jobs/${job._id}/apply`}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
        >
          {t('jobs.apply')}
        </Link>
      </div>
    </div>
  );
}